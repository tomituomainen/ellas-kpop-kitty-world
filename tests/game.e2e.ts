import { expect,test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';

const item = (page: Page,id: string) => page.locator('[data-item="'+id+'"]');
const marker = (page: Page,id: string) => page.locator('[data-placement="'+id+'"]');
const control = (page: Page,action: string) => page.locator('[data-action="'+action+'"]');
const message = (page: Page) => page.locator('#feedback');
const tap = async (page: Page,id: string) => void await item(page,id).click();
const click = async (page: Page,action: string) => void await control(page,action).click();
const pair = async (page: Page,source: string,target: string) => { await tap(page,source); await tap(page,target); };
const save = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('ellankittyworld-v1')!));
const room = (page: Page,name: string) => click(page,'room:'+name);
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

async function gesture(page: Page,source: string,target: string,touch: boolean,cancel = false, beforeTarget?: () => Promise<void>, viaMarker = false) {
  const start = await item(page,source).boundingBox();
  const end = await (viaMarker ? marker(page,target) : item(page,target)).boundingBox();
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

test.beforeEach(async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror',error => errors.push(error.message));
  page.on('console',message => { if (message.type() === 'error') errors.push(message.text()); });
  checks.set(page,errors);
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Kissakahvila',exact:true})).toBeVisible();
});
const checks = new WeakMap<Page,string[]>();
test.afterEach(async ({page}) => expect(checks.get(page)).toEqual([]));

test('Sopivat kohteet näkyvät ennen osumista ja osittain peittynyt tuoli toimii merkistä', async ({page},info) => {
  const touch = info.project.name === 'android-emulaatio';
  await gesture(page,'catfood','luna',touch,true,async () => {
    await expect(marker(page,'luna')).toBeVisible();
    await expect(marker(page,'mango')).toBeVisible();
    await expect(marker(page,'ella')).toHaveCount(0);
  });
  await expect(page.locator('.placement-marker')).toHaveCount(0);
  await click(page,'cafe');
  await page.evaluate(() => {
    const key = 'ellankittyworld-v1';
    const game = JSON.parse(localStorage.getItem(key)!);
    const chair = game.entities.find((entity: {id:string}) => entity.id === 'chair');
    const guest = game.entities.find((entity: {id:string}) => entity.id === 'aava');
    Object.assign(guest,{x:chair.x,y:chair.y});
    localStorage.setItem(key,JSON.stringify(game));
  });
  await page.reload();
  await tap(page,'ella');
  await expect(marker(page,'chair')).toBeVisible();
  await expect(marker(page,'chair2')).toBeVisible();
  await expect(marker(page,'petbed')).toHaveCount(0);
  await expect(message(page)).toContainText('Napauta korostettua kohdetta');
  expect(await item(page,'chair').evaluate(element => {
    const rect = element.getBoundingClientRect();
    return document.elementsFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)
      .map(node => node.closest('[data-item]')).find(Boolean)?.getAttribute('data-item');
  })).toBe('aava');
  if (touch) await marker(page,'chair').tap();
  else await marker(page,'chair').click();
  await expect(page.locator('.placement-marker')).toHaveCount(0);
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
  await gesture(page,'catfood','luna',touch,true);
  await expect(message(page)).toContainText('peruttu');
  await expect(item(page,'catfood')).toHaveAccessibleName('Kissanruoka');
  await gesture(page,'catfood','ella',touch);
  await expect(message(page)).toContainText('talteen');
  await gesture(page,'catfood','luna',touch);
  await expect(message(page)).toContainText('maiskuttelee');
  await expect(item(page,'catfood')).toHaveAccessibleName('Likainen Ruokakuppi');
  await tap(page,'mango');
  await expect(message(page)).toContainText('kehrää');
  await click(page,'deselect');
  await pair(page,'cup','counter');
  await expect(item(page,'cup')).toHaveCount(0);
  await tap(page,'counter');
  await control(page,'take:0:counter').click();
  await tap(page,'ella');
  await expect(message(page)).toContainText('otti tavaran');
  await send(page,'ella','home');
  await page.reload();
  await expect(page.getByRole('heading',{name:'Ellan koti',exact:true})).toBeVisible();
  expect((await save(page)).entities.find((thing: {id:string})=>thing.id==='cup')).toMatchObject({room:'home',parent:'ella'});
});

