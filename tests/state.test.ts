import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { art, birthdayCake, character, roomArt } from '../src/art.js';
import { catalog, definition, floorWalk, kitchenDisplay, kitchenFridgeStock, recipes, rooms, spawns, walkRooms } from '../src/content.js';
import { operateDishwasher } from '../src/state.js';
import { advanceCafeTime, advanceDayTime, assessDrop, BACKUP, SAVE, PHASE_DURATION, changeWalkLevel, children, cook, costumeOnElla, dayPhase, decode, drop, enterRoom, find, followRoute, invite, nearbyAction, newGame, nextDay, playAtHome, readSave, restock, returnCostume, roamVisitors, sayGoodbye, storageItems, takeStored, tap, toggleConcert, toggleConfetti, toggleStageLights, transfer, useNearbyAction, useRoomAction, toggleCafe, visitors, wakeElla, walk, walkLevel, walkTo, wearFromHomeCabinet, writeSave } from '../src/state.js';
import type { Game } from '../src/state.js';
import { chooseTicMove, emptyTicBoard, ticWin, validTicBoard } from '../src/tic.js';
import type { TicCell } from '../src/tic.js';
import { testRoomRules } from './room-rules.js';

testRoomRules();

const at = (game: Game, id: string) => {
  const item = find(game,id);
  assert.ok(item, id);
  return item;
};
const drag = (game: Game, id: string, target: string) => drop(game,id,50,50,target);

test('Lahja löytyy oikealta etualalta ja hiiren uusi paikka säilyy', () => {
  const game = newGame();
  enterRoom(game,'home');
  Object.assign(at(game,'gift'),{x:63,y:85,size:13});
  const restored = decode(JSON.stringify(game))!;
  assert.equal(at(restored,'gift').x,89);
  assert.equal(useNearbyAction(restored,'gift').changed,false);
  walk(restored,37);
  assert.equal(nearbyAction(restored)?.target,'gift');
  assert.equal(useNearbyAction(restored,'gift').changed,true);
  assert.equal(restored.birthday,1);
  const cat = at(restored,'luna');
  assert.ok(drag(restored,'mouse','ella').changed);
  assert.equal(drag(restored,'mouse','luna').effect,'mouse-orbit');
  const parked = at(decode(JSON.stringify(restored))!,'mouse');
  assert.equal(parked.parent,undefined);
  assert.ok(Math.hypot(parked.x-cat.x,parked.y-cat.y) < 12);
});

test('Kodin vapaa leikki säilyttää unipäivän ja kirjan sivun sekä lopettaa tempun liikuttaessa', () => {
  const game = newGame();
  enterRoom(game,'home');
  assert.ok(invite(game,'nova').changed);
  assert.ok(drag(game,'nova','bed').changed);
  const start = {...at(game,'ella')};
  assert.equal(playAtHome(game,'bed').text,'Sänky on varattu.');
  assert.deepEqual(at(game,'ella'),start);
  transfer(game,'nova','stage');
  enterRoom(game,'home');
  assert.ok(playAtHome(game,'bed').changed);
  assert.equal(at(decode(JSON.stringify(game))!,'ella').parent,'bed');
  assert.equal(nearbyAction(game)?.label,'Univalinnat');
  advanceDayTime(game,PHASE_DURATION + 2000);
  assert.ok(wakeElla(game).changed);
  assert.equal(game.day,1);
  assert.equal(game.dayElapsed,PHASE_DURATION + 2000);
  assert.ok(playAtHome(game,'bed').changed);
  assert.ok(nextDay(game).changed);
  assert.equal(game.day,2);
  assert.ok(playAtHome(game,'home-book').changed);
  assert.ok(useNearbyAction(game,'home-book').changed);
  const restored = decode(JSON.stringify(game))!;
  assert.equal(restored.bookPage,1);
  assert.equal(at(restored,'ella').pose,undefined);
  assert.ok(playAtHome(game,'home-mat').changed);
  assert.equal(at(game,'ella').pose,'handstand');
  walk(game,2);
  assert.equal(at(game,'ella').pose,undefined);
  for (const [id,x] of [['nova',72],['mochi',77]] as const) {
    transfer(game,id,'home');
    Object.assign(at(game,id),{x,y:walkRooms.home.back.y});
  }
  assert.equal(playAtHome(game,'home-rings').text,'Tee vähän tilaa.');
  transfer(game,'nova','stage');
  enterRoom(game,'home');
  assert.ok(playAtHome(game,'home-rings').changed);
  enterRoom(game,'stage');
  assert.equal(at(game,'ella').pose,undefined);
});

test('Ihmisvieraat voivat tehdä kodin ja keittiön drag-and-drop-toimintoja', () => {
  const home = newGame();
  enterRoom(home,'home');
  assert.ok(invite(home,'aava').changed);
  assert.ok(drag(home,'aava','home-mat').changed);
  assert.equal(at(home,'aava').pose,'handstand');
  assert.equal(roamVisitors(home,30_000).some(item => item.id === 'aava'),false);
  assert.ok(drag(home,'aava','home-book').changed);
  assert.equal(at(home,'aava').pose,'read');
  const page = home.bookPage;
  assert.ok(playAtHome(home,'home-book','aava').changed);
  assert.equal(home.bookPage,(page+1)%3);
  assert.ok(drag(home,'aava','home-rings').changed);
  assert.equal(at(home,'aava').pose,'swing');
  assert.ok(drag(home,'aava','bath').changed);
  assert.equal(at(home,'aava').pose,'wash');
  assert.ok(drag(home,'brush','toothpaste').changed);
  assert.ok(drag(home,'brush','aava').changed);
  assert.equal(at(home,'aava').pose,'teeth');
  assert.equal(at(home,'brush').parent,'aava');

  const kitchen = newGame();
  enterRoom(kitchen,'kitchen');
  assert.ok(invite(kitchen,'aava').changed);
  assert.ok(drag(kitchen,'aava','sink').changed);
  assert.equal(at(kitchen,'aava').pose,'wash');
  assert.equal(roamVisitors(kitchen,30_000).some(item => item.id === 'aava'),false);
});

test('Puhelin kutsuu pysyvällä tunnisteella ja reunanuoli vie kannettavan mukana kaikissa huoneissa', () => {
  const game = newGame();
  for (const [index,room] of rooms.entries()) {
    enterRoom(game,room.id);
    if (at(game,'aava').room !== room.id) assert.ok(invite(game,'aava').changed);
    const snapshot = structuredClone(game);
    assert.match(invite(game,'aava').text,/jo täällä/);
    assert.deepEqual(game,snapshot);
    if (!at(game,'yarn').parent) assert.ok(drag(game,'yarn','aava').changed);
    const side = index === 3 ? 'left' : 'right';
    assert.ok(sayGoodbye(game,'aava',side).changed);
    assert.equal(game.room,room.id);
    assert.equal(at(game,'yarn').room,'away');
    assert.equal(at(game,'yarn').parent,'aava');
  }
  assert.equal(game.entities.filter(item => item.def === 'aava').length,1);
  assert.equal(sayGoodbye(game,'ella','left').changed,false);
  assert.ok(invite(game,'mango').changed);
});

test('Ella siirtyy kävelytasolle, kantaa tavaraa ja vapauttaa varatun paikan', () => {
  const game = newGame();
  assert.ok(useRoomAction(game,'chair').changed);
  assert.ok(drag(game,'yarn','ella').changed);
  const seated = structuredClone(game);
  assert.equal(drop(game,'ella',30,20).changed,false);
  assert.deepEqual(game,seated);
  assert.ok(drop(game,'ella',30,72).changed);
  assert.equal(walkLevel(at(game,'ella')),'back');
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'aava','chair').changed);
  assert.ok(followRoute(game,'right','yarn'));
  assert.equal(at(game,'yarn').parent,'ella');
  assert.equal(at(game,'yarn').room,'kitchen');
  assert.ok(useRoomAction(game,'sink').changed);
  assert.equal(at(game,'ella').x,at(game,'sink').x);
});

