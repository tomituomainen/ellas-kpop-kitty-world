import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { art, birthdayCake, character, roomArt } from '../src/art.js';
import { catalog, definition, recipes, rooms, spawns } from '../src/content.js';
import { BACKUP, SAVE, children, cook, decode, drop, find, invite, newGame, nextDay, phase, readSave, restock, tap, transfer, writeSave } from '../src/state.js';
import type { Game } from '../src/state.js';
import { testRoomRules } from './room-rules.js';

testRoomRules();

const at = (game: Game, id: string) => {
  const item = find(game,id);
  assert.ok(item, id);
  return item;
};
const drag = (game: Game, id: string, target: string) => drop(game,id,50,50,target);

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
    assert.ok(recipe.ingredients.every(def=>definition(def).kind==='ingredient'));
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
  assert.equal(drag(game,'catfood','luna').changed,true);
  assert.equal(at(game,'catfood').def,'bowl');
  assert.equal(at(game,'catfood').dirty,true);
  assert.equal(drop(game,'ella',-1,70).changed,false);
  assert.equal(drop(game,'ella',62,73).changed,true);
  assert.equal(at(game,'ella').x,62);
});

test('Kantaminen, säilytys ja huonesiirrot pitävät yksikäsitteiset sijainnit', () => {
  const game = newGame();
  assert.ok(drag(game,'cup','counter').changed);
  assert.equal(children(game,'counter','store').length,1);
  assert.ok(drop(game,'cup',49,76).changed);
  assert.ok(drag(game,'cup','ella').changed);
  assert.equal(drag(game,'luna','ella').changed,false);
  assert.ok(transfer(game,'ella','home').changed);
  assert.equal(at(game,'cup').room,'home');
  assert.equal(at(game,'cup').parent,'ella');
  assert.ok(decode(JSON.stringify(game)));
});

test('Kaikki kolme reseptiä toimivat ja virheellinen resepti ei kuluta aineksia', () => {
  const game = newGame();
  game.room = 'kitchen';
  assert.ok(drag(game,'milk','oven').changed);
  assert.equal(cook(game,at(game,'oven')).changed,false);
  assert.equal(at(game,'milk').parent,'oven');
  assert.ok(drop(game,'milk',31,73).changed);
  for (const recipe of recipes) {
    restock(game);
    for (const def of recipe.ingredients) {
      const item = game.entities.find(item=>item.def===def && !item.parent);
      assert.ok(item);
      assert.ok(drag(game,item.id,recipe.device).changed);
    }
    assert.ok(cook(game,at(game,recipe.device)).changed);
    assert.ok(game.entities.some(item=>item.def===recipe.output));
  }
  assert.ok(decode(JSON.stringify(game)));
});

test('Vieras istuu, saa juoman ja astia säilyy tiskaamisessa', () => {
  const game = newGame();
  assert.ok(invite(game,'aava').changed);
  assert.ok(drag(game,'aava','chair').changed);
  assert.ok(drag(game,'coffee','aava').changed);
  assert.equal(at(game,'coffee').dirty,true);
  assert.ok(transfer(game,'coffee','kitchen').changed);
  assert.equal(drag(game,'coffee','bin').changed,false);
  assert.ok(drag(game,'coffee','sink').changed);
  assert.equal(at(game,'coffee').dirty,undefined);
  assert.ok(drag(game,'wrapper','bin').changed);
  assert.equal(find(game,'wrapper'),undefined);
});

test('Kissa leikkii, nukkuu ja siirtyy syliin, eikä Ellan uni riipu sotkusta', () => {
  const game = newGame();
  assert.ok(drag(game,'yarn','luna').changed);
  assert.equal(at(game,'luna').pose,'play');
  assert.ok(drag(game,'luna','petbed').changed);
  assert.equal(at(game,'luna').pose,'sleep');
  assert.ok(drag(game,'luna','ella').changed);
  assert.ok(transfer(game,'ella','home').changed);
  assert.ok(drag(game,'pajamas','ella').changed);
  assert.equal(at(game,'ella').outfit,'pajamas');
  assert.ok(drag(game,'brush','ella').changed);
  assert.ok(drag(game,'ella','bath').changed);
  assert.ok(drag(game,'ella','bed').changed);
  assert.ok(nextDay(game).changed);
  assert.equal(nextDay(game).changed,false);
  assert.equal(game.day,2);
  assert.ok(find(game,'crumbs'));
  assert.ok(phase(game,4).changed);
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