test('Vieras, reseptit, tarjoilu ja tiskaus', async ({page},info) => {
  await click(page,'cafe');
  await pair(page,'aava','chair');
  await pair(page,'coffee','aava');
  await expect(message(page)).toContainText('Nam, kiitos');
  await page.screenshot({path:info.outputPath('kahvilapalvelu.png')});
  await send(page,'coffee','kitchen');
  await pair(page,'coffee','sink');
  await expect(item(page,'coffee')).toHaveAccessibleName('Muki');
  await pair(page,'milk','oven');
  await tap(page,'oven');
  await expect(message(page)).toContainText('Ainekset ovat tallessa');
  await expect(item(page,'milk')).toBeVisible();
  await click(page,'restock');
  const milk = page.getByRole('button',{name:'Maito',exact:true});
  await milk.last().click();
  await tap(page,'blender');
  await pair(page,'berry','blender');
  await tap(page,'blender');
  await expect(page.getByRole('button',{name:'Mansikkasmoothie',exact:true})).toBeVisible();
  await tap(page,'milk');
  await click(page,'move');
  await click(page,'transfer:cafe');
  await room(page,'kitchen');
  await pair(page,'dough','oven');
  await tap(page,'oven');
  await expect(page.getByRole('button',{name:'Tähtikeksit',exact:true})).toBeVisible();
  await click(page,'restock');
  await page.getByRole('button',{name:'Maito',exact:true}).click();
  await tap(page,'brewer');
  await pair(page,'cocoa','brewer');
  await tap(page,'brewer');
  await expect(page.getByRole('button',{name:'Kuuma kaakao',exact:true})).toBeVisible();
  await pair(page,'wrapper','bin');
  await expect(item(page,'wrapper')).toHaveCount(0);
});

test('Keikka ja kuultavan musiikin elinkaari', async ({page},info) => {
  await page.addInitScript(() => {
    const original = OscillatorNode.prototype.start;
    const instrument = { started:0 };
    Object.defineProperty(window,'__testAudio',{value:instrument});
    OscillatorNode.prototype.start = function(when = 0) {
      instrument.started++;
      return original.call(this,when);
    };
  });
  await page.reload();
  const started = () => page.evaluate(() => (window as unknown as {__testAudio:{started:number}}).__testAudio.started);
  await send(page,'ella','stage');
  await click(page,'artist');
  await pair(page,'nova','platform');
  await pair(page,'ella','platform');
  await pair(page,'disco','platform');
  await click(page,'concert');
  await expect(page.locator('#board')).toHaveClass(/concert/);
  const initial = await started();
  await expect.poll(started).toBeGreaterThan(initial);
  await click(page,'lights');
  await click(page,'effect');
  await expect(page.locator('#board')).toHaveClass(/blue/);
  await expect(page.locator('#effects')).toHaveClass(/sparkling/);
  await pair(page,'water','sumi');
  await expect(message(page)).toContainText('Nam, kiitos');
  await page.screenshot({path:info.outputPath('konsertti.png')});
  await click(page,'mute');
  const muted = await started();
  await page.waitForTimeout(550);
  expect(await started()).toBe(muted);
  await click(page,'mute');
  await expect.poll(started).toBeGreaterThan(muted);
  await click(page,'concert');
  await expect(page.locator('#effects')).not.toHaveClass(/sparkling/);
  const stopped = await started();
  await page.waitForTimeout(550);
  expect(await started()).toBe(stopped);
});

