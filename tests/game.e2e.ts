import { expect,test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { resolve, sep } from 'node:path';

const item = (page: Page,id: string) => page.locator('[data-item="'+id+'"]');
const fixture = (page: Page,id: string) => item(page,id).locator('.fixture-command');
const marker = (page: Page,id: string) => page.locator('[data-placement="'+id+'"]');
const nearby = (page: Page,id: string) => page.locator('[data-nearby="'+id+'"]');
const control = (page: Page,action: string) => page.locator('[data-action="'+action+'"]');
const message = (page: Page) => page.locator('#feedback');
const cancelSelection = async (page: Page) => page.locator('#board').click({position:{x:20,y:20}});
const screenshot = (page: Page,path: string) => page.screenshot({path,scale:'css',timeout:15_000});
const tap = async (page: Page,id: string) => void await item(page,id).click();
const click = async (page: Page,action: string) => {
  if (action === 'settings') {
    await control(page,'clock').click();
    await control(page,'settings').click();
    return;
  }
  await control(page,action).click();
};
const pair = async (page: Page,source: string,target: string) => { await tap(page,source); await tap(page,target); };
const save = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('ellankittyworld-v1')!));
async function animationPositions(sprite: Locator, name: string, times: number[], insetX: boolean) {
  return sprite.evaluate((node,{name,times,insetX}) => {
    const motion = node.getAnimations().find(animation => animation instanceof CSSAnimation && animation.animationName === name);
    if (!motion?.effect) throw new Error('Animaatio puuttuu: ' + name);
    const delay = motion.effect.getTiming().delay ?? 0;
    motion.pause();
    const positions = times.map(time => {
      motion.currentTime = delay + time;
      const rect = node.getBoundingClientRect();
      return insetX ? rect.x + rect.width/2 : rect.y + rect.height/2;
    });
    motion.play();
    return positions;
  },{name,times,insetX});
}
async function room(page: Page,name: string) {
  const ids = ['cafe','kitchen','stage','home'];
  const game = await save(page);
  const from = ids.indexOf(game?.room ?? 'cafe');
  const into = ids.indexOf(name);
  const side = from < into ? 'right' : 'left';
  if (await control(page,'goodbye:'+side).count()) {
    await page.locator('#board').click({position:{x:20,y:20}});
  }
  for (let step = 0; step < Math.abs(into-from); step++) await control(page,'route:'+side).press('Enter');
  if (from !== into) {
    const x = [34,32,50,52][into];
    const key = from < into ? 'ArrowRight' : 'ArrowLeft';
    await holdArrow(page,key,false,async () => {
      await expect.poll(() => playerX(page),{intervals:[25],timeout:8000})[key === 'ArrowRight' ? 'toBeGreaterThanOrEqual' : 'toBeLessThanOrEqual'](x);
    });
  }
}
async function call(page: Page,id: string) {
  await click(page,'phone');
  await click(page,'call:'+id);
  await expect(page.getByRole('dialog')).not.toBeVisible();
}
const send = async (page: Page,id: string,destination: string) => {
  await tap(page,id);
  await click(page,'move');
  await click(page,'transfer:'+destination);
};
const ready = (page: Page) => page.evaluate(async () => {
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) await new Promise(resolve => {
    navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true});
  });
});

async function holdArrow(page: Page,key: string,touch: boolean,until: () => Promise<void>,cancel = false) {
  void touch;
  void cancel;
  await page.keyboard.down(key);
  try { await until(); }
  finally { await page.keyboard.up(key); }
}

const playerX = (page: Page) => item(page,'ella').evaluate(el => Number.parseFloat(el.style.getPropertyValue('--x')));
async function walkTo(page: Page,x: number,touch = false) {
  void touch;
  const start = await playerX(page);
  const key = start < x ? 'ArrowRight' : 'ArrowLeft';
  for (let step = 0; step < 50; step++) {
    const at = await playerX(page);
    if (Math.abs(at-x) <= 3) return;
    if ((start < x && at > x) || (start > x && at < x)) break;
    await page.keyboard.press(key);
  }
  expect(Math.abs(await playerX(page)-x)).toBeLessThanOrEqual(3);
}
const stepDepth = async (page: Page,key: 'ArrowUp' | 'ArrowDown',touch = false) => {
  const game = await save(page);
  const backY = ({cafe:72,kitchen:70,stage:45,home:66} as const)[game.room as 'cafe'|'kitchen'|'stage'|'home'];
  await gesture(page,'ella',await boardPoint(page,await playerX(page),key === 'ArrowUp' ? backY : 92),touch);
  await item(page,'ella').evaluate(async el => {
    el.getBoundingClientRect();
    await Promise.all(el.getAnimations().map(animation => animation.finished.catch(() => undefined)));
  });
};

async function gesture(page: Page,source: string,target: string | [number, number],touch: boolean,cancel = false, beforeTarget?: () => Promise<void>, viaMarker = false) {
  const start = await item(page,source).boundingBox();
  const end = typeof target === 'string' ? await (viaMarker ? marker(page,target) : item(page,target)).boundingBox()
    : { x: target[0], y: target[1], width: 0, height: 0 };
  expect(start).not.toBeNull();
  expect(end).not.toBeNull();
  const x = start!.x+start!.width/2;
  const y = start!.y+start!.height/2;
  const toX = end!.x+end!.width/2;
  const toY = end!.y+end!.height/2;
  if (touch) {
    const client = await page.context().newCDPSession(page);
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:(toX+x)/2,y:(toY+y)/2}]});
    await beforeTarget?.();
    await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:toX,y:toY}]});
    await client.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});
    await client.detach();
  } else {
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move((toX+x)/2,(toY+y)/2,{steps:5});
    await beforeTarget?.();
    await page.mouse.move(toX,toY,{steps:10});
    if (cancel) await page.locator('#board').dispatchEvent('pointercancel',{pointerId:1});
    await page.mouse.up();
  }
}

async function boardPoint(page: Page, x: number, y: number): Promise<[number,number]> {
  const box = (await page.locator('#board').boundingBox())!;
  return [box.x+1+(box.width-2)*x/100, box.y+1+(box.height-2)*y/100];
}

async function pointTap(page: Page, point: [number,number], touch: boolean) {
  if (touch) await page.touchscreen.tap(...point);
  else await page.mouse.click(...point);
}
async function holdBoardPoint(page: Page, point: [number,number], touch: boolean, until: () => Promise<void>) {
  if (touch) {
    const client = await page.context().newCDPSession(page);
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:point[0],y:point[1]}]});
    try { await until(); }
    finally {
      await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await client.detach();
    }
    return;
  }
  await page.mouse.move(...point);
  await page.mouse.down();
  try { await until(); }
  finally { await page.mouse.up(); }
}

const cafeStatus = (page: Page) => page.locator('#feedback');
async function savedItem(page: Page, id: string) {
  return (await save(page)).entities.find((entity: {id:string}) => entity.id === id);
}
async function playerLevel(page: Page) {
  const game = await save(page);
  const player = game.entities.find((entity: {id:string}) => entity.id === 'ella');
  const backY = ({cafe:72,kitchen:70,stage:45,home:66} as const)[game.room as 'cafe'|'kitchen'|'stage'|'home'];
  return player.parent === 'platform' || (!player.parent && player.y === backY) ? 'back' : 'front';
}
const expectPlayerLevel = async (page: Page,level: 'front'|'back') => expect.poll(() => playerLevel(page)).toBe(level);

async function useMark(page: Page, source: string, target: string, touch: boolean) {
  if (touch) {
    await item(page,source).tap();
    await marker(page,target).tap();
  } else {
    await tap(page,source);
    await marker(page,target).click();
  }
}

const androidLandscape = process.env.KITTY_ANDROID_LANDSCAPE === '1' || process.env.KITTY_CAFE_LANDSCAPE === '1';

async function applyAndroidOrientation(page: Page, touch: boolean) {
  if (touch && androidLandscape) await page.setViewportSize({width:851,height:393});
}

async function bringLuna(page: Page) {
  await call(page,'luna');
}

test.beforeEach(async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror',error => errors.push(error.message));
  page.on('console',message => { if (message.type() === 'error') errors.push(message.text()); });
  checks.set(page,errors);
  await page.goto('./');
  await expect(page.getByRole('heading',{name:'Kissakahvila',exact:true})).toBeVisible();
});
const checks = new WeakMap<Page,string[]>();
test.afterEach(async ({page}) => expect(checks.get(page)).toEqual([]));

test('Kodin viimeistely · lahjan lähimerkki, kupla ja kiertävä hiiri', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await room(page,'home');
  await walkTo(page,52,touch);
  await expect(nearby(page,'gift')).toHaveCount(0);
  await page.evaluate(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function(...args) {
      const motion = animate.apply(this,args);
      if (motion.id === 'mouse-orbit') motion.pause();
      return motion;
    };
  });
  await useMark(page,'mouse','luna',touch);
  const track = await item(page,'mouse').locator('.figure').evaluate(node => {
    const motion = node.getAnimations().find(animation => animation.id === 'mouse-orbit');
    if (!motion) throw new Error('Hiiren kiertoliike puuttuu.');
    motion.pause();
    const points = [150,340,525,720,900].map(time => {
      motion.currentTime = time;
      const {x,y} = node.getBoundingClientRect();
      return {x,y};
    });
    motion.finish();
    return points;
  });
  for (const axis of ['x','y'] as const) {
    const values = track.map(point => point[axis]);
    expect(Math.max(...values)-Math.min(...values)).toBeGreaterThan(12);
  }
  const parked = await savedItem(page,'mouse');
  const cat = await savedItem(page,'luna');
  expect(Math.hypot(parked.x-cat.x,parked.y-cat.y)).toBeLessThan(12);
  await walkTo(page,83,touch);
  await stepDepth(page,'ArrowUp',touch);
  await expect(nearby(page,'gift')).toHaveCount(0);
  await page.addStyleTag({content:'.soap-bubble { animation-play-state: paused; }'});
  if (touch) await nearby(page,'bath').tap();
  else await nearby(page,'bath').click();
  const bubble = page.locator('.soap-bubble');
  const rise = await animationPositions(bubble,'soap-rise',[100,700],false);
  expect(rise[0]-rise[1]).toBeGreaterThan(9);
  await stepDepth(page,'ArrowDown',touch);
  await walkTo(page,89,touch);
  await expect(item(page,'gift')).toHaveClass(/placement-ready/);
  await screenshot(page,info.outputPath('lahja-oikeassa-laidassa.png'));
  if (touch) await nearby(page,'gift').tap();
  else { await page.locator('#board').focus(); await page.keyboard.press('Enter'); }
  await expect(page.getByRole('dialog')).toContainText('Hyvää 9-vuotissyntymäpäivää, Ella!');
  await expect(page.locator('audio')).toHaveAttribute('src', /synttari-mid\.mp3$/);
  await expect(page.getByRole('button',{name:'Juhli uudestaan'})).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Jatka leikkiä'})).toBeInViewport({ratio:1});
  const confetti = page.locator('.birthday-confetti i').first();
  await expect(confetti).toHaveCSS('animation-iteration-count','infinite');
  const movement = () => confetti.evaluate(async particle => {
    const top = particle.getBoundingClientRect().top;
    await new Promise(resolve => setTimeout(resolve,300));
    return Math.abs(particle.getBoundingClientRect().top - top);
  });
  expect(await movement()).toBeGreaterThan(6);
  await screenshot(page,info.outputPath('lahjan-konfettisade.png'));
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.getByRole('dialog').getByRole('button')).toHaveCount(2);
  await expect(confetti).toHaveCSS('animation-iteration-count','infinite');
  expect(await movement()).toBeGreaterThan(6);
  await screenshot(page,info.outputPath('lahjan-konfettisade-vahennetty-liike.png'));
  await page.getByRole('button',{name:'Sulje'}).click();
  await page.reload();
  expect(await savedItem(page,'mouse')).toEqual(parked);
});