test('Kahvilan asiakkaat saapuvat vain aukioloaikana vapaille puhtaille tuoleille', () => {
  const game = newGame();
  assert.equal(advanceCafeTime(game,600_000),undefined);
  assert.ok(useRoomAction(game,'chair').changed);
  assert.equal(toggleCafe(game).text,'Kahvila on auki!');
  const [first] = game.cafeService.visits;
  assert.equal(first.chair,'chair2');
  assert.equal(at(game,first.guest).pose,'sit');
  assert.equal(advanceCafeTime(game,59_999),undefined);
  const turn = advanceCafeTime(game,1)!;
  assert.equal(turn.text,'Ei tänään herkkuja. Nähdään Ella!');
  assert.equal(turn.cafeMotions?.length,2);
  assert.equal(at(game,first.guest).room,'away');
  assert.notEqual(game.cafeService.visits[0].guest,first.guest);
  assert.deepEqual(game.cafeService.dirty,[]);
  assert.ok(invite(game,'luna').changed);
  assert.equal(drag(game,first.guest,'chair3').changed,false);
  assert.equal(toggleCafe(game).cafeMotions?.length,2);
  assert.equal(at(game,'luna').room,'away');
  assert.equal(at(game,'mango').room,'cafe');
  assert.equal(at(game,'ella').parent,'chair');
  assert.equal(advanceCafeTime(game,600_000),undefined);
});

test('Kahvilan saapumisvuoro ohittaa varatut ja muruiset paikat', () => {
  const game = newGame();
  assert.ok(useRoomAction(game,'chair').changed);
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'aava','chair2').changed);
  toggleCafe(game);
  const [visit] = game.cafeService.visits;
  assert.equal(visit.chair,'chair3');
  assert.equal(drag(game,'cake',visit.guest).text,'Hyvää palvelua!');
  advanceCafeTime(game,60_000);
  assert.equal(game.cafeService.visits.length,0);
  assert.deepEqual(game.cafeService.dirty,['chair3']);
  assert.equal(advanceCafeTime(game,60_000)?.text,'Pöytä kaipaa siivousta');
  assert.equal(drag(game,'cafe-cloth','cafe-place-back').text,'Pöytä on puhdas!');
  assert.equal(game.cafeService.visits.length,0);
  advanceCafeTime(game,60_000);
  assert.equal(game.cafeService.visits[0].chair,'chair3');
});

test('Pöytään tarjoilu kuluttaa annoksen, jättää murut ja jatkaa vierailua minuutin', () => {
  const game = newGame();
  toggleCafe(game);
  const [first] = game.cafeService.visits;
  assert.equal(drag(game,'cup','cafe-place-left').changed,false);
  assert.equal(drag(game,'cake','cafe-place-right').changed,false);
  advanceCafeTime(game,30_000);
  assert.ok(drag(game,'pot','cup').changed);
  assert.equal(drag(game,'cup','cafe-place-left').text,'Hyvää palvelua!');
  assert.equal(at(game,'cup').dirty,true);
  assert.equal(first.remaining,60_000);
  assert.equal(first.served,true);
  assert.deepEqual(game.cafeService.dirty,['chair']);
  advanceCafeTime(game,30_000);
  assert.equal(game.cafeService.visits.length,2);
  const [,second] = game.cafeService.visits;
  advanceCafeTime(game,10_000);
  assert.equal(drag(game,'muffin',first.guest).changed,true);
  assert.equal(first.remaining,60_000);
  advanceCafeTime(game,49_999);
  assert.equal(at(game,first.guest).room,'cafe');
  assert.equal(at(game,second.guest).room,'cafe');
  const secondDeparture = advanceCafeTime(game,1);
  assert.equal(secondDeparture?.text,'Ei tänään herkkuja. Nähdään Ella!');
  assert.equal(at(game,second.guest).room,'away');
  assert.equal(advanceCafeTime(game,10_000)?.text,'Maistuvat herkut. Kiitos Ella, nähdään!');
  assert.equal(drag(game,'cake','cafe-place-left').text,'Pöytä kaipaa siivousta');
  assert.equal(drag(game,'cafe-cloth','cafe-place-left').text,'Pöytä on puhdas!');
  assert.equal(at(game,'cafe-cloth').parent,'counter');
  assert.deepEqual(game.cafeService.dirty,[]);
  assert.equal(game.cafeService.visits.length,1);
});

test('Asiakkaan kattaukseen voi tarjoilla kahvin ja leivonnaisen kummassa järjestyksessä tahansa', () => {
  for (const coffeeFirst of [true,false]) {
    const game = newGame();
    toggleCafe(game);
    const [plate,cup] = children(game,'cafe-place-left','setting');
    const meals: [string,string][] = [['pot',cup.id],['cake',plate.id]];
    if (!coffeeFirst) meals.reverse();
    assert.equal(drag(game,...meals[0]).text,'Hyvää palvelua!');
    advanceCafeTime(game,1000);
    assert.ok(drag(game,...meals[1]).changed);
    assert.equal(game.cafeService.visits[0].remaining,60_000);
    assert.ok(plate.dirty && cup.dirty);
    assert.equal(plate.parent,'cafe-place-left');
    assert.equal(cup.parent,'cafe-place-left');
    assert.ok(decode(JSON.stringify(game)));
  }
});

test('Kahvilan asiakkaan ajastin säilyy tuolia vaihtaessa ja lattialle siirryttäessä', () => {
  const game = newGame();
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'aava','chair3').changed);
  toggleCafe(game);
  const [visit] = game.cafeService.visits;
  assert.ok(drag(game,visit.guest,'chair2').changed);
  assert.equal(visit.chair,'chair2');
  assert.ok(children(game,'cafe-place-right','setting').length);
  advanceCafeTime(game,20_000);
  assert.ok(drag(game,visit.guest,'door').changed);
  assert.equal(visit.chair,undefined);
  assert.equal(visit.remaining,40_000);
  const restored = decode(JSON.stringify(game))!;
  assert.equal(advanceCafeTime(restored,40_000)?.text,'Ei tänään herkkuja. Nähdään Ella!');
  assert.equal(at(restored,visit.guest).room,'away');
  assert.equal(at(restored,'aava').room,'cafe');
  assert.equal(at(restored,'aava').parent,'chair3');
  assert.equal(restored.cafeService.visits[0].chair,'chair');
});

test('Astianpesukone säilyttää kuorman ja tyhjentää vain vapaisiin vitriinipaikkoihin mahtuvat astiat', () => {
  const game = newGame();
  toggleCafe(game);
  const [plate] = children(game,'cafe-place-left','setting');
  assert.ok(drag(game,'cake',plate.id).changed);
  assert.ok(drag(game,plate.id,'cafe-dishwasher').changed);
  assert.ok(drag(game,'cup','cafe-dishwasher').changed);
  assert.equal(operateDishwasher(game,'empty').changed,false);
  assert.equal(operateDishwasher(game,'start').effect,'wash');
  while (children(game,'counter','display').length < 15) {
    const id = 'test-dish-' + children(game,'counter','display').length;
    game.entities.push({id,def:'plate',room:'cafe',x:10,y:80});
    assert.ok(drag(game,id,'counter').changed);
  }
  const restored = decode(JSON.stringify(game))!;
  assert.equal(operateDishwasher(restored,'empty').text,'Osa astioista odottaa vitriinissä tilaa.');
  assert.equal(at(restored,'cup').parent,'counter');
  assert.equal(at(restored,'cup').dirty,undefined);
  assert.equal(at(restored,plate.id).parent,'cafe-dishwasher');
  assert.equal(children(restored,'cafe-dishwasher','wash').length,1);
  assert.equal(operateDishwasher(restored,'empty').changed,false);
});