test('Iltatoimet, päivän vaihto, juhla ja turvallinen nollaus', async ({page},info) => {
  await room(page,'kitchen');
  await send(page,'mop','cafe');
  await pair(page,'mop','spill');
  await expect(item(page,'spill')).toHaveCount(0);
  await send(page,'ella','home');
  await click(page,'clock');
  await click(page,'phase:5');
  await expect(page.locator('#board')).toHaveClass(/night/);
  await pair(page,'pajamas','ella');
  await pair(page,'brush','ella');
  await expect(message(page)).toContainText('hampaat');
  await pair(page,'ella','bath');
  await expect(message(page)).toContainText('peseytyi');
  await pair(page,'ella','bed');
  await expect(item(page,'ella')).toHaveClass(/sleeping/);
  await page.getByRole('button',{name:'Aloita aamu',exact:true}).click();
  await page.getByRole('button',{name:'Aloita aamu',exact:true}).click();
  await expect(control(page,'clock')).toContainText('Päivä 2');
  await expect(item(page,'crumbs')).toBeVisible();
  await tap(page,'secret');
  await expect(page.getByRole('dialog')).toContainText('Tähtikissa');
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await tap(page,'gift');
  await expect(page.getByRole('dialog')).toContainText('Hyvää 9-vuotissyntymäpäivää, Ella!');
  await expect(page.locator('.candle')).toHaveCount(9);
  await page.screenshot({path:info.outputPath('syntymapaiva.png')});
  await click(page,'party');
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

test('Tuotantoversio ja äänet toimivat ilman verkkoa', async ({page,context},info) => {
  const external: string[] = [];
  page.on('request',request => {
    if (!request.url().startsWith('http://localhost:4173')) external.push(request.url());
  });
  await ready(page);
  await click(page,'settings');
  await expect(page.getByRole('status')).toContainText('Valmis offline-leikkiin');
  await page.getByRole('button',{name:'Sulje',exact:true}).click();
  await page.addInitScript(() => {
    const original = OscillatorNode.prototype.start;
    Object.defineProperty(window,'__testOfflineAudio',{value:{started:0}});
    OscillatorNode.prototype.start = function(when = 0) {
      (window as unknown as {__testOfflineAudio:{started:number}}).__testOfflineAudio.started++;
      return original.call(this,when);
    };
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading',{name:'Kissakahvila',exact:true})).toBeVisible();
  await pair(page,'catfood','luna');
  await expect(message(page)).toContainText('maiskuttelee');
  for (const [id, source, target] of [
    ['cafe','yarn','luna'], ['kitchen','dough','oven'],
    ['stage','disco','platform'], ['home','mochi','petbed2'],
  ]) {
    await room(page,id);
    await expect(page.locator('.room-art')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await tap(page,source);
    await expect(marker(page,target)).toBeVisible();
    await page.screenshot({path:info.outputPath(id+'-kohdevihje.png')});
    await marker(page,target).click();
  }
  await room(page,'stage');
  await click(page,'artist');
  await pair(page,'nova','platform');
  await click(page,'concert');
  await expect(page.locator('#board')).toHaveClass(/concert/);
  const audio = await page.evaluate(() => ({ secure: isSecureContext, worker: Boolean(navigator.serviceWorker.controller), webAudio: Boolean(window.AudioContext) }));
  expect(audio).toEqual({ secure:true, worker:true, webAudio:true });
  await expect.poll(() => page.evaluate(() => (window as unknown as {__testOfflineAudio:{started:number}}).__testOfflineAudio.started)).toBeGreaterThan(8);
  expect(external).toEqual([]);
});

test('Androidin vaakasuunta mahtuu ruudulle',async ({page},info) => {
  test.skip(info.project.name !== 'android-emulaatio','Vaakasuunta testataan Android-profiilissa.');
  await page.setViewportSize({width: 851,height:393});
  for (const [id, source, target] of [
    ['cafe','luna','petbed'], ['kitchen','dough','oven'],
    ['stage','disco','platform'], ['home','mochi','petbed2'],
  ]) {
    await room(page,id);
    const board = await page.locator('#board').boundingBox();
    expect(board!.y + board!.height).toBeLessThan(393);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(851);
    await item(page,source).tap();
    await expect(marker(page,target)).toBeVisible();
    const feedback = await message(page).boundingBox();
    expect(feedback!.y + feedback!.height).toBeLessThan(393);
    await page.screenshot({path:info.outputPath(id+'-vaaka.png')});
  }
});

test('Uusi palvelutyöntekijä odottaa ja versiot vaihtuvat yhdessä',async ({browser},info) => {
  test.skip(info.project.name !== 'työpöytä','Päivityksen elinkaari on sama Android-profiilissa.');
  const html = await readFile('dist/index.html','utf8');
  const worker = await readFile('dist/sw.js','utf8');
  let version = 1;
  const server = createServer(async (req,res) => {
    try {
      const url = new URL(req.url ?? '/','http://localhost');
      const path = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
      const data = path === 'index.html' ? html.replace('<main id="app">','<main id="app" data-version="'+version+'">')
        : path === 'sw.js' ? worker.replace(/(const NAME = PREFIX \+ "[^"]+)"/,'$1-v'+version+'"')
        : await readFile('dist/'+path);
      const types: Record<string,string> = {html:'text/html',js:'application/javascript',css:'text/css',svg:'image/svg+xml',webmanifest:'application/manifest+json',json:'application/json',png:'image/png'};
      res.setHeader('Content-Type',types[path.split('.').at(-1)!] ?? 'application/octet-stream');
      res.setHeader('Cache-Control','no-store');
      res.end(data);
    } catch { res.statusCode = 404; res.end(); }
  });
  await new Promise<void>(resolve => server.listen(0,'127.0.0.1',resolve));
  const origin = 'http://127.0.0.1:'+(server.address() as AddressInfo).port;
  const context = await browser.newContext();
  try {
    let tab = await context.newPage();
    await tab.goto(origin);
    await ready(tab);
    await expect(tab.locator('#app')).toHaveAttribute('data-version','1');
    version = 2;
    await tab.evaluate(async () => { await (await navigator.serviceWorker.ready).update(); });
    await expect.poll(() => tab.evaluate(async () => Boolean((await navigator.serviceWorker.ready).waiting))).toBe(true);
    await tab.reload();
    await expect(tab.locator('#app')).toHaveAttribute('data-version','1');
    await tab.close();
    tab = await context.newPage();
    await tab.goto(origin);
    await expect.poll(() => tab.evaluate(async () => (await caches.keys()).length)).toBe(1);
    await context.setOffline(true);
    await tab.reload();
    await expect(tab.locator('#app')).toHaveAttribute('data-version','2');
    await expect(tab.getByRole('heading',{name:'Kissakahvila',exact:true})).toBeVisible();
  } finally {
    await context.close();
    await new Promise<void>(resolve => server.close(() => resolve()));
  }
});