test('Kodin leikit, puhelin ja vierailu reunanuolesta', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  const press = async (target: Locator) => { if (touch) await target.tap(); else await target.click(); };
  await room(page,'home');
  await expect(page.locator('.home-board .device-command, [data-item="home-domino"], [data-item="towel"], [data-item="juice"]')).toHaveCount(0);
  await expect(page.locator('.home-board .sprite-cat')).toHaveCount(2);
  await expect(item(page,'home-phone')).toHaveCount(0);
  await expect(item(page,'home-tic')).toHaveClass(/home-discovery/);
  await screenshot(page,info.outputPath('kodin-kohteet.png'));
  await press(item(page,'bed'));
  await expect(item(page,'ella')).toHaveAttribute('data-pose','sleep');
  await press(nearby(page,'bed'));
  await expect(page.getByRole('dialog',{name:'Ellan uni'})).toBeVisible();
  await press(control(page,'wake'));
  expect((await save(page)).day).toBe(1);
  await walkTo(page,50,touch);
  await useMark(page,'mochi','bed',touch);
  await expect(item(page,'mochi')).toHaveAttribute('data-pose','sleep');
  await screenshot(page,info.outputPath('kissa-sangyssa.png'));
  await item(page,'mochi').press('Enter');
  await press(control(page,'goodbye:left'));
  expect((await savedItem(page,'mochi')).room).toBe('away');
  await press(item(page,'home-book'));
  await expect(item(page,'home-book')).toHaveAttribute('data-page','1');
  await press(item(page,'home-book'));
  await expect(item(page,'home-book')).toHaveAttribute('data-page','2');
  await press(control(page,'phone'));
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Soita kaverille');
  await expect(page.getByRole('button',{name:'Huoneet',exact:true})).toHaveCount(0);
  await press(control(page,'call:aava'));
  await expect(item(page,'aava')).toBeVisible();
  const aava = await savedItem(page,'aava');
  await press(control(page,'phone'));
  await press(control(page,'call:aava'));
  await expect(page.locator('#phone-status')).toHaveText('Aava on jo täällä.');
  expect(await savedItem(page,'aava')).toEqual(aava);
  await screenshot(page,info.outputPath('puhelu.png'));
  await press(control(page,'call:sumi'));
  expect((await savedItem(page,'sumi')).room).toBe('home');
  await page.keyboard.press('ArrowDown');
  await walkTo(page,73,touch);
  await expect(nearby(page,'home-rings')).toHaveCount(0);
  await page.keyboard.press('ArrowUp');
  await expect(nearby(page,'home-rings')).toBeVisible();
  await press(nearby(page,'home-rings'));
  const ring = item(page,'home-rings').locator('.ring-pendulum.with-rider');
  const swings = await animationPositions(ring,'ring-swing',[275,825],true);
  expect(Math.abs(swings[0]-swings[1])).toBeGreaterThan(8);
  await press(nearby(page,'home-rings'));
  await expect(ring).toHaveCount(0);
  await press(item(page,'home-mat'));
  await expect(item(page,'ella')).toHaveAttribute('data-pose','handstand');
});

test('Story 17 · Ella ja puhelin toimivat myös offline-tilassa', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await ready(page);
  const board = (await page.locator('#board').boundingBox())!;
  const start = (await item(page,'ella').boundingBox())!;
  await gesture(page,'ella',[board.x+board.width*.15,start.y+start.height/2],touch);
  expect((await savedItem(page,'ella')).x).toBeLessThan(22);
  await tap(page,'ella');
  await pointTap(page,await boardPoint(page,28,95),touch);
  expect(await savedItem(page,'ella')).toMatchObject({y:92});
  await tap(page,'chair');
  expect(await savedItem(page,'ella')).toMatchObject({parent:'chair'});
  await click(page,'route:right');
  await tap(page,'sink');
  expect(await savedItem(page,'ella')).toMatchObject({room:'kitchen',pose:'wash'});
  await page.emulateMedia({reducedMotion:'reduce'});
  await context.setOffline(true);
  try {
    await page.reload();
    const phone = control(page,'phone');
    expect(await phone.evaluate(el => el.getBoundingClientRect().bottom))
      .toBeLessThan((await page.locator('#board').boundingBox())!.y);
    await click(page,'phone');
    await screenshot(page,info.outputPath('puhelin-offline.png'));
    await click(page,'call:mochi');
    await expect(message(page)).toHaveText('Mochi saapui!');
    expect(await savedItem(page,'mochi')).toMatchObject({room:'kitchen'});
    await click(page,'route:right');
    expect(await savedItem(page,'ella')).toMatchObject({room:'stage'});
    await call(page,'aava');
    await expect(message(page)).toHaveText('Aava saapui!');
  } finally { await context.setOffline(false); }
});

test('Story 23 · suljettu kahvila ja muut huoneet eivät kierrätä vieraita', async ({page},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  await installDayClockTestTime(page);
  await page.reload();
  await page.clock.fastForward(310_000);
  await expect(item(page,'aava')).toHaveCount(0);
  await click(page,'route:right');
  await call(page,'aava');
  await page.clock.fastForward(310_000);
  await expect(item(page,'aava')).toBeVisible();
  await expect(item(page,'sumi')).toHaveCount(0);
  await item(page,'aava').press('Enter');
  await click(page,'goodbye:left');
  await expect(item(page,'aava')).toHaveCount(0);
  await control(page,'route:left').press('Enter');
  await fixture(page,'cafe-entrance').click();
  expect((await save(page)).cafeService.visits).toHaveLength(1);
  await control(page,'route:right').press('Enter');
  await page.clock.fastForward(61_000);
  await expect(page.locator('.sprite-person')).toHaveCount(1);
  await expect(item(page,'aava')).toHaveCount(0);
  await expect(item(page,'sumi')).toHaveCount(0);
  await expect(item(page,'nova')).toHaveCount(0);
  await call(page,'sumi');
  await expect(item(page,'sumi')).toBeVisible();
  expect(await savedItem(page,'sumi')).toMatchObject({room:'kitchen'});
});

test('Story 23 · tarjoilu, aikarajat ja siivous kahvilassa', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await ready(page);
  await installDayClockTestTime(page);
  if (!touch) await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function(frames, options) {
      const animation = animate.call(this,frames,options);
      if (this.matches('.sprite-person[data-pose="sit"]') && Array.isArray(frames) && 'translate' in frames[0]) animation.pause();
      return animation;
    };
  });
  await page.reload();
  const door = fixture(page,'cafe-entrance');
  const waitForMotion = async (id: string) => {
    await expect.poll(() => item(page,id).evaluate(node =>
      node.getAnimations().some(animation => animation.playState === 'running'))).toBe(false);
  };
  await call(page,'aava');
  if (touch) await door.tap();
  else await door.click();
  await expect(cafeStatus(page)).toHaveText('Kahvila on auki!');
  const first = (await save(page)).cafeService.visits[0].guest as string;
  expect(await savedItem(page,first)).toMatchObject({parent:'chair',pose:'sit'});
  if (!touch) {
    const motion = await item(page,first).evaluate(node => {
      const animation = node.getAnimations().find(entry => entry.effect instanceof KeyframeEffect &&
        entry.effect.getKeyframes().some(frame => 'translate' in frame));
      if (!animation?.effect) throw new Error('Saapumisliike puuttuu');
      animation.pause();
      animation.currentTime = 0;
      const start = node.getBoundingClientRect().x;
      animation.currentTime = (animation.effect.getTiming().duration as number) - 1;
      const end = node.getBoundingClientRect().x;
      animation.finish();
      return end - start;
    });
    expect(motion).toBeGreaterThan(50);
  }
  await waitForMotion(first);
  const place = item(page,'cafe-place-left');
  await expect(place).toBeHidden();
  await expect(place.locator('svg')).toHaveCount(0);
  await screenshot(page,info.outputPath('kahvila-auki.png'));
  await useMark(page,'cake','cafe-place-left',touch);
  await expect(cafeStatus(page)).toHaveText('Hyvää palvelua!');
  await expect(place).toBeVisible();
  await expect(place).toHaveAttribute('aria-label','Pöydän murut');
  await page.clock.fastForward(20_000);
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{value:true,configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(400_000);
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{value:false,configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(item(page,first)).toBeVisible();
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(item(page,first)).toHaveAttribute('data-pose','sit');
    await expect(item(page,'cafe-place-left')).toHaveAttribute('aria-label','Pöydän murut');
    await expect(door).toHaveText('Sulje kahvila');
  } finally { await context.setOffline(false); }
  await page.emulateMedia({reducedMotion:'reduce'});
  await useMark(page,'muffin',first,touch);
  await page.clock.fastForward(42_000);
  await expect.poll(async () => (await save(page)).cafeService.visits.length).toBe(2);
  await expect(item(page,first)).toBeVisible();
  await page.clock.fastForward(20_000);
  await expect(cafeStatus(page)).toHaveText('Maistuvat herkut. Kiitos Ella, nähdään!');
  await expect(item(page,first)).toHaveCount(0);
  await expect(page.locator('.departing')).toHaveCount(0);
  await screenshot(page,info.outputPath('kahvila-murut.png'));
  await gesture(page,'cafe-cloth','cafe-place-left',touch);
  await expect(cafeStatus(page)).toHaveText('Pöytä on puhdas!');
  await expect(item(page,'cafe-place-left')).toHaveCount(0);
  await page.clock.fastForward(61_000);
  await expect(cafeStatus(page)).toHaveText('Ei tänään herkkuja. Nähdään Ella!');
  await expect(item(page,'aava')).toBeVisible();
  expect((await save(page)).cafeService.visits.some((visit: {guest: string}) => visit.guest === 'aava')).toBe(false);
  if (touch) await door.tap();
  else await door.click();
  await expect(cafeStatus(page)).toHaveText('Kahvila suljettiin. Leikki jatkuu.');
  expect((await save(page)).cafeService.visits).toEqual([]);
});

test('Story 24 · kattaus, astianpesukone ja vieras ovesta', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await ready(page);
  if (touch) await page.emulateMedia({reducedMotion:'reduce'});
  else await page.addStyleTag({content:'#room-feedback .soap-bubble { animation-play-state: paused; }'});
  const door = fixture(page,'cafe-entrance');
  if (touch) await door.tap();
  else await door.click();
  const game = await save(page);
  const [{guest}] = game.cafeService.visits;
  const dishes = game.entities.filter((dish: {link?:string}) => dish.link === 'setting');
  const [plate,cup] = dishes.map((dish: {id:string}) => dish.id);
  await expect(item(page,plate)).toHaveAccessibleName('Lautanen');
  await expect(item(page,cup)).toHaveAccessibleName('Muki');
  await screenshot(page,info.outputPath('kattaus.png'));
  await useMark(page,'cake',plate,touch);
  await expect(cafeStatus(page)).toHaveText('Hyvää palvelua!');
  await gesture(page,'pot',cup,touch);
  await expect(item(page,cup)).toHaveAccessibleName('Likainen Muki');
  await useMark(page,cup,'cafe-dishwasher',touch);
  await useMark(page,plate,'cafe-dishwasher',touch);
  await page.evaluate(() => {
    document.body.dataset.washSounds = '0';
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function(...args) {
      document.body.dataset.washSounds = String(Number(document.body.dataset.washSounds) + 1);
      return start.apply(this,args);
    };
  });
  await tap(page,'cafe-dishwasher');
  await click(page,'dishwasher:start');
  await expect(cafeStatus(page)).toHaveText('Astiat ovat puhtaita!');
  await expect(page.locator('#room-feedback .soap-bubble')).toHaveCount(3);
  await expect(page.locator('body')).toHaveAttribute('data-wash-sounds','1');
  if (!touch) {
    const [start,end] = await animationPositions(page.locator('.soap-bubble').first(),'soap-rise',[100,650],false);
    expect(start - end).toBeGreaterThan(8);
  }
  await screenshot(page,info.outputPath('pesukuplat.png'));
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(item(page,plate)).toHaveCount(0);
    await tap(page,'cafe-dishwasher');
    await click(page,'dishwasher:empty');
    await expect(cafeStatus(page)).toHaveText('Astiat palautettiin vitriiniin.');
    await expect(item(page,plate)).toHaveAttribute('data-link','display');
    await expect(item(page,cup)).toHaveAttribute('data-link','display');
    if (touch) await gesture(page,guest,'cafe-entrance',touch);
    else await useMark(page,guest,'cafe-entrance',touch);
    await expect(item(page,guest)).toHaveCount(0);
    await expect(door).toHaveText('Sulje kahvila');
    expect(await savedItem(page,guest)).toMatchObject({room:'away'});
  } finally { await context.setOffline(false); }
});