test('Astianpesukone hyväksyy puhtaat ja täytetyt astiat sekä samanlaiset ilman kappalerajaa', () => {
  const game = newGame();
  const cups = [at(game,'cup'), ...Array.from({length:3},(_,index) => {
    const item = {id:'extra-cup-'+index,def:'cup' as const,room:'cafe' as const,x:35+index,y:80,fill:'coffee' as const};
    game.entities.push(item);
    return item;
  })];
  const extras = [
    {id:'clean-glass',def:'glass' as const,room:'cafe' as const,x:30,y:80},
    {id:'clean-plate',def:'plate' as const,room:'cafe' as const,x:40,y:80},
    {id:'clean-bowl',def:'bowl' as const,room:'cafe' as const,x:50,y:80},
  ];
  game.entities.push(...extras);
  for (const dish of [...cups,...extras]) assert.ok(drop(game,dish.id,50,50,'cafe-dishwasher').changed,dish.id);
  assert.equal(children(game,'cafe-dishwasher','wash').length,7);
  assert.equal(at(game,'extra-cup-0').fill,undefined);
  assert.equal(operateDishwasher(game,'start').changed,true);
  assert.equal(operateDishwasher(game,'empty').changed,true);
  assert.equal(children(game,'cafe-dishwasher','wash').length,0);
});

test('Kahvilan ovesta poistuva asiakas vie kannettavan tavaran ja vapauttaa tuolinsa', () => {
  const game = newGame();
  toggleCafe(game);
  const [{guest}] = game.cafeService.visits;
  assert.ok(drag(game,'yarn',guest).changed);
  const farewell = drag(game,guest,'cafe-entrance');
  assert.equal(farewell.cafeMotions?.[0].leaves,true);
  assert.equal(at(game,'yarn').room,'away');
  assert.equal(game.cafeOpen,true);
  assert.equal(game.cafeService.visits.length,0);
});

test('Kahvin kaataminen voi jättää yhden siivottavan lammikon ruokakupin kummallekin puolelle', () => {
  for (const [roll,spillX] of [[.10,37],[.29,53],[.30,undefined]] as const) {
    const game = newGame();
    assert.equal(find(game,'spill'),undefined);
    assert.ok(assessDrop(game,'pot','cup').allowed);
    assert.equal(find(game,'spill'),undefined);
    assert.ok(drop(game,'pot',50,50,'cup',undefined,() => roll).changed);
    assert.equal(at(game,'cup').fill,'coffee');
    assert.equal(find(game,'spill')?.x,spillX);
    if (spillX === undefined) continue;
    assert.equal(at(game,'spill').y,at(game,'floor-bowl').y);
    const restored = decode(JSON.stringify(game))!;
    assert.equal(at(restored,'spill').x,spillX);
    assert.equal(drop(restored,'pot',50,50,'cup',undefined,() => 0).changed,false);
    assert.ok(drag(restored,'cafe-cloth','spill').changed);
    assert.equal(find(restored,'spill'),undefined);
  }
});

test('Avaaminen siirtää vanhat kahvilakalusteet ja poistaa vanhan oletuslammikon', () => {
  const game = newGame();
  for (const [id,x,y] of [['cafe-entrance',93,36],['door',10,35],['tree',26,44],['petbed',85,67],['floor-bowl',9,91]] as const) {
    Object.assign(at(game,id),{x,y});
  }
  game.entities.push({id:'spill',def:'spill',room:'cafe',x:45,y:86});
  const restored = decode(JSON.stringify(game))!;
  assert.equal(at(restored,'cafe-entrance').x,9);
  assert.equal(at(restored,'door').x,22);
  assert.equal(at(restored,'petbed').y,86);
  assert.equal(at(restored,'floor-bowl').x,45);
  assert.equal(find(restored,'spill'),undefined);
  at(restored,'floor-bowl').x = 65;
  assert.equal(at(decode(JSON.stringify(restored))!,'floor-bowl').x,65);
});

test('Aiempi avoin kahvilatallenne saa astianpesukoneen ja kattauksen', () => {
  const game = newGame();
  toggleCafe(game);
  game.entities = game.entities.filter(item => item.id !== 'cafe-dishwasher' && item.link !== 'setting');
  const restored = decode(JSON.stringify(game))!;
  assert.ok(at(restored,'cafe-dishwasher'));
  assert.deepEqual(restored.cafeService.visits,game.cafeService.visits);
  assert.deepEqual(children(restored,'cafe-place-left','setting').map(dish => dish.def),['plate','cup']);
});

test('Kahvilan tallenne jatkaa vierailua ja Ellan nukkumaanmeno sulkee kahvilan', () => {
  const game = newGame();
  advanceDayTime(game,3*PHASE_DURATION);
  toggleCafe(game);
  const [visit] = game.cafeService.visits;
  advanceCafeTime(game,4000);
  assert.equal(drag(game,'cake',visit.guest).text,'Hyvää palvelua!');
  advanceCafeTime(game,2300);
  const restored = decode(JSON.stringify(game))!;
  assert.deepEqual(restored.cafeService,game.cafeService);
  enterRoom(restored,'home');
  assert.ok(useRoomAction(restored,'bed').changed);
  assert.equal(restored.cafeOpen,false);
  assert.equal(at(restored,visit.guest).room,'away');
  assert.deepEqual(restored.cafeService.dirty,['chair']);
  const legacy = {...game,cafeService:undefined,entities:game.entities.filter(item =>
    !['chair3','cafe-cloth','cafe-place-left','cafe-place-right','cafe-place-back'].includes(item.id))};
  const migrated = decode(JSON.stringify(legacy))!;
  assert.equal(migrated.cafeOpen,false);
  assert.equal(at(migrated,visit.guest).parent,'chair');
  assert.equal(at(migrated,'cafe-cloth').parent,'counter');
  assert.equal(at(migrated,'chair3').room,'cafe');
});

test('Puhelimella toiseen huoneeseen kutsuttu asiakas poistuu kahvilan kierrosta', () => {
  const game = newGame();
  toggleCafe(game);
  const [{guest}] = game.cafeService.visits;
  enterRoom(game,'home');
  assert.ok(invite(game,guest).changed);
  assert.deepEqual(game.cafeService.visits,[]);
  assert.ok(decode(JSON.stringify(game)));
  advanceCafeTime(game,180_000);
  assert.equal(at(game,guest).room,'home');
});

test('Vanha tallenne siirtää keittiöön päätyneen vieraan pois ja säilyttää aktiivisen asiakkaan', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  assert.ok(invite(game,'sumi').changed);
  enterRoom(game,'cafe');
  toggleCafe(game);
  const [visit] = game.cafeService.visits;
  enterRoom(game,'kitchen');
  const restored = decode(JSON.stringify({...game,version:2}))!;
  assert.equal(at(restored,'sumi').room,'away');
  assert.equal(at(restored,visit.guest).room,'cafe');
  assert.deepEqual(restored.cafeService.visits,game.cafeService.visits);
  assert.ok(invite(restored,'sumi').changed);
  assert.equal(at(decode(JSON.stringify(restored))!,'sumi').room,'kitchen');
});

test('Vieraiden liike jakautuu, kääntyy ja suojaa varatut paikat', () => {
  const game = newGame();
  const mango = at(game,'mango');
  const noki = at(game,'noki');
  assert.equal(mango.roam,-1);
  assert.equal(noki.roam,0);
  assert.ok(invite(game,'aava').changed);
  assert.notEqual(at(game,'aava').roam,0);
  assert.ok(invite(game,'sumi').changed);
  assert.equal(at(game,'sumi').roam,0);
  assert.ok(drag(game,'aava','chair').changed);
  const aava = {...at(game,'aava')};
  Object.assign(mango,{x:93,y:88});
  roamVisitors(game,15_000);
  assert.equal(mango.x,50);
  roamVisitors(game,15_000);
  assert.equal(mango.x,7);
  assert.equal(mango.roam,1);
  roamVisitors(game,15_000);
  assert.equal(mango.x,50);
  assert.equal(noki.x,22);
  assert.deepEqual(at(game,'aava'),aava);
  assert.ok(drag(game,'mango','petbed').changed);
  assert.equal(roamVisitors(game,1_000).length,0);
  enterRoom(game,'stage');
  assert.notEqual(at(game,'disco').roam,0);
  assert.ok(drag(game,'disco','platform').changed);
  assert.ok(!roamVisitors(game,1_000).some(item => item.id === 'disco'));
  assert.equal(decode(JSON.stringify(game))?.entities.find(item => item.id === 'mango')?.roam,1);
  const legacy = structuredClone(game);
  for (const item of legacy.entities) delete item.roam;
  const restored = decode(JSON.stringify(legacy))!;
  assert.ok(visitors(restored).filter(item => item.room !== 'away').every(item => item.roam !== undefined));
  assert.equal(at(restored,'mango').pose,'sleep');
});