test('Vieraat liikkuvat rauhassa myös valinnan ja vähennetyn liikkeen aikana', async ({page},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  await page.emulateMedia({reducedMotion:'reduce'});
  const screenX = (locator: Locator) => locator.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const board = node.closest('#board')!.getBoundingClientRect();
    return 100 * (rect.x+rect.width/2-board.x)/board.width;
  });
  const start = await screenX(item(page,'mango'));
  const resting = await screenX(item(page,'noki'));
  await screenshot(page,info.outputPath('vieras-alkupaikassa.png'));
  await item(page,'yarn').press('Enter');
  const before = await screenX(marker(page,'mango'));
  await expect.poll(() => screenX(item(page,'mango'))).toBeLessThan(start - 2);
  await expect.poll(() => screenX(marker(page,'mango'))).toBeLessThan(before - 1);
  expect(await screenX(item(page,'noki'))).toBeCloseTo(resting,0);
  await screenshot(page,info.outputPath('vieras-kavelee.png'));
  await cancelSelection(page);
  await item(page,'mango').press('Enter');
  const selected = await screenX(item(page,'mango'));
  await expect.poll(() => screenX(item(page,'mango'))).toBeLessThan(selected - 2);
  await marker(page,'petbed').press('Enter');
  const bed = await screenX(item(page,'mango'));
  await page.waitForTimeout(1000);
  expect(await screenX(item(page,'mango'))).toBeCloseTo(bed,0);
  await expect(item(page,'mango')).toHaveAttribute('data-pose','sleep');
});

test('Puhelimella kutsutut vieraat saavat omat paikat täydentyvässä kahvilassa', async ({page},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const id of ['aava','sumi','nova','luna','disco','helmi','mochi']) {
    await call(page,id);
    const game = await save(page);
    const guest = game.entities.find((entity: {id:string}) => entity.id === id);
    const neighbors = game.entities.filter((entity: {id:string;room:string}) =>
      entity.id !== id && entity.room === 'cafe' &&
      ['ella','mango','noki','aava','sumi','nova','luna','disco','helmi','mochi'].includes(entity.id));
    expect(neighbors.every((other: {x:number;y:number}) =>
      Math.abs(other.x-guest.x) >= 15 || Math.abs(other.y-guest.y) >= 14)).toBe(true);
  }
  await expect(page.locator('.sprite-cat, .sprite-person')).toHaveCount(10);
  await screenshot(page,info.outputPath('vieraat-omilla-paikoillaan.png'));
});

test('Story 17 · vieras liikkuu reunalta ja vähennetty liike näyttää palautteen', async ({page}) => {
  await click(page,'phone');
  const movement = await control(page,'call:aava').evaluate(button => {
    (button as HTMLButtonElement).click();
    const guest = document.querySelector<HTMLElement>('[data-item="aava"]')!;
    const motion = guest.getAnimations().find(animation => animation.effect instanceof KeyframeEffect && animation.effect.getKeyframes().some(frame => frame.translate));
    if (!motion) throw new Error('Saapumisliike puuttuu.');
    motion.pause();
    motion.currentTime = 0;
    const start = guest.getBoundingClientRect().x;
    motion.currentTime = 500;
    const end = guest.getBoundingClientRect().x;
    motion.finish();
    return start-end;
  });
  expect(movement).toBeGreaterThan(30);
  await item(page,'aava').press('Enter');
  const departure = await control(page,'goodbye:right').evaluate(button => {
    (button as HTMLButtonElement).click();
    const guest = document.querySelector('.departing');
    return { animated:!!guest?.getAnimations().length, farewell:guest?.querySelector('.farewell')?.textContent };
  });
  expect(departure).toEqual({animated:true,farewell:'Hei!'});
  await page.emulateMedia({reducedMotion:'reduce'});
  await click(page,'phone');
  await control(page,'call:aava').evaluate(button => (button as HTMLButtonElement).click());
  expect(await item(page,'aava').evaluate(node => node.getAnimations().length)).toBe(0);
  await expect(message(page)).toHaveText('Aava saapui!');
});

test('Kodin pelipalaute · vaatekaappi ja hammasharja', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  const press = async (target: Locator) => { if (touch) await target.tap(); else await target.click(); };
  await room(page,'home');
  await press(item(page,'cabinet'));
  for (const outfit of ['pajamas','gym','party']) {
    await press(control(page,'home-wear:'+outfit));
    await expect(control(page,'home-wear:'+outfit)).toHaveAttribute('aria-pressed','true');
    expect((await savedItem(page,'ella')).outfit).toBe(outfit);
    expect((await savedItem(page,outfit)).parent).toBe('cabinet');
  }
  await screenshot(page,info.outputPath('vaatekaappi.png'));
  await press(page.getByRole('button',{name:'Sulje'}));
  await useMark(page,'toothpaste','brush',touch);
  expect((await savedItem(page,'brush')).pasted).toBe(true);
  await useMark(page,'brush','ella',touch);
  expect(await savedItem(page,'brush')).toMatchObject({parent:'ella',link:'carry'});
  expect(await savedItem(page,'toothpaste')).toMatchObject({room:'home',x:89,y:58});
  await page.reload();
  expect((await savedItem(page,'ella')).outfit).toBe('party');
  expect((await savedItem(page,'brush')).parent).toBe('ella');
});

test('Kodin pelipalaute · risti-nolla toimii offline-tilassa', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  const press = async (target: Locator) => { if (touch) await target.tap(); else await target.click(); };
  const cell = (index: number) => control(page,'tic-cell:'+index);
  await room(page,'home');
  await ready(page);
  await press(item(page,'home-tic'));
  await press(cell(4));
  const board = (await save(page)).ticBoard;
  expect(board[4]).toBe('X');
  expect(board.filter((mark: string) => mark === 'O')).toHaveLength(1);
  await expect(cell(4)).toHaveAttribute('aria-disabled','true');
  await screenshot(page,info.outputPath('risti-nolla.png'));
  await context.setOffline(true);
  try {
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.reload();
    await press(item(page,'home-tic'));
    await expect(cell(4)).toHaveAccessibleName(/risti/);
    expect((await save(page)).ticBoard).toEqual(board);
    await press(control(page,'tic-reset'));
    await expect(page.locator('.tic-cell[aria-disabled="false"]')).toHaveCount(9);
    await press(cell(0));
    await expect(cell(0)).toHaveAccessibleName(/risti/);
  } finally { await context.setOffline(false); }
});

test('Vapaa leikki kahvilassa · pöytätaso, matto ja hylkäykset', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await bringLuna(page);
  await fixture(page,'counter').click();
  await call(page,'aava');
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    for (const actor of game.entities) {
      if (actor.room === 'cafe' && actor.roam !== undefined) actor.roam = 0;
    }
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  await useMark(page,'aava','chair',touch);
  const surface = (await item(page,'table').locator('[data-surface]').boundingBox())!;
  await gesture(page,'cup',[surface.x+surface.width*.7,surface.y+surface.height*.45],touch,false,async () => {
    await expect(page.locator('#drop-preview')).toBeVisible();
  });
  await expect(cafeStatus(page)).toHaveText('Muki pöydällä!');
  expect(await savedItem(page,'cup')).toMatchObject({parent:'table',slot:2});
  await screenshot(page,info.outputPath('muki-poydalla.png'));
  await gesture(page,'cup',await boardPoint(page,39,78),touch);
  await expect(cafeStatus(page)).toHaveText('Paikallaan!');
  expect(await savedItem(page,'cup')).not.toHaveProperty('parent');
  await expect(item(page,'luna')).toHaveAttribute('aria-pressed','false');
  if (touch) await item(page,'luna').tap();
  else await tap(page,'luna');
  await expect(item(page,'luna')).toHaveAttribute('aria-pressed','true');
  await pointTap(page,await boardPoint(page,52,87),touch);
  await expect(cafeStatus(page)).toHaveText('Paikallaan!');
  expect(await savedItem(page,'luna')).toMatchObject({x:expect.closeTo(52,0),y:expect.closeTo(87,0)});
  await screenshot(page,info.outputPath('luna-matolla.png'));
  const luna = await savedItem(page,'luna');
  await gesture(page,'luna',await boardPoint(page,43,24),touch);
  await expect(cafeStatus(page)).toContainText('Kokeile lattiaa');
  await screenshot(page,info.outputPath('seinapudotus.png'));
  await gesture(page,'luna',await boardPoint(page,-2,79),touch);
  await expect(cafeStatus(page)).toContainText('paikalleen');
  expect(await savedItem(page,'luna')).toEqual(luna);
  await useMark(page,'mango','petbed',touch);
  await gesture(page,'luna','petbed',touch);
  await expect(cafeStatus(page)).toContainText('varattu');
  expect(await savedItem(page,'luna')).toEqual(luna);
  await gesture(page,'luna',await boardPoint(page,42,82),touch,true);
  await expect(cafeStatus(page)).toContainText('peruttu');
  expect(await savedItem(page,'luna')).toEqual(luna);
  await tap(page,'luna');
  await pointTap(page,await boardPoint(page,44,28),touch);
  await expect(cafeStatus(page)).toContainText('Valinta peruttu');
  await tap(page,'luna');
  await pointTap(page,await boardPoint(page,62,92),touch);
  await expect(cafeStatus(page)).toHaveText('Paikallaan!');
  const lunaOnFloor = await savedItem(page,'luna');
  expect(lunaOnFloor).toMatchObject({x:expect.closeTo(62,0),y:expect.closeTo(92,0)});
  await useMark(page,'cup','table',touch);
  await useMark(page,'plate','table',touch);
  await useMark(page,'cake','table',touch);
  await useMark(page,'muffin','table',touch);
  await gesture(page,'yarn',[surface.x+surface.width*.5,surface.y+surface.height*.45],touch);
  await expect(cafeStatus(page)).toHaveText('Pöytä on täynnä.');
  await page.reload();
  expect(await savedItem(page,'luna')).toEqual(lunaOnFloor);
  expect(await savedItem(page,'cup')).toMatchObject({parent:'table'});
});

test('Vapaa leikki kahvilassa · tarjoilu ja kissat', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await bringLuna(page);
  await fixture(page,'counter').click();
  await call(page,'aava');
  await useMark(page,'aava','chair',touch);
  await item(page,'luna').press('Enter');
  await pointTap(page,await boardPoint(page,14,91),touch);
  await tap(page,'plate');
  await pointTap(page,await boardPoint(page,52,75),touch);
  await expect(cafeStatus(page)).toHaveText('Paikallaan!');
  await useMark(page,'muffin','plate',touch);
  await expect(cafeStatus(page)).toHaveText('Muffinssi lautasella!');
  expect(await savedItem(page,'muffin')).toMatchObject({parent:'plate',link:'topping'});
  await useMark(page,'plate','aava',touch);
  await expect(cafeStatus(page)).toHaveText('Nam, muffinssia!');
  await fixture(page,'counter').click();
  const cleanPlate = page.getByRole('button',{name:'Lautanen',exact:true});
  const plateId = (await cleanPlate.getAttribute('data-item'))!;
  await useMark(page,'cake',plateId,touch);
  await expect(cafeStatus(page)).toHaveText('Kakku lautasella!');
  await screenshot(page,info.outputPath('kakku-lautasella.png'));
  await useMark(page,plateId,'luna',touch);
  await expect(cafeStatus(page)).toHaveText('Nam, kakkua!');
  await useMark(page,'pot','cup',touch);
  await expect(cafeStatus(page)).toHaveText('Muki täynnä!');
  await screenshot(page,info.outputPath('kahvikannu.png'));
  await useMark(page,'cup','ella',touch);
  await expect(cafeStatus(page)).toHaveText('Hörps!');
  await screenshot(page,info.outputPath('ella-juo.png'));
  expect(await savedItem(page,'cup')).toMatchObject({dirty:true});
  await useMark(page,'catfood','bowl',touch);
  await expect(cafeStatus(page)).toHaveText('Ruoka on valmista!');
  await screenshot(page,info.outputPath('ruokakuppi.png'));
  await useMark(page,'bowl','mango',touch);
  await expect(cafeStatus(page)).toHaveText('Rouskis!');
  await useMark(page,'mango','petbed',touch);
  await expect(cafeStatus(page)).toHaveText('Hyvää yötä!');
  const yarn = await savedItem(page,'yarn');
  for (let turn = 0; turn < 2; turn++) {
    await useMark(page,'yarn','mango',touch);
    await expect(cafeStatus(page)).toHaveText('Nappasin kerän!');
  }
  await screenshot(page,info.outputPath('keraleikki.png'));
  expect(await savedItem(page,'yarn')).toEqual(yarn);
  expect(await savedItem(page,'mango')).toMatchObject({pose:'sleep'});
  for (const cat of ['luna','mango','noki']) await useMark(page,cat,'tree',touch);
  await screenshot(page,info.outputPath('kiipeilypuu.png'));
  expect(new Set(await Promise.all(['luna','mango','noki'].map(async cat => (await savedItem(page,cat)).slot))).size).toBe(3);
});