test('Puhelinkutsu etsii vapaan paikan myös huoneen toiselta puolelta', () => {
  const game = newGame();
  for (const id of ['aava','sumi','nova','luna','disco','helmi','mochi']) {
    assert.ok(invite(game,id).changed);
    const guest = at(game,id);
    const others = [...visitors(game),at(game,'ella')].filter(item => item.room === 'cafe' && item !== guest);
    assert.ok(others.every(item => Math.abs(item.x-guest.x) >= 15 || Math.abs(item.y-guest.y) >= 14));
  }
  assert.ok(visitors(game).some(item => item.room === 'cafe' && item.x < 45 && item.id !== 'noki'));
});

test('Tallennemigraatio poistaa seinäpuhelimen ja vierailuovet', () => {
  const game = newGame();
  enterRoom(game,'home');
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'mouse','aava').changed);
  const legacy = [
    {id:'exit',def:'exit',room:'cafe',x:8,y:68},
    {id:'stage-exit',def:'stageExit',room:'stage',x:12,y:42},
    {id:'home-door',def:'homeDoor',room:'home',x:94,y:41},
    {id:'home-phone',def:'homePhone',room:'home',x:62,y:19},
  ];
  const raw = JSON.stringify({...game,version:1,phase:0,slept:false,dayElapsed:undefined,
    room:'cafe',entities:[...game.entities,...legacy]});
  const restored = readSave({getItem: () => raw}).game;
  assert.equal(at(restored,'aava').room,'away');
  assert.equal(at(restored,'mouse').parent,'aava');
  assert.equal(at(restored,'mouse').room,'away');
  for (const {id} of legacy) assert.equal(find(restored,id),undefined);
});

test('Vanha koti vaihtuu risti-nollaan ja vaatteet sekä hygieniavälineet toimivat', () => {
  const game = newGame();
  enterRoom(game,'home');
  const removed = ['home-domino','towel','juice'].map((id,index) =>
    ({id,def:index === 0 ? 'homeDomino' : id,room:'home',x:10,y:75}));
  const survivors = game.entities.filter(item => !['home-tic','gym','toothpaste'].includes(item.id)).map(item =>
    item.id === 'pajamas' ? {...item,def:'casual',parent:undefined,link:undefined} :
      item.id === 'bed' ? {...item,size:30} :
        item.id === 'pippuri' ? {...item,room:'home',x:41,y:76} :
          item.id === 'helmi' ? {...item,room:'home',x:38,y:82} : item);
  const old = {...game,homeLayout:undefined,ticBoard:undefined,dominoes:[1,2],entities:[...survivors,...removed]};
  const migrated = decode(JSON.stringify(old))!;
  assert.equal(migrated.bookPage,0);
  assert.deepEqual(migrated.ticBoard,emptyTicBoard());
  assert.equal(at(migrated,'bed').size,21);
  assert.equal(at(migrated,'home-tic').room,'home');
  assert.equal(at(migrated,'pippuri').room,'kitchen');
  assert.equal(at(migrated,'helmi').room,'home');
  for (const id of ['home-domino','towel','juice']) assert.equal(find(migrated,id),undefined);
  for (const id of ['pajamas','gym','party']) {
    assert.ok(wearFromHomeCabinet(migrated,at(migrated,id)).changed);
    assert.equal(at(migrated,'ella').outfit,id);
    assert.equal(at(migrated,id).parent,'cabinet');
  }
  assert.ok(drop(migrated,'toothpaste',30,75).changed);
  assert.ok(drag(migrated,'toothpaste','brush').changed);
  assert.equal(at(migrated,'brush').pasted,true);
  assert.ok(drag(migrated,'brush','ella').changed);
  const saved = decode(JSON.stringify(migrated))!;
  assert.equal(at(saved,'brush').parent,'ella');
  assert.equal(at(saved,'brush').pasted,undefined);
  assert.deepEqual([at(saved,'toothpaste').x,at(saved,'toothpaste').y],[89,58]);
});

test('Risti-nollan tietokone ottaa voiton, torjuu uhan ja on voitettavissa', () => {
  assert.equal(chooseTicMove(['O','O',null,'X','X',null,null,'X',null],() => 0),2);
  assert.equal(chooseTicMove(['X','X',null,null,'O',null,null,null,null],() => 0),2);
  const canWin = (board: TicCell[]): boolean => {
    const line = ticWin(board);
    if (line) return board[line[0]] === 'X';
    return board.some((mark, index) => {
      if (mark !== null) return false;
      const next = [...board];
      next[index] = 'X';
      const answer = chooseTicMove(next,() => 0);
      if (answer !== undefined) next[answer] = 'O';
      return canWin(next);
    });
  };
  assert.equal(canWin(emptyTicBoard()),true);
  assert.equal(validTicBoard(['X','X','X','O','O','O',null,null,null]),false);
});

test('Katalogin tunnisteet, huoneet, reseptit ja instanssit ovat kelvollisia', () => {
  assert.ok(Object.keys(catalog).length >= 25);
  assert.equal(new Set(rooms.map(room => room.id)).size,4);
  assert.equal(new Set(spawns.map(([id]) => id)).size,spawns.length);
  for (const [,def,room,x,y] of spawns) {
    assert.ok(Object.hasOwn(catalog,def));
    assert.ok(rooms.some(entry=>entry.id===room));
    assert.ok([x,y].every(value=>value>=0 && value<=100));
  }
  for (const recipe of recipes) {
    assert.equal(definition(recipe.device).kind,'device');
    assert.equal(definition(recipe.output).kind,'food');
    assert.equal(definition(recipe.vessel).kind,'dish');
    assert.equal(definition(recipe.output).dish,recipe.vessel);
    assert.ok(recipe.ingredients.every(def=>definition(def).kind==='ingredient'));
  }
  for (const {id} of rooms) {
    const path = walkRooms[id];
    for (const [index, span] of path.back.spans.entries()) {
      assert.ok(floorWalk.left <= span.left && span.left < span.right && span.right <= floorWalk.right);
      if (index > 0) assert.ok(path.back.spans[index - 1].right < span.left);
    }
    const targets = path.actions.map(action => action.target);
    assert.equal(new Set(targets).size, targets.length);
    for (const target of targets) assert.ok(spawns.some(([item,,room]) => item === target && room === id));
  }
  assert.ok(decode(JSON.stringify(newGame())));
});

test('Materiaalimanifestin lähteet ja mitat täsmäävät', () => {
  const materials = JSON.parse(readFileSync('public/assets/manifest.json','utf8')) as {
    id: string; path: string; type: string; width: number; height: number; prompt: string;
  }[];
  assert.equal(new Set(materials.map(entry => entry.id)).size,materials.length);
  for (const entry of materials) {
    const data = readFileSync(entry.path);
    assert.ok(data.length && entry.prompt);
    if (entry.type === 'png') {
      assert.equal(data.subarray(1,4).toString(),'PNG');
      assert.equal(data.readUInt32BE(16),entry.width);
      assert.equal(data.readUInt32BE(20),entry.height);
    }
    if (entry.type === 'svg') assert.ok(data.toString().includes('width="'+entry.width+'" height="'+entry.height+'"'));
  }
  for (const room of rooms) assert.match(roomArt(room.id),/viewBox="0 0 1000 560"/);
  assert.match(character('ella','pajamas'),/viewBox="0 0 100 100"/);
  assert.equal(birthdayCake().match(/class="candle"/g)?.length,9);
  for (const item of Object.values(catalog)) {
    if (item.kind === 'person' || item.kind === 'cat') continue;
    assert.notEqual(art(item.art,item.color),art('tuntematon',item.color),item.name);
  }
});

test('Ruokinta toimii ja väärä pudotus pitää tuotteen tallessa', () => {
  const game = newGame();
  const previous = {...at(game,'catfood')};
  assert.equal(drag(game,'catfood','ella').changed,false);
  assert.deepEqual(at(game,'catfood'),previous);
  assert.equal(drag(game,'catfood','mango').changed,true);
  assert.equal(at(game,'catfood').def,'bowl');
  assert.equal(at(game,'catfood').dirty,true);
  assert.equal(drop(game,'ella',-1,70).changed,false);
  assert.equal(drop(game,'ella',62,73).changed,true);
  assert.equal(at(game,'ella').x,62);
});

test('Kantaminen, säilytys ja huonesiirrot pitävät yksikäsitteiset sijainnit', () => {
  const game = newGame();
  assert.ok(drag(game,'cup','counter').changed);
  assert.equal(children(game,'counter','display').length,8);
  assert.ok(drop(game,'cup',49,76).changed);
  assert.ok(drag(game,'cup','ella').changed);
  assert.equal(drag(game,'mango','ella').changed,false);
  assert.ok(transfer(game,'ella','home').changed);
  assert.equal(at(game,'cup').room,'home');
  assert.equal(at(game,'cup').parent,'ella');
  assert.ok(decode(JSON.stringify(game)));
});

test('Kaikki kolme reseptiä toimivat ja virheellinen resepti ei kuluta aineksia', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  const original = JSON.stringify(game);
  assert.equal(drag(game,'milk','oven').changed,false);
  assert.equal(cook(game,at(game,'oven')).changed,false);
  assert.equal(JSON.stringify(game), original);
  const supply = (def: string) => game.entities.find(item => item.room === 'kitchen' && item.def === def &&
    !item.dirty && !item.fill && !children(game,item.id,'topping').length);
  for (const recipe of recipes) {
    restock(game);
    const vessel = supply(recipe.vessel)!;
    assert.ok(drag(game,vessel.id,recipe.device).changed);
    for (const def of recipe.ingredients) {
      const item = supply(def);
      assert.ok(item);
      assert.ok(drag(game,item.id,recipe.device).changed);
      assert.equal(cook(game,at(game,recipe.device)).changed,def === recipe.ingredients.at(-1));
    }
    assert.equal(at(game,vessel.id).fill,recipe.output);
    assert.equal(at(game,vessel.id).link,'surface');
    assert.equal(at(game,vessel.id).parent,'worktop');
    assert.equal(cook(game,at(game,recipe.device)).changed,false);
    assert.equal(decode(JSON.stringify(game))?.entities.find(item => item.id === vessel.id)?.fill,recipe.output);
  }
});

test('Annokselle etsitään vapaa paikka ennen ainesten käyttämistä', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  for (const id of ['milk','berry','cocoa','glass']) assert.ok(drag(game,id,'worktop').changed);
  for (const id of ['dough','kitchen-plate']) assert.ok(drag(game,id,'oven').changed);
  const obstacles = [12,25,68,80].map((x,index) => ({
    id:'floor-cup-'+index, def:'cup' as const, room:'kitchen' as const, x, y:88,
  }));
  game.entities.push(...obstacles);
  const full = structuredClone(game);
  assert.equal(cook(game,at(game,'oven')).changed,false);
  assert.deepEqual(game,full);
  game.entities = game.entities.filter(item => item !== obstacles[2]);
  assert.equal(cook(game,at(game,'oven')).text,'Valmis!');
  const dish = at(game,'kitchen-plate');
  assert.equal(dish.fill,'cookies');
  assert.equal(dish.parent,undefined);
  assert.equal(dish.x,68);
  assert.equal(children(game,'worktop','surface').length,4);
});

test('Vanha laitteen ottopaikalle tallennettu annos löytyy uudelleen työtasolta', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  const dish = at(game,'kitchen-plate');
  Object.assign(dish,{parent:'oven',link:'output',fill:'cookies',x:37,y:45});
  delete dish.slot;
  const restored = readSave({getItem: () => JSON.stringify(game)}).game;
  assert.deepEqual(at(restored,dish.id),{...dish,parent:'worktop',link:'surface',slot:1,x:48,y:78});
});

test('Jääkaappitarvikkeet täydentyvät jääkaappiin ja astiat sekä kaakao pysyvät hyllyllä', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  assert.deepEqual(children(game,'fridge','store').map(item => item.def).sort(),[...kitchenFridgeStock].sort());
  assert.deepEqual(children(game,'pantry','display').sort((a,b) => a.slot! - b.slot!).map(item => item.def),[...kitchenDisplay]);
  assert.ok(drag(game,'milk','worktop').changed);
  assert.ok(drag(game,'cocoa','worktop').changed);
  assert.ok(restock(game).changed);
  assert.deepEqual(children(game,'fridge','store').map(item => item.def).sort(),[...kitchenFridgeStock].sort());
  assert.deepEqual(children(game,'pantry','display').sort((a,b) => a.slot! - b.slot!).map(item => item.def),[...kitchenDisplay]);
  assert.equal(restock(game).changed,false);
});

test('Vanhan keittiötallenteen seitsemän hyllypaikkaa siirtyvät jääkaappi- ja hyllyvarastoon', () => {
  const legacy = newGame();
  const previousShelf = ['milk','berry','dough','cocoa','glass','cup','plate'];
  previousShelf.forEach((def,slot) => {
    const item = legacy.entities.find(candidate => candidate.room === 'kitchen' && candidate.def === def)!;
    Object.assign(item,{parent:'pantry',link:'display',slot});
  });
  const restored = decode(JSON.stringify(legacy));
  assert.ok(restored);
  assert.deepEqual(children(restored,'fridge','store').map(item => item.def).sort(),[...kitchenFridgeStock].sort());
  assert.deepEqual(children(restored,'pantry','display').sort((a,b) => a.slot! - b.slot!).map(item => item.def),[...kitchenDisplay]);
});

test('Työtaso, jääkaapin nouto ja hylly säilyttävät tavarat keittiössä', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  assert.equal(restock(game).changed,false);
  for (const id of ['milk','berry','dough','cocoa']) assert.ok(drag(game,id,'worktop').changed);
  assert.equal(drag(game,'glass','worktop').changed,false);
  assert.equal(drop(game,'milk',35,32).changed,false);
  assert.ok(drag(game,'milk','fridge').changed);
  assert.ok(takeStored(game,at(game,'fridge'),at(game,'milk')).changed);
  assert.ok(drag(game,'berry','fridge').changed);
  assert.equal(takeStored(game,at(game,'fridge'),at(game,'berry')).changed,false);
  assert.ok(drag(game,'berry','worktop').changed);
  assert.ok(restock(game).changed);
  assert.equal(restock(game).changed,false);
  assert.equal(children(game,'pantry','display').length,4);
  assert.deepEqual(children(game,'fridge','store').map(item => item.def),[...kitchenFridgeStock]);
});