for (const [source, vessel, fill] of [['pot','cup','coffee'], ['catfood','bowl','catfood']] as const) {
  test('Astioiden täyttö eri paikoissa · ' + (fill === 'coffee' ? 'kahvi' : 'kissanruoka'), async ({page},info) => {
    const touch = info.project.name === 'android-emulaatio';
    await applyAndroidOrientation(page,touch);
    await click(page,'mute');
    const initial = await save(page);
    for (const [place, reverse, dragSource] of [
      ['hylly',false,true], ['pöytä',false,false], ['lattia',true,true], ['syli',false,true],
      ['liikkuva syli',false,false], ['keittiö',true,false],
    ] as const) {
      await test.step(place, async () => {
        await page.evaluate(({initial, place, source, vessel}) => {
          const scene = structuredClone(initial);
          const from = scene.entities.find((entity: {id:string}) => entity.id === source);
          const dish = scene.entities.find((entity: {id:string}) => entity.id === vessel);
          const ella = scene.entities.find((entity: {id:string}) => entity.id === 'ella');
          if (place !== 'hylly') {
            for (const entity of [from,dish]) {
              delete entity.parent;
              delete entity.link;
              delete entity.slot;
            }
            Object.assign(from,{x:26,y:82});
            Object.assign(dish,{x:48,y:84});
          }
          if (place === 'pöytä') Object.assign(dish,{parent:'table',link:'surface',slot:1,x:51,y:62});
          if (place.endsWith('syli')) Object.assign(dish,{parent:'ella',link:'carry',x:ella.x,y:ella.y});
          if (place === 'keittiö') {
            scene.room = ella.room = from.room = dish.room = 'kitchen';
            ella.x = 16;
          }
          localStorage.setItem('ellankittyworld-v1',JSON.stringify(scene));
        }, {initial,place,source,vessel});
        await page.reload();
        const from = reverse ? vessel : source;
        const to = reverse ? source : vessel;
        const dishBefore = await savedItem(page,vessel);
        const boardTop = (await page.locator('#board').boundingBox())!.y;
        if (!dragSource) {
          const start = (await item(page,from).boundingBox())!;
          await pointTap(page,[start.x+start.width/2,start.y+start.height/2],touch);
          await expect(marker(page,to)).toBeVisible();
          expect((await page.locator('#board').boundingBox())!.y).toBeCloseTo(boardTop,0);
          if (place === 'liikkuva syli') {
            const markX = (await marker(page,to).boundingBox())!.x;
            await walkTo(page,44,touch);
            expect((await marker(page,to).boundingBox())!.x).toBeGreaterThan(markX);
          }
        }
        const target = (await item(page,to).boundingBox())!;
        // Osutaan reunan tuntumaan näkyvän SVG-siluetin ulkopuolella.
        const point: [number,number] = [target.x + target.width / 2, target.y + (place === 'pöytä' ? -2 : 2)];
        if (dragSource) await gesture(page,from,point,touch);
        else await pointTap(page,point,touch);
        await expect(message(page)).toHaveText(fill === 'coffee' ? 'Muki täynnä!' : 'Ruoka on valmista!');
        expect(await savedItem(page,vessel)).toEqual({...dishBefore,fill});
        expect(!!(await savedItem(page,source))).toBe(fill === 'coffee');
        if (place === 'pöytä') await screenshot(page,info.outputPath('taytto-poydalla.png'));
      });
    }
  });
}

test('Kahvilan alkutila ja kilahdus · ruokakuppi ja Ellan hiljainen siirto', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await ready(page);
  await page.context().setOffline(true);
  await page.evaluate(() => {
    document.body.dataset.effectCount = '0';
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function(...args) {
      document.body.dataset.effectCount = String(Number(document.body.dataset.effectCount) + 1);
      return start.apply(this,args);
    };
  });
  await useMark(page,'catfood','floor-bowl',touch);
  expect(await savedItem(page,'floor-bowl')).toMatchObject({fill:'catfood'});
  await expect(page.locator('body')).toHaveAttribute('data-effect-count','1');
  const board = (await page.locator('#board').boundingBox())!;
  const start = (await item(page,'ella').boundingBox())!;
  await gesture(page,'ella',[board.x+board.width*.19,start.y+start.height/2],touch);
  await expect(cafeStatus(page)).toHaveText('Ella siirtyi.');
  await expect(page.locator('body')).toHaveAttribute('data-effect-count','1');
  await fixture(page,'cafe-entrance').click();
  await expect(cafeStatus(page)).toHaveText('Kahvila on auki!');
  await expect(page.locator('body')).toHaveAttribute('data-effect-count','2');
});

test('Vapaa leikki kahvilassa · vitriini, WC, vieras ja offline', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await ready(page);
  for (const id of ['coffee','apron','luna']) await expect(item(page,id)).toHaveCount(0);
  await expect(page.locator('.sprite-cat')).toHaveCount(2);
  await expect(page.locator('.sprite-dish')).toHaveCount(4);
  for (const id of ['cake','muffin','catfood','pot','cup','plate','bowl']) {
    await expect(item(page,id)).toHaveAttribute('data-link','display');
  }
  await expect(item(page,'floor-bowl')).toBeVisible();
  expect(await item(page,'floor-bowl').getAttribute('data-link')).toBeNull();
  await expect(page.getByText('Huoneessa',{exact:true})).toHaveCount(0);
  await screenshot(page,info.outputPath('kahvilan-alkutila.png'));
  await call(page,'aava');
  await screenshot(page,info.outputPath('vieras-kutsuttu.png'));
  await item(page,'counter').press('Enter');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(cafeStatus(page)).toHaveText('Valikoima on jo esillä.');
  await screenshot(page,info.outputPath('vitriini-taytetty.png'));
  await useMark(page,'muffin','table',touch);
  await useMark(page,'mango','counter',touch);
  await expect(cafeStatus(page)).toHaveText('Voi ei, kaikki herkut menivät!');
  await screenshot(page,info.outputPath('luna-vitriinissa.png'));
  expect(await savedItem(page,'muffin')).toMatchObject({parent:'table'});
  expect(await savedItem(page,'cake')).toBeUndefined();
  expect(await savedItem(page,'mango')).not.toHaveProperty('parent');
  expect(await cafeStatus(page).evaluate(node => Number.parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(androidLandscape && touch ? 13 : 17);
  expect((await cafeStatus(page).boundingBox())!.y).toBeLessThan((await page.locator('#board').boundingBox())!.y);
  await item(page,'counter').press('Enter');
  await useMark(page,'noki','door',touch);
  await expect(cafeStatus(page)).toHaveText('WC-käynti tehty!');
  expect(await savedItem(page,'noki')).toMatchObject({room:'cafe',x:29,y:78});
  await screenshot(page,info.outputPath('kissa-wc.png'));
  await useMark(page,'aava','door',touch);
  await expect(cafeStatus(page)).toHaveText('WC-käynti tehty!');
  expect(await savedItem(page,'aava')).toMatchObject({x:22,y:72});
  await screenshot(page,info.outputPath('vieras-wc.png'));
  await page.reload();
  expect(await savedItem(page,'aava')).toMatchObject({room:'cafe'});
  await walkTo(page,22,touch);
  await page.keyboard.press('ArrowUp');
  await nearby(page,'door').click();
  await expect(cafeStatus(page)).toHaveText('WC-käynti tehty!');
  await screenshot(page,info.outputPath('ella-wc.png'));
  await walkTo(page,33,touch);
  await useMark(page,'yarn','aava',touch);
  await tap(page,'aava');
  await click(page,'goodbye:right');
  await expect(cafeStatus(page)).toHaveText('Aava sanoo Ellalle: Hei!');
  await screenshot(page,info.outputPath('aava-ulos.png'));
  expect(await savedItem(page,'yarn')).toMatchObject({parent:'aava',room:'away'});
  expect(await savedItem(page,'ella')).toMatchObject({room:'cafe'});
  await call(page,'aava');
  await expect(cafeStatus(page)).toContainText('Aava saapui');
  await page.emulateMedia({reducedMotion:'reduce'});
  await context.setOffline(true);
  try {
    await page.reload();
    await tap(page,'mango');
    await expect(cafeStatus(page)).toContainText('Prrr!');
    await screenshot(page,info.outputPath('offline-vahennetty-liike.png'));
  } finally {
    await context.setOffline(false);
  }
});

test('Sopivat kohteet näkyvät ennen osumista ja osittain peittynyt tuoli toimii merkistä', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await gesture(page,'catfood','mango',touch,true,async () => {
    await expect(marker(page,'noki')).toBeVisible();
    await expect(marker(page,'mango')).toBeVisible();
    await expect(marker(page,'ella')).toHaveCount(0);
  });
  await expect(page.locator('[data-placement]')).toHaveCount(0);
  await call(page,'aava');
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    const chair = game.entities.find((entity: {id:string}) => entity.id === 'chair');
    const guest = game.entities.find((entity: {id:string}) => entity.id === 'aava');
    Object.assign(guest,{x:chair.x,y:chair.y,roam:0});
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  await expect(nearby(page,'chair')).toBeVisible();
  await expect(nearby(page,'chair2')).toHaveCount(0);
  await expect(marker(page,'petbed')).toHaveCount(0);
  expect(await item(page,'chair').evaluate(element => {
    const rect = element.getBoundingClientRect();
    return document.elementsFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)
      .map(node => node.closest('[data-item]')).find(Boolean)?.getAttribute('data-item');
  })).toBe('aava');
  if (touch) await nearby(page,'chair').tap();
  else await nearby(page,'chair').click();
  await expect(page.locator('[data-nearby]')).toHaveCount(0);
  expect((await save(page)).entities.find((entity: {id:string}) => entity.id === 'ella')).toMatchObject({parent:'chair',pose:'sit'});
  await tap(page,'aava');
  await expect(marker(page,'chair')).toHaveCount(0);
  await expect(marker(page,'chair2')).toBeVisible();
  await gesture(page,'aava','chair2',touch,false,undefined,true);
  expect((await save(page)).entities.find((entity: {id:string}) => entity.id === 'aava')).toMatchObject({parent:'chair2'});
  await tap(page,'mango');
  await expect(marker(page,'petbed')).toBeVisible();
  await room(page,'kitchen');
  await expect(page.locator('.placement-marker')).toHaveCount(0);
});

test('Sormella tai hiirellä ruoki, peru, kanna ja lataa uudelleen', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await gesture(page,'catfood','mango',touch,true);
  await expect(message(page)).toContainText('peruttu');
  await expect(item(page,'catfood')).toHaveAccessibleName('Kissanruoka');
  await gesture(page,'catfood','ella',touch);
  await expect(message(page)).toContainText('talteen');
  await gesture(page,'catfood','mango',touch);
  await expect(message(page)).toContainText('maiskuttelee');
  await expect(item(page,'catfood')).toHaveAccessibleName('Likainen Ruokakuppi');
  await tap(page,'noki');
  await expect(message(page)).toContainText('kehrää');
  await cancelSelection(page);
  await fixture(page,'counter').click();
  await expect(item(page,'cup')).toHaveAttribute('data-link','display');
  await screenshot(page,info.outputPath('ella-vitriinilla.png'));
  await tap(page,'cup');
  await marker(page,'ella').click();
  await expect(message(page)).toContainText('otti tavaran');
  await room(page,'home');
  await page.reload();
  await expect(page.getByRole('heading',{name:'Ellan koti',exact:true})).toBeVisible();
  expect((await save(page)).entities.find((thing: {id:string})=>thing.id==='cup')).toMatchObject({room:'home',parent:'ella'});
});

test('Vieras, tarjoilu ja tiskaus', async ({page},info) => {
  await fixture(page,'counter').click();
  await call(page,'aava');
  await pair(page,'aava','chair');
  await useMark(page,'pot','cup',false);
  await pair(page,'cup','aava');
  await expect(message(page)).toContainText('Hörps');
  await screenshot(page,info.outputPath('kahvilapalvelu.png'));
  await send(page,'cup','kitchen');
  await useMark(page,'cup','sink',info.project.name === 'android-emulaatio');
  await expect(item(page,'cup')).toHaveAccessibleName('Muki');
});

test('Keittiön vapaa leikki · kolme reseptiä ja annos kahvilaan', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  if (androidLandscape) await page.emulateMedia({reducedMotion:'reduce'});
  await ready(page);
  await room(page,'kitchen');
  await pointTap(page,await boardPoint(page,56,47),touch);
  const smoothie = page.getByRole('region',{name:'Mansikkasmoothie · ohje'});
  await expect(smoothie).toContainText('Etsi maito jääkaapista ja vedä se laitteeseen.');
  await tap(page,'fridge');
  await expect(item(page,'milk')).toBeVisible();
  await tap(page,'milk');
  await tap(page,'blender');
  expect(await savedItem(page,'milk')).toMatchObject({parent:'fridge',link:'store'});
  await expect(message(page)).toContainText('Vedä maito laitteeseen');
  await gesture(page,'milk','blender',touch);
  await screenshot(page,info.outputPath('smoothien-ohje.png'));
  await page.context().setOffline(true);
  await page.reload();
  expect(await savedItem(page,'milk')).toMatchObject({parent:'blender',link:'input'});
  await tap(page,'fridge');
  await gesture(page,'berry','blender',touch);
  await gesture(page,'glass','blender',touch);
  await click(page,'cook:blender');
  await expect(smoothie.getByRole('status')).toHaveText('Mansikkasmoothie valmiina pöydällä!');
  expect(await savedItem(page,'glass')).toMatchObject({parent:'worktop',link:'surface',fill:'smoothie'});
  await screenshot(page,info.outputPath('smoothie-valmis.png'));
  await page.reload();
  expect(await savedItem(page,'glass')).toMatchObject({parent:'worktop',link:'surface',fill:'smoothie'});
  await useMark(page,'glass','ella',touch);
  await expect(message(page)).toHaveText('Hörps!');
  expect(await savedItem(page,'glass')).toMatchObject({dirty:true});
  await useMark(page,'glass','sink',touch);
  await useMark(page,'glass','sink',touch);
  expect(await savedItem(page,'glass')).toMatchObject({fill:'water'});
  await page.context().setOffline(false);

  await tap(page,'fridge');
  await gesture(page,'dough','oven',touch);
  expect(await savedItem(page,'dough')).toMatchObject({parent:'oven',link:'input'});
  await gesture(page,'kitchen-plate','oven',touch);
  await click(page,'cook:oven');
  await expect(page.locator('.recipe-panel').getByRole('status')).toHaveText('Tähtikeksit valmiina pöydällä!');
  expect(await savedItem(page,'kitchen-plate')).toMatchObject({parent:'worktop',link:'surface',fill:'cookies'});
  await (touch ? item(page,'kitchen-plate').tap() : tap(page,'kitchen-plate'));
  await control(page,'route:left').press('Enter');
  expect(await savedItem(page,'kitchen-plate')).toMatchObject({room:'cafe',fill:'cookies'});
  await useMark(page,'kitchen-plate','ella',touch);
  expect(await savedItem(page,'kitchen-plate')).toMatchObject({room:'cafe',dirty:true});

  await room(page,'kitchen');
  await fixture(page,'pantry').click();
  await tap(page,'fridge');
  const milk = (await page.getByRole('button',{name:'Maito',exact:true}).getAttribute('data-item'))!;
  await gesture(page,milk,'oven',touch);
  await expect(message(page)).toContainText('tarvitsee nämä');
  await gesture(page,milk,'brewer',touch);
  await gesture(page,'cocoa','brewer',touch);
  await gesture(page,'kitchen-cup','brewer',touch);
  const command = control(page,'cook:brewer');
  await expect(command).toBeVisible();
  await screenshot(page,info.outputPath('tee-kaakao-laitteesta.png'));
  await (touch ? command.tap() : command.click());
  const completed = page.getByRole('region',{name:'Kuuma kaakao · ohje'});
  await expect(completed.getByRole('status')).toHaveText('Herkullinen kaakao valmiina pöydällä!');
  await expect(item(page,'kitchen-cup')).toHaveAccessibleName('Kuuma kaakao');
  expect(await savedItem(page,'kitchen-cup')).toMatchObject({parent:'worktop',link:'surface',fill:'chocolate'});
  await screenshot(page,info.outputPath('kaakao-tyotasolla.png'));
});

test('Täydeltä työtasolta kaakao ohjataan lattialle ja resepti kertoo paikan', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await room(page,'kitchen');
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    for (const [slot,id] of ['glass','kitchen-plate','berry','dough'].entries()) {
      const item = game.entities.find((item: {id:string}) => item.id === id);
      Object.assign(item,{parent:'worktop',link:'surface',slot,x:48,y:78});
    }
    for (const id of ['milk','cocoa','kitchen-cup']) {
      const item = game.entities.find((item: {id:string}) => item.id === id);
      Object.assign(item,{parent:'brewer',link:'input',x:72,y:45});
      delete item.slot;
    }
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  await page.clock.install({time:new Date('2026-12-28T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-12-28T12:01:00Z'));
  await item(page,'brewer').press('Enter');
  await click(page,'cook:brewer');
  const notice = page.getByRole('region',{name:'Kuuma kaakao · ohje'});
  await expect(notice.getByRole('status')).toHaveText('Herkullinen kaakao valmiina lattialla!');
  expect(await savedItem(page,'kitchen-cup')).toMatchObject({room:'kitchen',fill:'chocolate'});
  expect(await savedItem(page,'kitchen-cup')).not.toHaveProperty('parent');
  await expect(page.locator('[data-link="surface"]')).toHaveCount(4);
  await expect(item(page,'kitchen-cup')).toBeInViewport();
  await screenshot(page,info.outputPath('kaakao-lattialla.png'));
  await page.clock.runFor(3999);
  await expect(notice).toBeVisible();
  await page.clock.runFor(1);
  await expect(notice).toBeHidden();
});

test('Keittiön vapaa leikki · jääkaappi, matto ja Lumi', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await room(page,'kitchen');
  await useMark(page,'glass','fridge',touch);
  await tap(page,'fridge');
  const fridge = page.getByRole('region',{name:'Jääkaapin sisältö'});
  await expect(fridge).toBeVisible();
  await expect(item(page,'glass')).toBeVisible();
  await gesture(page,'glass','worktop',touch);
  expect(await savedItem(page,'glass')).toMatchObject({parent:'worktop',link:'surface'});
  await click(page,'kitchen-close');
  const cat = (await item(page,'lumi').boundingBox())!;
  const [matX,matY] = await boardPoint(page,74,93);
  await gesture(page,'lumi',[matX,matY-cat.height*.44],touch);
  await expect(message(page)).toHaveText('Paikallaan!');
  expect((await savedItem(page,'lumi')).x).toBeGreaterThan(65);
  await gesture(page,'kitchen-mouse',await boardPoint(page,94,10),touch);
  await expect(message(page)).toContainText('Kokeile lattiaa');
  await useMark(page,'kitchen-mouse','lumi',touch);
  await expect(message(page)).toContainText('Lumi nappasi lelun');
  await useMark(page,'wrapper','bin',touch);
  await expect(item(page,'wrapper')).toHaveCount(0);
  await fixture(page,'pantry').click();
  await fixture(page,'pantry').click();
  await expect(message(page)).toHaveText('Tarvikkeet ovat jo esillä.');
});

test('Keittiön testipalaute · käsienpesu, siivous ja kissan herkku', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await room(page,'kitchen');
  const wash = item(page,'sink').getByText('Pese kädet',{exact:true});
  const toolPlaces = [['mop',94.5],['cloth',85]] as const;
  for (const [id,x] of toolPlaces) {
    expect(await savedItem(page,id)).toMatchObject({x,y:19.5});
    await expect(item(page,id)).toBeVisible();
  }
  await expect(item(page,'wrapper')).toHaveClass(/art-paper-ball/);
  const paper = await savedItem(page,'wrapper');
  await useMark(page,'wrapper','bin',touch);
  await expect(item(page,'wrapper')).toHaveCount(0);
  await (touch ? wash.tap() : wash.click());
  await expect(page.locator('.soap-bubble')).toBeVisible();
  await expect(message(page)).toHaveText('Ella pesi kätensä!');
  expect(await savedItem(page,'ella')).toMatchObject({pose:'wash'});
  expect(await savedItem(page,'wrapper')).toEqual(paper);

  await (touch ? item(page,'mop').tap() : tap(page,'mop'));
  await expect(marker(page,'fridge')).toHaveCount(0);
  await marker(page,'kitchen-spill').click();
  await expect(message(page)).toHaveText('Lattia kuiva!');
  await expect(item(page,'kitchen-spill')).toHaveCount(0);
  await useMark(page,'cloth','worktop',touch);
  await expect(item(page,'kitchen-crumbs')).toHaveCount(0);
  await page.reload();
  await expect(item(page,'kitchen-crumbs')).toHaveCount(0);
  await expect(item(page,'kitchen-spill')).toHaveCount(0);
  for (const [id,x] of toolPlaces) {
    expect(await savedItem(page,id)).toMatchObject({x,y:19.5});
    await expect(item(page,id)).toBeVisible();
  }
  await useMark(page,'glass','sink',touch);
  await expect(item(page,'kitchen-spill')).toBeVisible();
  await (touch ? wash.tap() : wash.click());
  await expect(message(page)).toHaveText('Ella pesi kätensä!');
  await expect(item(page,'wrapper')).toHaveCount(1);
  expect(await savedItem(page,'wrapper')).toEqual(paper);
  await screenshot(page,info.outputPath('siivousvalineet-ja-paperimytty.png'));

  await tap(page,'fridge');
  await gesture(page,'dough','oven',touch);
  await gesture(page,'kitchen-plate','oven',touch);
  await click(page,'cook:oven');
  await expect(item(page,'kitchen-crumbs')).toBeVisible();
  await useMark(page,'kitchen-plate','lumi',touch);
  await expect(message(page)).toHaveText('Lumi rouskutti tähtikeksiä!');
  expect(await savedItem(page,'kitchen-plate')).toMatchObject({dirty:true});
  expect(await savedItem(page,'kitchen-plate')).not.toHaveProperty('fill');
  await screenshot(page,info.outputPath('lumin-tahtikeksi.png'));
});