test('Vanha keittiötallenne palauttaa väärän aineksen lattialle ja säilyttää annokset', () => {
  const legacy = newGame();
  enterRoom(legacy,'kitchen');
  legacy.entities = legacy.entities.filter(item =>
    !['pantry','worktop','kitchen-mouse','kitchen-cup','kitchen-plate'].includes(item.id));
  for (const id of ['milk','berry','dough','cocoa','glass']) {
    const item = at(legacy,id);
    delete item.parent;
    delete item.link;
    delete item.slot;
    [item.x,item.y] = [30,70];
  }
  Object.assign(at(legacy,'milk'),{parent:'oven',link:'input',x:37,y:45});
  Object.assign(at(legacy,'glass'),{parent:'fridge',link:'store'});
  Object.assign(at(legacy,'cloth'),{parent:'fridge',link:'store'});
  Object.assign(at(legacy,'mop'),{parent:'fridge',link:'store'});
  legacy.entities.push({id:'legacy-kaakao',def:'chocolate',room:'kitchen',x:72,y:60});
  const {game} = readSave({getItem:key => key === SAVE ? JSON.stringify(legacy) : null});
  assert.equal(at(game,'milk').parent,undefined);
  assert.ok(at(game,'milk').y > 52);
  assert.equal(at(game,'glass').parent,'fridge');
  for (const [id,x] of [['cloth',85],['mop',94.5]] as const) {
    assert.equal(at(game,id).parent,undefined);
    assert.equal(at(game,id).x,x);
    assert.equal(at(game,id).y,19.5);
  }
  assert.equal(at(game,'legacy-kaakao').def,'chocolate');
  assert.equal(at(game,'kitchen-mouse').def,'mouse');
  assert.ok(decode(JSON.stringify(game)));
});

test('Kissa saa tähtikeksejä samalta lautaselta. Kaakao säilyy mukissa.', () => {
  const game = newGame();
  enterRoom(game,'kitchen');
  for (const id of ['dough','kitchen-plate']) assert.ok(drag(game,id,'oven').changed);
  assert.ok(cook(game,at(game,'oven')).changed);
  assert.ok(drag(game,'kitchen-plate','lumi').changed);
  assert.equal(at(game,'kitchen-plate').dirty,true);
  assert.equal(at(game,'kitchen-plate').fill,undefined);
  for (const id of ['milk','cocoa','kitchen-cup']) assert.ok(drag(game,id,'brewer').changed);
  assert.ok(cook(game,at(game,'brewer')).changed);
  assert.equal(drag(game,'kitchen-cup','lumi').changed,false);
  assert.equal(at(game,'kitchen-cup').fill,'chocolate');
});

test('Vieras istuu, saa juoman ja astia säilyy tiskaamisessa', () => {
  const game = newGame();
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'aava','chair').changed);
  assert.ok(drag(game,'pot','cup').changed);
  assert.ok(drag(game,'cup','aava').changed);
  assert.equal(at(game,'cup').dirty,true);
  assert.ok(transfer(game,'cup','kitchen').changed);
  assert.equal(drag(game,'cup','bin').changed,false);
  assert.ok(drag(game,'cup','sink').changed);
  assert.equal(at(game,'cup').dirty,undefined);
  assert.ok(drag(game,'wrapper','bin').changed);
  assert.equal(find(game,'wrapper'),undefined);
});

test('Kissa leikkii, nukkuu ja siirtyy syliin, eikä Ellan uni riipu sotkusta', () => {
  const game = newGame();
  assert.ok(drag(game,'yarn','mango').changed);
  assert.equal(at(game,'mango').pose,'play');
  assert.ok(drag(game,'mango','petbed').changed);
  assert.equal(at(game,'mango').pose,'sleep');
  assert.ok(drag(game,'mango','ella').changed);
  assert.ok(transfer(game,'ella','home').changed);
  assert.ok(wearFromHomeCabinet(game,at(game,'pajamas')).changed);
  assert.equal(drag(game,'brush','ella').changed,false);
  assert.ok(drag(game,'mango','petbed2').changed);
  assert.equal(at(game,'ella').outfit,'pajamas');
  assert.ok(drag(game,'brush','ella').changed);
  assert.ok(drag(game,'ella','bath').changed);
  assert.ok(drag(game,'ella','bed').changed);
  assert.ok(nextDay(game).changed);
  assert.equal(nextDay(game).changed,false);
  assert.equal(game.day,2);
  assert.ok(find(game,'crumbs'));
  assert.ok(transfer(game,'mop','home').changed);
  assert.ok(drag(game,'mop','crumbs').changed);
  assert.equal(find(game,'crumbs'),undefined);
  assert.ok(tap(game,at(game,'gift')).changed);
  assert.ok(tap(game,at(game,'secret')).changed);
});

test('Tallenne, varmuuskopio ja versiosta palautuminen', () => {
  const values = new Map<string,string>();
  const storage = {
    getItem: (key:string)=>values.get(key) ?? null,
    setItem: (key:string,value:string)=>{values.set(key,value);},
  };
  const game = newGame();
  assert.ok(writeSave(storage,game));
  game.day = 2;
  game.muted = true;
  assert.ok(writeSave(storage,game));
  assert.equal(readSave(storage).game.muted,true);
  storage.setItem(SAVE,'{');
  assert.equal(readSave(storage).game.day,1);
  assert.match(readSave(storage).notice,/palautettiin/);
  storage.setItem(BACKUP,'{"version":0}');
  assert.match(readSave(storage).notice,/ei voitu/);
  assert.ok(writeSave(storage,newGame(),true));
  assert.equal(storage.getItem(SAVE),storage.getItem(BACKUP));
  const cyclic = newGame();
  Object.assign(at(cyclic,'ella'),{parent:'luna',link:'carry'});
  Object.assign(at(cyclic,'luna'),{parent:'ella',link:'carry'});
  assert.equal(decode(JSON.stringify(cyclic)),undefined);
});

test('Kävely vaihtaa huonetta vain etualalta ja kannettava seuraa Ellaa', () => {
  const game = newGame();
  const ella = at(game,'ella');
  assert.ok(drag(game,'mango','ella').changed);
  assert.ok(walk(game,-100));
  assert.equal(ella.x,floorWalk.left);
  assert.equal(walk(game,-5),false);
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(changeWalkLevel(game,'back'),false);
  assert.ok(walk(game,100));
  assert.equal(ella.x,walkRooms.cafe.back.spans[0].right);
  assert.equal(walk(game,5),false);
  assert.equal(game.room,'cafe');
  assert.ok(changeWalkLevel(game,'front'));
  for (const next of ['kitchen','stage','home']) {
    assert.ok(walk(game,100));
    assert.equal(game.room,next);
    assert.equal(ella.x,floorWalk.left);
    assert.equal(at(game,'mango').room,next);
    assert.equal(at(game,'mango').parent,'ella');
  }
  assert.ok(walk(game,100));
  assert.equal(walk(game,5),false);
  assert.ok(walk(game,-100));
  assert.equal(game.room,'stage');
  assert.equal(ella.x,floorWalk.right);
});

test('Suora vaakasijainti säilyttää tason ja reuna siirtää vain naapurihuoneeseen', () => {
  const game = newGame();
  assert.ok(walkTo(game,60));
  assert.deepEqual([at(game,'ella').x,at(game,'ella').y],[60,floorWalk.y]);
  assert.ok(drop(game,'ella',68,walkRooms.cafe.back.y).changed);
  assert.ok(walkTo(game,80));
  assert.deepEqual([at(game,'ella').x,at(game,'ella').y],[80,walkRooms.cafe.back.y]);
  assert.ok(walk(game,20,undefined,true));
  assert.equal(game.room,'kitchen');
  assert.equal(at(game,'ella').y,floorWalk.y);
  assert.ok(walkTo(game,0));
  assert.equal(game.room,'cafe');
  assert.equal(at(game,'ella').x,floorWalk.right);
  assert.ok(walkTo(game,0));
  assert.equal(at(game,'ella').x,floorWalk.left);
  assert.equal(walkTo(game,0),false);
  assert.equal(game.room,'cafe');
});

test('Tasoa vaihdetaan samassa kohdassa ja esteet katkaisevat ylätason', () => {
  const game = newGame();
  const ella = at(game,'ella');
  for (const [room, blockedX, openX, distance, edge] of [
    ['cafe',46,70,-100,57],
    ['stage',20,39,100,67],
    ['home',25,52,-100,37],
  ] as const) {
    enterRoom(game,room);
    walk(game,blockedX - ella.x);
    assert.equal(changeWalkLevel(game,'back'),false,room);
    assert.deepEqual([ella.x,ella.y],[blockedX,floorWalk.y]);
    walk(game,openX - ella.x);
    assert.ok(changeWalkLevel(game,'back'),room);
    assert.equal(ella.x,openX);
    assert.ok(walk(game,distance));
    assert.equal(ella.x,edge);
    assert.equal(walk(game,distance),false,room);
    assert.ok(changeWalkLevel(game,'front'),room);
    assert.deepEqual([ella.x,ella.y],[edge,floorWalk.y]);
  }
  enterRoom(game,'kitchen',floorWalk.left);
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(ella.x,floorWalk.left);
  assert.ok(walk(game,100));
  assert.equal(ella.x,floorWalk.right);
  assert.ok(changeWalkLevel(game,'front'));
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(ella.x,floorWalk.right);
});

test('Lähitoiminto vaatii oikean tason, sijainnin ja vapaan paikan', () => {
  const game = newGame();
  const ella = at(game,'ella');
  enterRoom(game,'home');
  assert.equal(useNearbyAction(game,'bed').changed,false);
  assert.ok(walk(game,17));
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(nearbyAction(game)?.target,'home-rings');
  assert.ok(walk(game,14));
  assert.equal(nearbyAction(game)?.target,'bath');
  assert.ok(useNearbyAction(game,'bath').changed);
  assert.ok(walk(game,-14));
  assert.ok(changeWalkLevel(game,'front'));
  assert.ok(walk(game,-35));
  assert.equal(nearbyAction(game)?.target,'bed');

  assert.ok(transfer(game,'sumi','home').changed);
  assert.ok(drag(game,'sumi','bed').changed);
  assert.equal(useNearbyAction(game,'bed').changed,false);
  assert.equal(ella.parent,undefined);
  assert.ok(transfer(game,'sumi','stage').changed);
  enterRoom(game,'home');
  assert.ok(useNearbyAction(game,'bed').changed);
  assert.equal(ella.pose,'sleep');
  assert.ok(walk(game,2));
  assert.equal(ella.parent,undefined);
  assert.equal(game.day,1);
  assert.equal(nextDay(game).changed,false);
  enterRoom(game,'cafe');
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(nearbyAction(game)?.target,'chair3');
  assert.ok(useNearbyAction(game,'chair3').changed);
  assert.equal(ella.parent,'chair3');
});

test('Vuorokausi vaihtuu täsmälleen vaiherajoilla ja uusi aamu säilyttää leikit', () => {
  const game = newGame();
  enterRoom(game,'stage');
  assert.ok(drag(game,'ella','platform').changed);
  assert.ok(toggleConcert(game).changed);
  assert.ok(toggleConfetti(game).changed);
  enterRoom(game,'home');
  assert.ok(playAtHome(game,'bed').changed);
  const otherEntities = structuredClone(game.entities.filter(item => item.id !== 'ella'));
  for (let index = 0; index < 4; index++) {
    advanceDayTime(game,PHASE_DURATION - 1);
    assert.equal(dayPhase(game),index);
    assert.equal(game.day,1);
    advanceDayTime(game,1);
    assert.equal(dayPhase(game),(index + 1) % 4);
  }
  assert.equal(game.day,2);
  assert.equal(game.dayElapsed,0);
  assert.equal(at(game,'ella').parent,undefined);
  assert.equal(at(game,'ella').pose,undefined);
  assert.equal(nextDay(game).changed,false);
  assert.equal(game.day,2);
  assert.deepEqual(game.entities.filter(item => item.id !== 'ella'),otherEntities);
  assert.ok(game.concert && game.effect);

  advanceDayTime(game,4 * PHASE_DURATION - 1);
  assert.ok(playAtHome(game,'bed').changed);
  assert.ok(nextDay(game).changed);
  advanceDayTime(game,1);
  assert.equal(game.day,3);
  assert.equal(game.dayElapsed,1);
  assert.ok(game.concert && game.effect);
});

test('Kuusi vanhaa kellovaihetta ja kesken vaiheen tallennettu peliaika palautuvat', () => {
  const game = newGame();
  enterRoom(game,'home');
  assert.ok(playAtHome(game,'bed').changed);
  game.day = 7;
  const entities = readSave({getItem: () => JSON.stringify(game)}).game.entities;
  for (const [phase,expected] of [0,1,1,2,2,3].entries()) {
    const raw = JSON.stringify({...game,version:1,phase,slept:true,dayElapsed:undefined});
    const restored = readSave({getItem: () => raw}).game;
    assert.equal(restored.version,3);
    assert.equal(restored.day,7);
    assert.equal(restored.dayElapsed,expected * PHASE_DURATION);
    assert.equal(restored.room,'home');
    assert.deepEqual(restored.entities,entities);
  }
  advanceDayTime(game,2 * PHASE_DURATION + 1250.5);
  assert.equal(readSave({getItem: () => JSON.stringify(game)}).game.dayElapsed,game.dayElapsed);
  for (const dayElapsed of [-1,4 * PHASE_DURATION,null,undefined]) {
    assert.equal(decode(JSON.stringify({...game,dayElapsed})),undefined);
  }
});

test('Lavalle kävely ei varaa esiintyjäpaikkaa eikä ohita kapasiteettia', () => {
  const game = newGame();
  enterRoom(game,'stage');
  for (const id of ['sumi','disco','tahti','luna','mango']) {
    if (at(game,id).room !== game.room) assert.ok(transfer(game,id,'stage').changed);
    assert.ok(drag(game,id,'platform').changed);
  }
  assert.ok(changeWalkLevel(game,'back'));
  assert.equal(useNearbyAction(game,'platform').changed,false);
  assert.equal(walkLevel(at(game,'ella')),'back');
  assert.equal(at(game,'ella').parent,undefined);
  assert.ok(transfer(game,'disco','home').changed);
  enterRoom(game,'stage');
  assert.ok(useNearbyAction(game,'platform').changed);
  assert.ok(walk(game,2));
  assert.equal(at(game,'ella').parent,undefined);
  assert.equal(walkLevel(at(game,'ella')),'back');
});

test('Keikka tarvitsee ihmisesiintyjän ja tallentaa valon sekä konfetin', () => {
  const game = newGame();
  enterRoom(game,'stage');
  for (const id of ['disco','tahti','luna','mango','noki']) {
    if (at(game,id).room !== game.room) transfer(game,id,'stage');
    assert.ok(drag(game,id,'platform').changed);
  }
  const before = structuredClone(game);
  assert.equal(toggleConcert(game).changed,false);
  assert.equal(toggleConfetti(game).changed,false);
  assert.match(drag(game,'ella','platform').text,/Lava on täynnä/);
  assert.deepEqual(game,before);

  assert.ok(drop(game,'disco',50,78).changed);
  assert.ok(drag(game,'ella','platform').changed);
  assert.ok(toggleStageLights(game).changed);
  assert.ok(toggleConcert(game).changed);
  assert.ok(toggleConfetti(game).changed);
  const saved = decode(JSON.stringify(game))!;
  assert.deepEqual([saved.concert,saved.lights,saved.effect],[true,'blue',true]);
  assert.equal(at(saved,'ella').parent,'platform');
  assert.ok(toggleConcert(saved).changed);
  assert.deepEqual([saved.concert,saved.lights,saved.effect],[false,'blue',false]);
  assert.ok(toggleConcert(saved).changed);
  assert.equal(saved.effect,false);
});

test('Lavavalot kiertävät viiden värin läpi ja vanha pinkki palautuu valkeana', () => {
  const game = decode(JSON.stringify({...newGame(),lights:'pink'}))!;
  assert.equal(game.lights,'white');
  for (const color of ['blue','red','yellow','green','white']) {
    assert.ok(toggleStageLights(game).changed);
    assert.equal(game.lights,color);
    assert.equal(decode(JSON.stringify(game))?.lights,color);
  }
});