test('Keikan ohjaimet · Ella lavalle, valot ja offline-uudelleenlataus', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  if (androidLandscape) await page.emulateMedia({reducedMotion:'reduce'});
  const press = async (action: string) => {
    const button = control(page,action);
    if (touch) await button.tap();
    else await button.press('Enter');
  };
  await ready(page);
  await room(page,'stage');
  await expect(page.locator('#board').getByRole('button',{name:'Aloita keikka'})).toBeVisible();
  await expect(page.locator('#board').getByRole('button',{name:'Valokatkaisin'})).toBeInViewport();
  await expect(control(page,'fan')).toHaveCount(0);
  await expect(control(page,'effect')).toHaveCount(0);
  await screenshot(page,info.outputPath('keikan-valmistelu.png'));
  const tint = page.locator('#board .tint');
  const palettes = new Set([await tint.evaluate(el => getComputedStyle(el).backgroundImage)]);
  for (const [id,label] of [['blue','Siniset'],['red','Punaiset'],['yellow','Keltaiset'],['green','Vihreät'],['white','Valkeat'],['blue','Siniset']]) {
    if (touch) await item(page,'stage-switch').tap();
    else await item(page,'stage-switch').press('Enter');
    await expect(item(page,'stage-switch')).toHaveAttribute('data-light',id);
    await expect(message(page)).toHaveText(label+' lavavalot!');
    palettes.add(await tint.evaluate(el => getComputedStyle(el).backgroundImage));
  }
  expect(palettes.size).toBe(5);
  await useMark(page,'disco','platform',touch);
  await useMark(page,'mic','disco',touch);
  expect(await savedItem(page,'disco')).toMatchObject({parent:'platform',pose:'sit'});
  expect(await savedItem(page,'mic')).toMatchObject({parent:'disco',link:'carry'});
  await expect(message(page)).toHaveText('Disco laulaa! Miau, miau! ♪');
  if (touch) await fixture(page,'platform').tap();
  else await item(page,'platform').press('Enter');
  await expect(page.locator('#board').getByRole('group',{name:'Keikan ohjaimet'})).toBeVisible();
  expect(await savedItem(page,'ella')).toMatchObject({parent:'platform',link:'seat'});
  await press('stage-cue:dance');
  await expect(page.locator('#board')).toHaveAttribute('data-move','dance');
  for (const id of ['ella','disco']) {
    const [left,right] = await animationPositions(item(page,id).locator('.figure'),'stage-dance',[188,563],true);
    expect(right-left).toBeGreaterThan(10);
  }
  await press('stage-cue:jump');
  for (const id of ['ella','disco']) {
    const [up,down] = await animationPositions(item(page,id).locator('.figure'),'stage-jump',[312,566],false);
    expect(down-up).toBeGreaterThan(8);
  }
  await press('stage-cue:smoke');
  await expect(page.locator('.stage-smoke')).toBeVisible();
  const [smokeRight,smokeLeft,smokeBack] = await animationPositions(page.locator('.stage-smoke'),'stage-drift',[1300,2800,4200],true);
  expect(smokeRight-smokeLeft).toBeGreaterThan(14);
  expect(smokeBack-smokeLeft).toBeGreaterThan(14);
  await press('stage-cue:fire');
  await expect(page.locator('.stage-fire')).toBeVisible();
  const [fireLow,fireHigh] = await animationPositions(page.locator('.fire-plume').first(),'stage-flame-rise',[70,565],false);
  expect(fireLow-fireHigh).toBeGreaterThan(10);
  await press('effect');
  await expect(page.locator('.stage-confetti')).toBeVisible();
  await expect(page.locator('.stage-confetti i')).toHaveCount(105);
  await screenshot(page,info.outputPath('keikka-kaynnissa.png'));
  const [high,low] = await animationPositions(page.locator('.stage-confetti i').first(),'stage-rain',[700,1600],false);
  expect(low-high).toBeGreaterThan(15);
  await expect(page.locator('.stage-fire')).toBeHidden();

  await page.context().setOffline(true);
  await page.reload();
  await expect(page.locator('#board')).toHaveClass(/concert/);
  await expect(item(page,'stage-switch')).toHaveAttribute('data-light','blue');
  await expect(control(page,'effect')).toHaveAccessibleName('Konfetti pois');
  await expect(page.locator('.stage-smoke')).toBeHidden();
  await expect(item(page,'mic')).toHaveAttribute('data-link','carry');
  if (touch) await item(page,'disco').tap();
  else await tap(page,'disco');
  await expect(message(page)).toContainText('Disco laulaa! Miau, miau! ♪');
  await press('concert');
  await expect(page.locator('#board')).not.toHaveClass(/concert/);
  await expect(control(page,'effect')).toHaveCount(0);
  await fixture(page,'platform').click();
  await expect(control(page,'effect')).toHaveAccessibleName('Konfetti');
});

test('Keikkasalin vierailut ja vaaterekki toimivat suoraan huoneesta', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await room(page,'stage');
  for (const obsolete of ['artist','stage-rack','stage-hat-off','stage-exit']) await expect(control(page,obsolete)).toHaveCount(0);
  const modal = page.getByRole('dialog');
  const rackButton = (name: string) => modal.getByRole('button',{name,exact:true});
  await tap(page,'rack');
  await rackButton('Pue · Tähtihattu').click();
  await expect(item(page,'ella')).toHaveAttribute('data-hat','starhat');
  await rackButton('Pue · Rusettihattu').click();
  await expect(item(page,'ella')).toHaveAttribute('data-hat','bowhat');
  await expect(rackButton('Pue · Tähtihattu')).toBeVisible();
  for (const name of ['Lava-asu','Punainen sydänasu','Sininen tähtiasu','Valkea K-Pop-asu']) {
    await rackButton('Pue · '+name).click();
    await expect(rackButton('Palauta · '+name)).toBeVisible();
  }
  await rackButton('Pue · Felicia-maski').click();
  await rackButton('Pue · Felicia-lasit').click();
  await expect(item(page,'ella')).toHaveAttribute('data-mask','feliciaMask');
  await expect(item(page,'ella')).toHaveAttribute('data-glasses','feliciaGlasses');
  await expect(rackButton('Sulje')).toBeInViewport();
  await screenshot(page,info.outputPath('vaaterekki.png'));
  await page.reload();
  await expect(item(page,'ella')).toHaveAttribute('data-hat','bowhat');
  await tap(page,'rack');
  for (const name of ['Valkea K-Pop-asu','Rusettihattu','Felicia-maski','Felicia-lasit']) await rackButton('Palauta · '+name).click();
  await expect(item(page,'ella')).not.toHaveAttribute('data-hat','bowhat');
  await expect(rackButton('Pue · Rusettihattu')).toBeVisible();
  await rackButton('Sulje').click();
  await call(page,'sumi');
  await tap(page,'sumi');
  await click(page,'goodbye:right');
  await expect(message(page)).toHaveText('Sumi sanoo Ellalle: Hei!');
  expect(await savedItem(page,'sumi')).toMatchObject({room:'away'});
  await walkTo(page,32,touch);
  await item(page,'helmi').press('Enter');
  await gesture(page,'helmi',await control(page,'goodbye:right').evaluate(node => {
    const rect = node.getBoundingClientRect();
    return [rect.x+rect.width/2,rect.y+rect.height/2] as [number,number];
  }),touch);
  await expect(item(page,'helmi')).toHaveCount(0);
  expect(await savedItem(page,'helmi')).toMatchObject({room:'away'});
  expect(await savedItem(page,'ella')).toMatchObject({room:'stage'});
  await call(page,'sumi');
  await call(page,'nova');
  await expect(item(page,'nova')).toBeVisible();
  expect(await savedItem(page,'ella')).toMatchObject({room:'stage'});
});

test('Keikka ja kuultavan musiikin elinkaari', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.context().setOffline(true);
  const tracks = ['halloween', 'kesäloma', 'kultaa', 'meow', 'synttari'];
  const ranges = await page.evaluate(names => Promise.all(names.map(async name => {
    const response = await fetch('./assets/music/'+encodeURIComponent(name)+'-mid.mp3', {
      headers: {Range:'bytes=0-1'},
    });
    return [response.status, response.headers.get('Content-Range'), (await response.arrayBuffer()).byteLength];
  })),tracks);
  for (const range of ranges) expect(range).toEqual([206, expect.stringMatching(/^bytes 0-1\/[0-9]+$/), 2]);
  const audio = page.locator('audio');
  const currentTime = () => audio.evaluate((node: HTMLAudioElement) => node.currentTime);
  const concertTrack = /(?:halloween|kes%C3%A4loma|kultaa|meow)-mid\.mp3$/;
  const finishTrack = () => audio.evaluate((node: HTMLAudioElement) => { node.currentTime = node.duration - .2; });
  await control(page,'route:right').press('Enter');
  await control(page,'route:right').press('Enter');
  if (touch) await fixture(page,'platform').tap();
  else await fixture(page,'platform').click();
  await expect(page.locator('#board')).toHaveClass(/concert/);
  await expect(audio).toHaveAttribute('src',concertTrack);
  await expect.poll(currentTime).toBeGreaterThan(.1);
  await screenshot(page,info.outputPath('ella-lavalla.png'));
  await call(page,'nova');
  await pair(page,'nova','platform');
  await pair(page,'disco','platform');
  const firstTrack = await audio.getAttribute('src');
  await finishTrack();
  await expect(audio).not.toHaveAttribute('src',firstTrack!);
  await expect(audio).toHaveAttribute('src',concertTrack);
  await tap(page,'stage-switch');
  await click(page,'effect');
  await expect(page.locator('#board')).toHaveAttribute('data-light','blue');
  await expect(page.locator('.stage-confetti')).toBeVisible();
  await call(page,'sumi');
  await pair(page,'water','sumi');
  await expect(message(page)).toContainText('Nam, kiitos');
  await fixture(page,'stage-bar').click();
  await expect(message(page)).toHaveText('Baaritiskillä on vettä!');
  await screenshot(page,info.outputPath('konsertti.png'));
  await click(page,'mute');
  await expect(audio).toHaveJSProperty('paused',true);
  const pausedAt = await currentTime();
  await click(page,'mute');
  await expect.poll(currentTime).toBeGreaterThan(pausedAt);
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(audio).toHaveJSProperty('paused',true);
  const hiddenAt = await currentTime();
  await page.evaluate(() => {
    Reflect.deleteProperty(document,'hidden');
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(currentTime).toBeGreaterThan(hiddenAt);
  const backgroundTrack = await audio.getAttribute('src');
  await control(page,'route:right').press('Enter');
  await expect(audio).toHaveAttribute('src',backgroundTrack!);
  await expect(audio).toHaveJSProperty('paused',false);
  if (touch) await item(page,'gift').tap();
  else await tap(page,'gift');
  await expect(audio).toHaveAttribute('src',/synttari-mid\.mp3$/);
  await expect.poll(currentTime).toBeGreaterThan(.1);
  await audio.evaluate((node: HTMLAudioElement) => { node.currentTime = 8; });
  await expect.poll(currentTime).toBeGreaterThanOrEqual(8);
  await page.getByRole('button',{name:'Jatka leikkiä'}).click();
  if (touch) await item(page,'gift').tap();
  else await tap(page,'gift');
  await expect.poll(currentTime).toBeLessThan(3);
  await expect.poll(currentTime).toBeGreaterThan(.1);
  await screenshot(page,info.outputPath('syntymapaivalahja.png'));
  await page.getByRole('button',{name:'Jatka leikkiä'}).click();
  await finishTrack();
  await expect(audio).toHaveAttribute('src',concertTrack);
  await expect.poll(currentTime).toBeGreaterThan(.1);
  await control(page,'route:left').press('Enter');
  await click(page,'concert');
  await expect(page.locator('.stage-confetti')).toBeHidden();
  await expect(audio).toHaveJSProperty('paused',true);
  await expect(audio).not.toHaveAttribute('src',/.+/);
});

test('Iltatoimet, päivän vaihto, juhla ja turvallinen nollaus', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await control(page,'route:right').press('Enter');
  await send(page,'mop','cafe');
  await expect(item(page,'spill')).toHaveCount(0);
  await page.evaluate(() => { Math.random = () => .20; });
  await pair(page,'pot','cup');
  await expect(item(page,'spill')).toBeVisible();
  await pair(page,'mop','spill');
  await expect(item(page,'spill')).toHaveCount(0);
  await room(page,'home');
  await click(page,'clock');
  await expect(page.getByRole('dialog')).toContainText('Aamu tulee itsestään');
  await expect(page.getByRole('dialog').getByRole('button')).toHaveCount(1);
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await tap(page,'cabinet');
  await click(page,'home-wear:pajamas');
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await useMark(page,'brush','ella',info.project.name === 'android-emulaatio');
  await expect(message(page)).toContainText('hampaat');
  await walkTo(page,69);
  await stepDepth(page,'ArrowUp');
  await walkTo(page,83);
  await nearby(page,'bath').click();
  await expect(message(page)).toContainText('peseytyi');
  await walkTo(page,69);
  await stepDepth(page,'ArrowDown');
  await walkTo(page,34);
  await nearby(page,'bed').click();
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
  await nearby(page,'bed').click();
  await click(page,'wake');
  await expect(item(page,'ella')).not.toHaveClass(/sleeping/);
  await expect(control(page,'clock').locator('span')).toHaveText('Päivä 1 06:00');
  await nearby(page,'bed').click();
  await nearby(page,'bed').click();
  await screenshot(page,info.outputPath('univalinnat.png'));
  await click(page,'morning');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(control(page,'clock')).toHaveText('Päivä 2 06:00');
  await expect(item(page,'crumbs')).toBeVisible();
  await tap(page,'secret');
  await expect(page.getByRole('dialog')).toContainText('Tähtikissa');
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await tap(page,'gift');
  await expect(page.getByRole('dialog')).toContainText('Hyvää 9-vuotissyntymäpäivää, Ella!');
  await expect(page.locator('.candle')).toHaveCount(9);
  await screenshot(page,info.outputPath('syntymapaiva.png'));
  await page.getByRole('button',{name:'Jatka leikkiä'}).click();
  await click(page,'settings');
  await click(page,'reset');
  await page.getByRole('button',{name:'Peruuta'}).click();
  await expect(control(page,'clock')).toContainText('Päivä 2');
  await click(page,'settings');
  await click(page,'reset');
  await click(page,'reset-confirm');
  await expect(control(page,'clock')).toContainText('Päivä 1');
  await page.evaluate(() => localStorage.setItem('ellankittyworld-v1','{'));
  await page.reload();
  await expect(message(page)).toContainText('toimiva tallennus palautettiin');
  await page.evaluate(() => localStorage.setItem('ellankittyworld-v1-backup','{'));
  await page.reload();
  await expect(message(page)).toContainText('ei voitu avata');
});