test('Mikrofoni tarttuu kissaan, kulkee mukana ja irtoaa vedettäessä', () => {
  const game = newGame();
  enterRoom(game,'stage');
  assert.ok(drag(game,'disco','platform').changed);
  assert.match(drag(game,'mic','disco').text,/Disco laulaa/);
  const saved = decode(JSON.stringify(game))!;
  assert.equal(at(saved,'mic').parent,'disco');
  assert.equal(tap(saved,at(saved,'disco')).effect,'sing');
  assert.ok(sayGoodbye(saved,'disco','right').changed);
  assert.equal(at(saved,'mic').room,'away');
  enterRoom(saved,'home');
  assert.ok(invite(saved,'disco').changed);
  assert.ok(drop(saved,'mic',60,75).changed);
  assert.equal(at(saved,'mic').parent,undefined);
  assert.match(tap(saved,at(saved,'disco')).text,/kehrää/);
});

test('Vanha tallenne saa keikkasalin varusteet ja hattu seuraa Ellaa huoneesta toiseen', () => {
  const legacy = newGame();
  legacy.entities = legacy.entities.filter(item => !['stage-switch','stage-exit','starhat','bowhat','nova','felicia-mask','heart-show'].includes(item.id));
  at(legacy,'ella').outfit = 'glitter';
  at(legacy,'glitter').def = 'casual';
  const game = decode(JSON.stringify(legacy))!;
  enterRoom(game,'stage');
  assert.equal(at(game,'stage-switch').def,'stageSwitch');
  assert.equal(find(game,'stage-exit'),undefined);
  assert.equal(at(game,'nova').room,'away');
  assert.equal(at(game,'heart-show').parent,'rack');
  assert.ok(returnCostume(game,'outfit').changed);
  assert.equal(costumeOnElla(game,'outfit'),'casual');
  assert.ok(drag(game,'starhat','ella').changed);
  const returned = storageItems(game,'rack').find(item => item.def === 'glitter')!;
  assert.ok(drag(game,returned.id,'ella').changed);
  assert.ok(drag(game,'bowhat','ella').changed);
  assert.ok(drag(game,'felicia-mask','ella').changed);
  assert.ok(drag(game,'felicia-glasses','ella').changed);
  assert.equal(costumeOnElla(game,'outfit'),'glitter');
  assert.equal(at(game,'starhat').parent,'rack');
  enterRoom(game,'home');
  const saved = decode(JSON.stringify(game))!;
  assert.equal(at(saved,'bowhat').parent,'ella');
  assert.equal(at(saved,'bowhat').link,'wear');
  assert.equal(at(saved,'bowhat').room,'home');
  assert.equal(saved.entities.filter(item => item.def === 'bowhat').length,1);
  assert.equal(costumeOnElla(saved,'mask'),'feliciaMask');
  assert.equal(costumeOnElla(saved,'glasses'),'feliciaGlasses');
});

test('Tallenne palauttaa kävelytason ja sovittaa vanhan sijainnin kävelyalueelle', () => {
  const game = newGame();
  const ella = at(game,'ella');
  enterRoom(game,'home');
  assert.ok(walk(game,17));
  assert.ok(changeWalkLevel(game,'back'));
  const load = () => readSave({getItem: () => JSON.stringify(game)}).game;
  assert.deepEqual(at(load(),'ella'),ella);
  Object.assign(ella,{x:84,y:43});
  game.room = 'cafe';
  const legacy = load();
  assert.equal(legacy.room,'home');
  assert.equal(at(legacy,'ella').x,84);
  assert.equal(at(legacy,'ella').y,walkRooms.home.back.y);
  game.room = 'home';
  assert.ok(drag(game,'ella','bed').changed);
  assert.deepEqual(at(load(),'ella'),ella);
});

test('Kahvilan lattian arviointi ja pudotus käyttävät samaa rajaa', () => {
  const game = newGame();
  for (const [x,y] of [[45,30],[-1,80],[52,101]]) {
    const before = structuredClone(game);
    const assessment = assessDrop(game,'mango',undefined,x,y);
    assert.equal(assessment.allowed,false);
    assert.equal(drop(game,'mango',x,y).changed,false);
    assert.deepEqual(game,before);
  }
  assert.ok(assessDrop(game,'mango',undefined,46,74).allowed);
  assert.ok(drop(game,'mango',46,74).changed);
  assert.equal(at(game,'mango').y,74);
});

test('Kahvilan vanha tallenne palauttaa seinäesineet ja säilyttää kalustepaikat', () => {
  const game = newGame();
  game.entities = game.entities.filter(item => !['exit','pot','bowl'].includes(item.id));
  Object.assign(at(game,'luna'),{room:'cafe',x:21,y:16});
  game.entities.push({id:'coffee',def:'coffee',room:'cafe',x:60,y:41});
  Object.assign(at(game,'yarn'),{parent:'counter',link:'store'});
  assert.ok(drag(game,'mango','tree').changed);
  delete at(game,'mango').slot;
  assert.ok(drag(game,'cup','table').changed);
  delete at(game,'cup').slot;
  const restored = readSave({getItem: () => JSON.stringify(game)}).game;
  assert.equal(at(restored,'luna').x,21);
  assert.ok(at(restored,'luna').y >= 51);
  assert.equal(find(restored,'exit'),undefined);
  assert.equal(at(restored,'mango').slot,0);
  assert.equal(at(restored,'cup').slot,0);
  assert.equal(at(restored,'coffee').fill,'coffee');
  assert.equal(at(restored,'yarn').link,'display');
  assert.ok(drag(restored,'coffee','ella').changed);
  assert.equal(at(restored,'coffee').def,'cup');
  assert.ok(restock(restored).changed);
  assert.ok(storageItems(restored,'counter').some(item => item.def === 'pot'));
});

test('Vitriini näyttää täydennetyt ja sinne laitetut tavarat samoilla hyllyillä', () => {
  const game = newGame();
  assert.equal(find(game,'coffee'),undefined);
  assert.deepEqual(children(game,'counter','display').map(item => item.def),
    ['cloth','cake','muffin','catfood','pot','cup','plate','bowl']);
  assert.deepEqual(at(game,'floor-bowl'), {id:'floor-bowl',def:'bowl',room:'cafe',x:45,y:86,size:undefined});
  assert.equal(game.entities.filter(item => item.room === 'cafe' && catalog[item.def].kind === 'cat').length,2);
  assert.notEqual(at(game,'apron').room,'cafe');
  assert.equal(at(game,'bowl').parent,'counter');
  assert.ok(drag(game,'yarn','counter').changed);
  assert.equal(restock(game).changed,false);
  assert.equal(children(game,'counter','store').length,0);
  assert.equal(children(game,'counter','display').length,9);
  assert.ok(drop(game,'plate',49,76).changed);
  assert.ok(drag(game,'mango','counter').changed);
  assert.equal(at(game,'yarn').parent,'counter');
  assert.ok(restock(game).changed);
  assert.equal(children(game,'counter','display').length,9);
});

test('Kakku, astiat ja kolme kiipeilypaikkaa selviävät huonevaihdosta ja tallennuksesta', () => {
  const game = newGame();
  assert.ok(drag(game,'cake','plate').changed);
  assert.ok(transfer(game,'plate','kitchen').changed);
  assert.equal(at(game,'cake').room,'kitchen');
  assert.ok(drop(game,'cake',54,75).changed);
  assert.equal(at(game,'cake').parent,undefined);
  assert.equal(at(game,'plate').dirty,undefined);
  enterRoom(game,'cafe');
  assert.ok(transfer(game,'luna','cafe').changed);
  for (const [cat,slot] of [['luna',2],['mango',0],['noki',1]] as const) {
    assert.ok(drop(game,cat,26,44,'tree',[slot]).changed);
    assert.equal(at(game,cat).slot,slot);
  }
  assert.ok(drop(game,'mango',24,77).changed);
  const restored = readSave({getItem: () => JSON.stringify(game)}).game;
  assert.equal(at(restored,'luna').slot,2);
  assert.equal(at(restored,'noki').slot,1);
  assert.ok(drag(restored,'mango','tree').changed);
  assert.equal(at(restored,'mango').slot,0);
});