async function installDayClockTestTime(page: Page) {
  await page.clock.install();
  await page.addInitScript(() => {
    // Playwrightin ohjattu aika koskee sivua. Säilytä työntekijän aidot viestit
    // ja anna niille testissä sama aikajana kuin sivun tallennustoimille.
    window.Worker = class extends Worker {
      constructor(url: string | URL, options?: WorkerOptions) {
        super(url,options);
        if (options?.name === 'day-clock') this.addEventListener('message', event => {
          Object.defineProperty(event,'data',{value:performance.timeOrigin + performance.now()});
        });
      }
    };
  });
}

test('Vuorokausi etenee kaksi tuntia minuutissa myös näkyvän ajastinkatkoksen jälkeen', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  if (touch && !androidLandscape) await page.setViewportSize({width:360,height:800});
  await installDayClockTestTime(page);
  await page.reload();
  const clock = control(page,'clock');
  await expect(clock).toHaveText('Päivä 1 06:00');
  await page.clock.fastForward(30_000);
  await expect(clock).toHaveText('Päivä 1 07:00');
  await page.clock.fastForward(30_000);
  await expect(clock).toHaveText('Päivä 1 08:00');
  await page.clock.fastForward(120_000);
  await expect(clock).toHaveText('Päivä 1 12:00');
  await expect(page.locator('#board')).toHaveAttribute('data-day-phase','1');
  await expect(clock).toBeInViewport({ratio:1});
  await expect(control(page,'phone')).toBeInViewport({ratio:1});
  await expect(control(page,'reset')).toBeInViewport({ratio:1});
  await screenshot(page,info.outputPath('kello-12.png'));
  const originalWorker = page.workers().find(worker => worker.url().includes('day-clock'));
  expect(originalWorker).toBeDefined();
  await click(page,'reset');
  await click(page,'reset-confirm');
  await expect(clock).toHaveText('Päivä 1 06:00');
  await expect.poll(() => {
    const workers = page.workers().filter(worker => worker.url().includes('day-clock'));
    return workers.length === 1 && workers[0] !== originalWorker;
  }).toBe(true);
  await page.clock.fastForward(30_000);
  await expect(clock).toHaveText('Päivä 1 07:00');
  await click(page,'phone');
  await page.clock.fastForward(60_000);
  await expect(clock).toHaveText('Päivä 1 09:00');
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Soita kaverille');
  await page.getByRole('button',{name:'Sulje'}).click();
  await page.clock.fastForward(30_000);
  await expect(clock).toHaveText('Päivä 1 10:00');
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));
  await page.clock.fastForward(120_000);
  await expect(clock).toHaveText('Päivä 1 10:00');
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
  await page.clock.fastForward(60_000);
  await expect(clock).toHaveText('Päivä 1 12:00');
});

test('Vuorokausi saa workerin kellonäytteitä käyttöliittymäsäikeen ollessa varattu', async ({page},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  await control(page,'route:right').press('Enter');
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    game.dayElapsed = 29_000;
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.addInitScript(() => {
    window.Worker = class extends Worker {
      constructor(url: string | URL, options?: WorkerOptions) {
        super(url,options);
        if (options?.name === 'day-clock') this.addEventListener('message', (event: MessageEvent<number>) => {
          document.documentElement.dataset.lastDayTick = String(event.data);
        });
      }
    };
  });
  await page.reload();
  await expect.poll(() => page.workers().some(worker => worker.url().includes('day-clock'))).toBe(true);
  await page.waitForFunction(() => document.documentElement.hasAttribute('data-last-day-tick'));
  const {start,end,queued} = await page.evaluate(async () => {
    const root = document.documentElement;
    const queued: number[] = [];
    const observer = new MutationObserver(() => queued.push(Number(root.dataset.lastDayTick)));
    observer.observe(root,{attributes:true,attributeFilter:['data-last-day-tick']});
    const start = performance.timeOrigin + performance.now();
    while (performance.timeOrigin + performance.now() - start < 1250) { /* Varattu pääsäie. */ }
    const end = performance.timeOrigin + performance.now();
    await new Promise(resolve => setTimeout(resolve,300));
    observer.disconnect();
    return {start,end,queued};
  });
  expect(queued.filter(time => time > start && time < end).length).toBeGreaterThanOrEqual(2);
  await expect(control(page,'clock')).toHaveText('Päivä 1 07:00');
  await screenshot(page,info.outputPath('kello-workerin-jonon-jalkeen.png'));
});

test('Vuorokausi jatkuu näkyvässä pelissä ja säilyy offline-latauksessa', async ({page,context},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await page.emulateMedia({reducedMotion:'reduce'});
  await ready(page);
  await room(page,'kitchen');
  await installDayClockTestTime(page);
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    game.dayElapsed = 3 * 180_000 - 2000;
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  const clock = control(page,'clock');
  const light = page.locator('.daylight');
  await expect(clock).toHaveText('Päivä 1 23:00');
  await expect(light).toHaveCSS('background-color','rgb(239, 180, 199)');
  await page.clock.runFor(2500);
  await expect(clock).toHaveText('Päivä 1 00:00');
  await expect(light).toHaveCSS('background-color','rgb(131, 128, 204)');
  for (const locator of [clock,control(page,'phone'),control(page,'route:right'),page.locator('#board')]) {
    await expect(locator).toBeInViewport();
  }
  await screenshot(page,info.outputPath('yo-ja-ohjaimet.png'));
  await pointTap(page,await boardPoint(page,56,47),touch);
  await tap(page,'fridge');
  await gesture(page,'milk','blender',touch);
  await gesture(page,'berry','blender',touch);
  await gesture(page,'glass','blender',touch);
  await click(page,'cook:blender');
  await expect(page.getByRole('region',{name:'Mansikkasmoothie · ohje'})).toBeVisible();
  await page.screenshot({path:info.outputPath('yo-keittiossa.png'),scale:'css',fullPage:true});
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  const hidden = await save(page);
  await page.clock.fastForward(24 * 60 * 60_000);
  expect(await save(page)).toEqual(hidden);
  await context.setOffline(true);
  await page.reload();
  await expect(clock).toHaveText('Päivä 1 00:00');
  await expect.poll(() => page.workers().some(worker => worker.url().includes('day-clock'))).toBe(true);
  expect(await savedItem(page,'glass')).toMatchObject({parent:'blender',fill:'smoothie'});
  expect((await save(page)).dayElapsed).toBe(hidden.dayElapsed);
  await room(page,'stage');
  await page.locator('#board').getByRole('button',{name:'Aloita keikka'}).click();
  await expect(page.locator('#board')).toHaveClass(/concert/);
  await expect(clock.locator('span')).toHaveText('Päivä 1 00:00');
  await call(page,'mochi');
  await expect(item(page,'mochi')).toBeVisible();
  const resumed = await save(page);
  expect(resumed.dayElapsed).toBeGreaterThan(hidden.dayElapsed);
  expect(resumed.dayElapsed).toBeLessThan(hidden.dayElapsed + 30_000);
  await screenshot(page,info.outputPath('yo-keikkasalissa.png'));
});

test('Vuorokausi herättää Ellan ja sulkee avoimet univalinnat', async ({page},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  await page.emulateMedia({reducedMotion:'reduce'});
  await room(page,'home');
  await item(page,'bed').press('Enter');
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
  await installDayClockTestTime(page);
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    game.dayElapsed = 4 * 180_000 - 5000;
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  await nearby(page,'bed').click();
  await expect(control(page,'morning')).toBeVisible();
  await page.clock.runFor(5250);
  await expect(control(page,'clock')).toHaveText('Päivä 2 06:00');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(item(page,'ella')).not.toHaveClass(/sleeping/);
  await expect(message(page)).toHaveText('Hyvää huomenta, Ella!');
  expect((await save(page)).day).toBe(2);
  await screenshot(page,info.outputPath('aamu-kotona.png'));
});

test('Tuotantoversio ja äänet toimivat ilman verkkoa', async ({page,context},info) => {
  await applyAndroidOrientation(page,info.project.name === 'android-emulaatio');
  const gameUrl = page.url();
  const external: string[] = [];
  page.on('request',request => {
    if (!request.url().startsWith(gameUrl)) external.push(request.url());
  });
  await ready(page);
  const assets = await page.evaluate(async () => {
    const manifestUrl = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')!.href;
    const manifest = await (await fetch(manifestUrl)).json();
    const registration = await navigator.serviceWorker.ready;
    const icons = await Promise.all(manifest.icons.map(async (icon: {src:string}) => {
      const url = new URL(icon.src,manifestUrl).href;
      const response = await fetch(url);
      return {url, type: response.headers.get('content-type'), ok: response.ok};
    }));
    return {
      manifestUrl,
      start: new URL(manifest.start_url,manifestUrl).href,
      scope: new URL(manifest.scope,manifestUrl).href,
      workerScope: registration.scope,
      icons,
    };
  });
  expect(assets.manifestUrl).toBe(gameUrl + 'game.webmanifest');
  expect(assets.start).toBe(gameUrl);
  expect(assets.scope).toBe(gameUrl);
  expect(assets.workerScope).toBe(gameUrl);
  expect(assets.icons).toHaveLength(2);
  for (const icon of assets.icons) {
    expect(icon.url.startsWith(gameUrl + 'assets/')).toBe(true);
    expect(icon.ok).toBe(true);
    expect(icon.type).toMatch(/^image\//);
  }
  await click(page,'settings');
  await expect(page.getByRole('status')).toContainText('Valmis offline-leikkiin');
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading',{name:'Kissakahvila',exact:true})).toBeVisible();
  await holdArrow(page,'ArrowRight',info.project.name === 'android-emulaatio',
    () => expect(page.getByRole('heading',{name:'Keittiö',exact:true})).toBeVisible());
  await room(page,'home');
  await walkTo(page,34);
  await nearby(page,'bed').click();
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
  await room(page,'cafe');
  await useMark(page,'catfood','mango',info.project.name === 'android-emulaatio');
  await expect(message(page)).toContainText('maiskuttelee');
  for (const [id, source, target, exits] of [
    ['cafe','yarn','mango',['right']], ['kitchen','dough','oven',['left','right']],
    ['stage','disco','platform',['left','right']], ['home','mochi','petbed2',['left']],
  ] as const) {
    await room(page,id);
    await expect(page.locator('.room-art')).toBeVisible();
    expect(await page.locator('[data-floor-exit]').evaluateAll(elements =>
      elements.map(element => element.getAttribute('data-floor-exit')))).toEqual(exits);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await item(page,source).press('Enter');
    await expect(marker(page,target)).toBeVisible();
    await screenshot(page,info.outputPath(id+'-kohdevihje.png'));
    await marker(page,target).click();
  }
  await room(page,'stage');
  await call(page,'nova');
  await pair(page,'nova','platform');
  await fixture(page,'platform').click();
  await expect(page.locator('#board')).toHaveClass(/concert/);
  const audio = await page.evaluate(() => ({ secure: isSecureContext, worker: Boolean(navigator.serviceWorker.controller), webAudio: Boolean(window.AudioContext) }));
  expect(audio).toEqual({ secure:true, worker:true, webAudio:true });
  await expect.poll(() => page.locator('audio').evaluate((node: HTMLAudioElement) => node.currentTime)).toBeGreaterThan(.1);
  expect(external).toEqual([]);
});

test('Story 25 · tyhjä kohta liikuttaa ja reunaan siirtyminen vaihtaa huoneen', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await applyAndroidOrientation(page,touch);
  await expect(page.locator('#walk-controls')).toHaveCount(0);
  const cafe = page.getByRole('heading',{name:'Kissakahvila',exact:true});
  await expect(cafe).toBeVisible();
  const start = await playerX(page);
  await holdBoardPoint(page,await boardPoint(page,45,91),touch,
    () => expect.poll(() => playerX(page)).toBeGreaterThan(start+3));
  await expect.poll(() => playerX(page)).toBeGreaterThan(start+3);
  await expectPlayerLevel(page,'front');

  await expect(page.locator('#selection')).toBeHidden();
  await tap(page,'yarn');
  await expect(item(page,'yarn')).toHaveAttribute('aria-pressed','true');
  const heldEllaX = await playerX(page);
  await gesture(page,'yarn',await boardPoint(page,78,88),touch);
  await expect(item(page,'yarn')).toHaveAttribute('aria-pressed','false');
  expect(await playerX(page)).toBe(heldEllaX);
  expect(await item(page,'yarn').evaluate(el => Number.parseFloat(el.style.getPropertyValue('--x')))).toBeGreaterThan(70);
  await holdBoardPoint(page,await boardPoint(page,90,80),touch,
    () => expect.poll(() => playerX(page)).toBeGreaterThan(65));
  await expect.poll(() => playerX(page)).toBeGreaterThan(65);
  const ellaX = await playerX(page);
  await holdBoardPoint(page,await boardPoint(page,ellaX,12),touch,
    () => expectPlayerLevel(page,'back'));
  await expectPlayerLevel(page,'back');
  await page.keyboard.press('ArrowDown');
  await expectPlayerLevel(page,'front');
  await page.keyboard.press('ArrowUp');
  await expectPlayerLevel(page,'back');

  const route = control(page,'route:right');
  const routeBox = (await route.boundingBox())!;
  await holdBoardPoint(page,[routeBox.x+routeBox.width/2,routeBox.y+routeBox.height/2],touch,
    () => expect(page.getByRole('heading',{name:'Keittiö',exact:true})).toBeVisible());
  await expect(page.getByRole('heading',{name:'Keittiö',exact:true})).toBeVisible();
  const returnRoute = control(page,'route:left');
  const returnBox = (await returnRoute.boundingBox())!;
  await holdBoardPoint(page,[returnBox.x+returnBox.width/2,returnBox.y+returnBox.height/2],touch,
    () => expect(cafe).toBeVisible());
  await expect(cafe).toBeVisible();
  await holdBoardPoint(page,await boardPoint(page,3,80),touch,
    () => expect.poll(() => playerX(page)).toBeLessThanOrEqual(8));
  await expect(cafe).toBeVisible();
  expect(await playerX(page)).toBe(7);
});

test('Ella liikkuu nuolinäppäimillä, käyttää tasoa ja pysähtyy keskeytykseen', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  const heading = (name: string) => page.getByRole('heading',{name,exact:true});
  await expect(item(page,'ella')).toHaveAttribute('aria-pressed','false');
  await item(page,'ella').press('Enter');
  await expect(item(page,'ella')).toHaveAttribute('aria-pressed','true');
  await cancelSelection(page);
  await tap(page,'yarn');
  await expect(item(page,'ella')).toHaveAttribute('aria-pressed','false');
  await cancelSelection(page);
  for (const [direction, names] of [
    ['ArrowRight',['Keittiö','Keikkasali','Ellan koti']],
    ['ArrowLeft',['Keikkasali','Keittiö','Kissakahvila']],
  ] as const) {
    for (const name of names) {
      await holdArrow(page,direction,touch,() => expect(heading(name)).toBeVisible());
      await expect(item(page,'ella')).toBeVisible();
    }
  }
  await room(page,'home');
  await tap(page,'bed');
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
  await nearby(page,'bed').click();
  await click(page,'wake');
  await expect(nearby(page,'bath')).toHaveCount(0);
  await walkTo(page,52,touch);
  const before = await playerX(page);
  await stepDepth(page,'ArrowUp',touch);
  await expectPlayerLevel(page,'back');
  expect(await playerX(page)).toBe(before);
  await stepDepth(page,'ArrowUp',touch);
  await expectPlayerLevel(page,'back');
  await walkTo(page,83,touch);
  if (touch) await nearby(page,'bath').tap();
  else {
    await nearby(page,'bath').focus();
    await page.keyboard.press('Enter');
  }
  await expect(message(page)).toContainText('peseytyi');
  await screenshot(page,info.outputPath('ella-pesunurkkauksessa.png'));
  await holdArrow(page,'ArrowLeft',touch,() => expect.poll(() => playerX(page)).toBeLessThan(74),true);
  const stopped = await playerX(page);
  await expect(nearby(page,'bath')).toHaveCount(0);
  await page.waitForTimeout(140);
  expect(await playerX(page)).toBe(stopped);
  await page.reload();
  await expectPlayerLevel(page,'back');
  await expect.poll(() => playerX(page)).toBe(stopped);
  await stepDepth(page,'ArrowDown',touch);
  await expectPlayerLevel(page,'front');
});

test('Ylätason esteet ja lavan rajat näkyvät ohjauksessa',async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  for (const [id, blocked, allowed] of [
    ['cafe',51,70],
    ['stage',23,39],
    ['home',25,52],
  ] as const) {
    await room(page,id);
    await walkTo(page,blocked,touch);
    const before = await playerX(page);
    await stepDepth(page,'ArrowUp',touch);
    expect(await playerX(page)).toBe(before);
    await expectPlayerLevel(page,'front');
    await walkTo(page,allowed,touch);
    const at = await playerX(page);
    await stepDepth(page,'ArrowUp',touch);
    await expectPlayerLevel(page,'back');
    expect(await playerX(page)).toBe(at);
    await screenshot(page,info.outputPath(id+'-ylataso.png'));
    await stepDepth(page,'ArrowDown',touch);
    await expectPlayerLevel(page,'front');
    expect(await playerX(page)).toBe(at);
  }
});

test('Enter ja välilyönti käyttävät lähitoimintoa ilman kohdemerkin kohdistamista', async ({page},info) => {
  const board = page.locator('#board');
  for (const [id, target, name, x, upper, key] of [
    ['kitchen','fridge','Jääkaappi',13,true,'Enter'],
    ['stage','rack','Vaaterekki',87,false,'Space'],
    ['home','cabinet','Vaatekaappi',53,true,'Enter'],
  ] as const) {
    await room(page,id);
    await expect(nearby(page,target)).toHaveCount(0);
    await walkTo(page,x);
    if (upper) {
      await expect(nearby(page,target)).toHaveCount(0);
      await stepDepth(page,'ArrowUp');
    } else {
      await page.keyboard.press('ArrowLeft');
    }
    await expect(board).toBeFocused();
    await expect(nearby(page,target)).toBeVisible();
    await expect(item(page,target)).toHaveClass(/placement-ready/);
    await screenshot(page,info.outputPath(target+'-toimintomerkki.png'));
    await page.keyboard.press(key);
    if (id === 'kitchen') {
      await expect(page.getByRole('region',{name:'Jääkaapin sisältö'})).toBeVisible();
      await control(page,'kitchen-close').focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('region',{name:'Jääkaapin sisältö'})).toHaveCount(0);
    } else {
      await expect(page.getByRole('dialog',{name})).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).not.toBeVisible();
    }
  }
  await stepDepth(page,'ArrowDown');
  await walkTo(page,34);
  await page.keyboard.press('ArrowLeft');
  await expect(board).toBeFocused();
  await expect(nearby(page,'bed')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
});

test('Androidin vaakasuunta mahtuu ruudulle',async ({page},info) => {
  test.skip(info.project.name !== 'android-emulaatio','Vaakasuunta testataan Android-profiilissa.');
  await page.setViewportSize({width: 851,height:393});
  for (const [id, source, target] of [
    ['cafe','mango','petbed'], ['kitchen','dough','oven'],
    ['stage','disco','platform'], ['home','mochi','petbed2'],
  ]) {
    await room(page,id);
    if (id === 'kitchen') await item(page,'fridge').tap();
    const board = await page.locator('#board').boundingBox();
    expect(board!.height).toBeGreaterThan(230);
    expect(board!.y + board!.height).toBeLessThan(393);
    for (const exit of await page.locator('[data-floor-exit]').all()) {
      const bounds = (await exit.boundingBox())!;
      expect(bounds.y + bounds.height / 2).toBeGreaterThan(board!.y + board!.height * .85);
      expect(bounds.y + bounds.height).toBeLessThan(board!.y + board!.height);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(851);
    await gesture(page,source,target,info.project.name === 'android-emulaatio');
    const feedback = await message(page).boundingBox();
    const title = (await page.locator('#room-title').boundingBox())!;
    expect(feedback!.y + feedback!.height).toBeLessThan(board!.y);
    expect(Math.abs(title.y+title.height/2-feedback!.y-feedback!.height/2)).toBeLessThan(4);
    await expect(page.locator('#walk-controls')).toHaveCount(0);
    await screenshot(page,info.outputPath(id+'-vaaka.png'));
  }
});

test('Uusi palvelutyöntekijä päivittää käyttöliittymän ja offline-sisällön yhdessä',async ({browser},info) => {
  test.skip(info.project.name !== 'työpöytä','Päivityksen elinkaari on sama Android-profiilissa.');
  const html = await readFile('dist/index.html','utf8');
  const worker = await readFile('dist/sw.js','utf8');
  const dist = resolve('dist');
  const basePath = '/ellas-kpop-kitty-world/';
  let version = 1;
  const server = createServer(async (req,res) => {
    try {
      const url = new URL(req.url ?? '/','http://localhost');
      if (!url.pathname.startsWith(basePath)) { res.statusCode = 404; res.end(); return; }
      const path = decodeURIComponent(url.pathname.slice(basePath.length)) || 'index.html';
      const file = resolve(dist,path);
      if (!file.startsWith(dist + sep)) { res.statusCode = 404; res.end(); return; }
      const data = path === 'index.html' ? html.replace('<main id="app">','<main id="app" data-version="'+version+'">')
        : path === 'sw.js' ? worker.replace(/(const NAME = PREFIX \+ "[^"]+)"/,'$1-v'+version+'"')
        : await readFile(file);
      const types: Record<string,string> = {html:'text/html',js:'application/javascript',css:'text/css',svg:'image/svg+xml',webmanifest:'application/manifest+json',json:'application/json',png:'image/png'};
      res.setHeader('Content-Type',types[path.split('.').at(-1)!] ?? 'application/octet-stream');
      res.setHeader('Cache-Control','no-store');
      res.end(data);
    } catch { res.statusCode = 404; res.end(); }
  });
  await new Promise<void>(resolve => server.listen(0,'127.0.0.1',resolve));
  const gameUrl = 'http://127.0.0.1:'+(server.address() as AddressInfo).port+basePath;
  const context = await browser.newContext();
  try {
    const tab = await context.newPage();
    await tab.goto(gameUrl);
    await ready(tab);
    await expect(tab.locator('#app')).toHaveAttribute('data-version','1');
    for (const heading of ['Keittiö','Keikkasali','Ellan koti']) {
      await control(tab,'route:right').press('Enter');
      await expect(tab.getByRole('heading',{name:heading,exact:true})).toBeVisible();
    }
    expect((await save(tab)).room).toBe('home');
    version = 2;
    await tab.reload();
    await expect(tab.locator('#app')).toHaveAttribute('data-version','2');
    await expect.poll(() => tab.evaluate(async () => (await caches.keys()).length)).toBe(1);
    await context.setOffline(true);
    await tab.reload();
    await expect(tab.locator('#app')).toHaveAttribute('data-version','2');
    await expect(tab.getByRole('heading',{name:'Ellan koti',exact:true})).toBeVisible();
    expect((await save(tab)).room).toBe('home');
  } finally {
    await context.close();
    await new Promise<void>(resolve => server.close(() => resolve()));
  }
});
