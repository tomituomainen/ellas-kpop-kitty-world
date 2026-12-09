import { catalog, definition, floorWalk, phases, recipes, rooms, spawns, supplies, walkRooms } from './content.js';
import type { Def, Kind, Room, WalkLevel } from './content.js';

export type Link = 'carry' | 'store' | 'seat' | 'input' | 'surface';
export type Entity = {
  id: string; def: Def; room: Room; x: number; y: number; size?: number;
  parent?: string; link?: Link; outfit?: Def; dirty?: boolean; pose?: 'sleep' | 'sit' | 'play' | 'wash' | 'teeth';
};
export type Game = {
  version: 1; room: Room; day: number; phase: number; serial: number; entities: Entity[];
  cafeOpen: boolean; concert: boolean; lights: 'pink' | 'blue'; effect: boolean; muted: boolean;
  volume: number; slept: boolean; birthday: number; found: boolean;
};
export const SAVE = 'ellankittyworld-v1';
export const BACKUP = SAVE + '-backup';
const roomExists = (id: unknown) => rooms.some(room => room.id === id);
const movable = new Set<Kind>(['person','cat','food','ingredient','catfood','toy','outfit','dish','dirty','tool','trash']);
const characters = new Set<Kind>(['person', 'cat']);
export const itemKind = (item: Entity) => item.dirty ? 'dirty' : definition(item.def).kind;
export const canMove = (item: Entity) => movable.has(itemKind(item));
export const find = (game: Game, id: string) => game.entities.find(item => item.id === id);
export const children = (game: Game, id: string, link?: Link) =>
  game.entities.filter(item => item.parent === id && (!link || item.link === link));
const outfitFor = (id: Def) => id === 'nova' ? 'glitter' : 'casual';

export function newGame(): Game {
  return {
    version: 1, room: 'cafe', day: 1, phase: 0, serial: 0, cafeOpen: false, concert: false,
    lights: 'pink', effect: false, muted: false, volume: .55, slept: false, birthday: 0, found: false,
    entities: spawns.map(([id, def, room, x, y, size]) => ({
      id, def, room, x, y, size,
      ...(definition(def).kind === 'person' ? { outfit: outfitFor(def) } : {}),
    })),
  };
}

function add(game: Game, def: Def, room: Room, x: number, y: number, id?: string): Entity {
  const item: Entity = { id: id ?? 'item-' + ++game.serial, def, room, x, y };
  if (definition(def).kind === 'person') item.outfit = outfitFor(def);
  game.entities.push(item);
  return item;
}

function remove(game: Game, target: Entity) {
  game.entities = game.entities.filter(item => item !== target);
}

function detach(item: Entity) {
  delete item.parent;
  delete item.link;
  delete item.pose;
}

function updateRoom(game: Game, item: Entity, room: Room) {
  item.room = room;
  for (const child of children(game, item.id)) updateRoom(game, child, room);
}

function createsCycle(game: Game, item: Entity, target: Entity) {
  for (let cursor: Entity | undefined = target; cursor; cursor = cursor.parent ? find(game, cursor.parent) : undefined) {
    if (cursor === item) return true;
  }
  return false;
}

function attach(game: Game, item: Entity, target: Entity, link: Link) {
  detach(item);
  item.parent = target.id;
  item.link = link;
  item.x = target.x;
  item.y = target.y;
  updateRoom(game, item, target.room);
}

const invalid = 'Kokeile toista paikkaa. Tavara jäi talteen.';
export type Result = { text: string; changed: boolean; reaction?: string };
const okay = (text: string, reaction?: string): Result => ({ text, changed: true, reaction });
const no = (text = invalid): Result => ({ text, changed: false });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function walkLevel(ella: Entity): WalkLevel {
  return ella.parent === 'platform' || (!ella.parent && ella.y === walkRooms[ella.room].back.y) ? 'back' : 'front';
}

export const stageSeatX = (stage: Entity, index: number) => stage.x - 16 + index * 8;

function walkOrigin(game: Game, ella: Entity) {
  const stage = ella.parent === 'platform' && find(game, 'platform');
  return stage ? stageSeatX(stage, children(game, stage.id, 'seat').indexOf(ella)) : ella.x;
}

function placeOnWalk(ella: Entity, level: WalkLevel, x: number) {
  ella.x = x;
  ella.y = level === 'front' ? floorWalk.y : walkRooms[ella.room].back.y;
}

function backSpan(room: Room, x: number) {
  return walkRooms[room].back.spans.find(span => span.left <= x && x <= span.right);
}

export function enterRoom(game: Game, room: Room, x = walkRooms[room].arrival) {
  const ella = find(game, 'ella')!;
  if (ella.room !== room) {
    detach(ella);
    updateRoom(game, ella, room);
    placeOnWalk(ella, 'front', x);
  }
  game.room = room;
}

export function canChangeWalkLevel(game: Game, level: WalkLevel) {
  const ella = find(game, 'ella')!;
  return walkLevel(ella) !== level && (level === 'front' || !!backSpan(ella.room, walkOrigin(game, ella)));
}

export function walk(game: Game, distance: number) {
  const ella = find(game, 'ella')!;
  const level = walkLevel(ella);
  const origin = walkOrigin(game, ella);
  const lane = level === 'front' ? floorWalk : backSpan(ella.room, origin);
  if (!lane) return false;
  const x = origin + distance;
  const index = rooms.findIndex(room => room.id === ella.room);
  const neighbor = x < lane.left ? rooms[index - 1] : x > lane.right ? rooms[index + 1] : undefined;
  if (neighbor && level === 'front') {
    enterRoom(game, neighbor.id, distance < 0 ? floorWalk.right : floorWalk.left);
    return true;
  }
  const nextX = clamp(x, lane.left, lane.right);
  if (!ella.parent && !ella.pose && nextX === ella.x) return false;
  detach(ella);
  placeOnWalk(ella, level, nextX);
  return true;
}

export function changeWalkLevel(game: Game, level: WalkLevel) {
  const ella = find(game, 'ella')!;
  if (!canChangeWalkLevel(game, level)) return false;
  const x = walkOrigin(game, ella);
  detach(ella);
  placeOnWalk(ella, level, x);
  return true;
}

export function nearbyAction(game: Game) {
  const ella = find(game, 'ella')!;
  if (ella.parent || ella.room !== game.room) return;
  const level = walkLevel(ella);
  return walkRooms[ella.room].actions
    .filter(action => action.level === level && find(game, action.target))
    .map(action => ({ ...action, distance: Math.abs(ella.x - (action.x ?? find(game, action.target)!.x)) }))
    .filter(action => action.distance <= (action.reach ?? 7))
    .sort((left, right) => left.distance - right.distance)[0];
}

export function useNearbyAction(game: Game, target: string): Result {
  if (nearbyAction(game)?.target !== target) return no('Kävele ensin lähemmäs.');
  const item = find(game, target)!;
  if (itemKind(item) === 'device') return cook(game, item);
  return drop(game, 'ella', item.x, item.y, target);
}

export function transfer(game: Game, id: string, room: Room): Result {
  const item = find(game, id);
  if (!item || !canMove(item)) return no();
  detach(item);
  updateRoom(game, item, room);
  const slots = [[15,75],[24,87],[35,75],[47,78],[57,66],[66,79],[75,86],[87,78]];
  const neighbors = game.entities.filter(other => other !== item && other.room === room && canMove(other) && !other.parent);
  const clearance = ([x,y]: number[]) => Math.min(20, ...neighbors.map(other => Math.hypot(x-other.x,(y-other.y)*.65)));
  slots.sort((left,right) => clearance(right) - clearance(left));
  [item.x,item.y] = slots[0];
  game.room = room;
  return okay(definition(item.def).name + ' saapui huoneeseen.', id);
}

type Placement = { allowed: true; hint: string; apply: () => Result } | { allowed: false; reason: string };
const allow = (hint: string, apply: () => Result): Placement => ({ allowed: true, hint, apply });
const reject = (reason = invalid): Placement => ({ allowed: false, reason });

export function assessDrop(game: Game, id: string, targetId: string) {
  const placement = planDrop(game, id, 0, 0, targetId);
  return placement.allowed ? { allowed: true as const, hint: placement.hint } : placement;
}

export function drop(game: Game, id: string, x: number, y: number, targetId?: string): Result {
  const placement = planDrop(game, id, x, y, targetId);
  return placement.allowed ? placement.apply() : no(placement.reason);
}

function planDrop(game: Game, id: string, x: number, y: number, targetId?: string): Placement {
  const item = find(game, id);
  const target = targetId ? find(game, targetId) : undefined;
  if (!item || !canMove(item) || item.room !== game.room || (targetId && !target) ||
      (target && (target.room !== item.room || createsCycle(game, item, target)))) return reject();
  if (!target) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > 100 || y > 100) return reject();
    return allow('Siirrä vapaaseen kohtaan', () => {
      detach(item);
      item.x = clamp(x, 6, 94);
      item.y = clamp(y, 14, 89);
      return okay('Siirretty.');
    });
  }

  const source = itemKind(item);
  const dest = itemKind(target);
  const name = definition(target.def).name;
  if ((source === 'catfood' && (dest === 'cat' || target.def === 'bowl')) ||
      (source === 'food' && dest === 'person')) {
    if (target.def === 'bowl') {
      if (target.dirty) return reject('Pese kuppi ennen täyttämistä.');
      return allow('Täytä ruokakuppi', () => {
        detach(item);
        item.x = target.x;
        item.y = target.y;
        remove(game, target);
        return okay('Ruokakuppi on täynnä.', item.id);
      });
    }
    return allow(dest === 'cat' ? 'Ruoki kissa' : 'Tarjoile herkku', () => {
      const dish = definition(item.def).dish;
      detach(item);
      if (dish && dish in catalog) {
        item.def = dish as Def;
        item.dirty = true;
        item.x = clamp(target.x + 8, 8, 94);
        item.y = clamp(target.y + 7, 18, 87);
      } else remove(game, item);
      return okay(dest === 'cat' ? name + ' maiskuttelee tyytyväisenä!' : name + ' sanoo: Nam, kiitos!', target.id);
    });
  }
  if (source === 'toy' && dest === 'cat') {
    return allow('Leiki kissan kanssa', () => {
      target.pose = 'play';
      return okay(name + ' innostui leikkimään!', target.id);
    });
  }
  if (source === 'outfit' && dest === 'person') {
    return allow('Vaihda asu', () => {
      const next = item.def;
      item.def = target.outfit ?? 'casual';
      detach(item);
      item.x = clamp(target.x - 9, 7, 93);
      item.y = clamp(target.y + 5, 15, 89);
      target.outfit = next;
      return okay(name + ' vaihtoi asun!', target.id);
    });
  }
  if (dest === 'device') {
    if (source !== 'ingredient' || children(game, target.id, 'input').filter(child => child !== item).length >= 2) {
      return reject('Laitteeseen mahtuu vain kaksi ainesta.');
    }
    return allow('Lisää aines · ' + name, () => {
      attach(game, item, target, 'input');
      return okay('Aines on laitteessa. Kävele laitteen luo ja napauta ✓.', target.id);
    });
  }
  if (dest === 'sink' && source === 'dirty') {
    return allow('Pese astia', () => {
      delete item.dirty;
      detach(item);
      item.x = target.x;
      item.y = clamp(target.y + 13, 15, 89);
      return okay('Astia on puhdas!', item.id);
    });
  }
  if (dest === 'mess' && (item.def === 'mop' || item.def === 'cloth')) {
    return allow('Pyyhi sotku', () => {
      remove(game, target);
      return okay('Tahra katosi. Siistiä!', item.id);
    });
  }
  if (dest === 'bin') {
    if (source !== 'trash') return reject('Roskiin kuuluvat vain paperiroskat.');
    return allow('Heitä paperi roskiin', () => {
      remove(game, item);
      return okay('Paperi meni roskiin!', target.id);
    });
  }
  if (dest === 'bath' && item.def === 'ella') {
    return allow('Pese Ella', () => {
      item.pose = 'wash';
      return okay('Ella peseytyi. Kuplia!', item.id);
    });
  }
  if (dest === 'person' && target.def === 'ella' && (item.def === 'brush' || item.def === 'towel')) {
    const brushing = item.def === 'brush';
    return allow(brushing ? 'Pese Ellan hampaat' : 'Kuivaa Ellan kasvot', () => {
      target.pose = brushing ? 'teeth' : 'wash';
      return okay(brushing ? 'Ellan hampaat kiiltävät!' : 'Ella peseytyi ja kuivasi kasvot!', target.id);
    });
  }
  const seat = (source === 'person' && (dest === 'seat' || dest === 'bed' || dest === 'stage')) ||
    (source === 'cat' && (dest === 'petbed' || dest === 'tree' || dest === 'stage'));
  if (seat) {
    if (children(game, target.id, 'seat').filter(child => child !== item).length >= (dest === 'stage' ? 5 : 1)) return reject('Paikka on jo varattu.');
    const sleeping = dest === 'bed' || dest === 'petbed';
    const hint = sleeping ? 'Nukkumaan' : dest === 'stage' ? 'Esiintymään' : dest === 'tree' ? 'Kiipeämään' : 'Istumaan';
    return allow(hint + ' · ' + name, () => {
      attach(game, item, target, 'seat');
      item.pose = sleeping ? 'sleep' : 'sit';
      if (dest === 'bed' && item.def === 'ella') {
        game.slept = true;
        return okay('Hyvää yötä, Ella! Aamun voi aloittaa kellosta.', item.id);
      }
      return okay(dest === 'stage' ? name + ' on valmiina esitykseen!' : name + ' sai oman paikan.', item.id);
    });
  }
  if (dest === 'storage' && !characters.has(source)) {
    if (children(game, target.id, 'store').filter(child => child !== item).length >= 6) return reject('Säilytyspaikka on täynnä.');
    return allow('Laita talteen · ' + name, () => {
      attach(game, item, target, 'store');
      return okay('Tallessa kaapissa. Napauta kalustetta noutaaksesi.', target.id);
    });
  }
  if (dest === 'table' && !characters.has(source)) {
    if (children(game, target.id, 'surface').filter(child => child !== item).length >= 4) return reject('Pöytä on täynnä.');
    return allow('Laita pöydälle', () => {
      attach(game, item, target, 'surface');
      return okay('Tarjolla pöydässä.', target.id);
    });
  }
  if (dest === 'person' && source !== 'person' && !['ingredient','catfood','food'].includes(source)) {
    if (children(game, target.id, 'carry').some(child => child !== item)) return reject('Sylissä on jo tavara tai kissa.');
    return allow(source === 'cat' ? 'Kissa syliin' : 'Tavara mukaan', () => {
      attach(game, item, target, 'carry');
      return okay(source === 'cat' ? name + ' sai kissan syliin!' : name + ' otti tavaran mukaan.', item.id);
    });
  }
  return reject();
}

export function cook(game: Game, device: Entity): Result {
  const recipe = recipes.find(entry => entry.device === device.def);
  if (!recipe) return no();
  const inputs = children(game, device.id, 'input');
  if (inputs.map(item => item.def).sort().join() !== [...recipe.ingredients].sort().join()) {
    return no('Ainekset ovat tallessa. Tarvitset: ' + recipe.ingredients.map(id => definition(id).name.toLowerCase()).join(' ja ') + '.');
  }
  for (const input of inputs) remove(game, input);
  const made = add(game, recipe.output, device.room, device.x, clamp(device.y + 13, 20, 86));
  return okay(definition(recipe.output).name + ' on valmis!', made.id);
}

export function restock(game: Game): Result {
  const list = supplies[game.room];
  if (!list) return no();
  list.forEach((def, index) => {
    if (!game.entities.some(item => item.def === def && item.room === game.room && !item.dirty && !item.parent)) {
      add(game, def, game.room, 10 + index * 13, 84);
    }
  });
  return okay('Hyllyllä on taas tarvikkeita!');
}

export function invite(game: Game, def: 'aava' | 'sumi' | 'nova'): Result {
  const existing = find(game, def);
  if (!existing) add(game, def, game.room, def === 'nova' ? 17 : 23, 76, def).size = 13;
  else if (existing.room !== game.room) transfer(game, def, game.room);
  return okay(definition(def).name + (def === 'nova' ? ' saapui esiintymään!' : ' saapui ja toivoo herkkua!'), def);
}

export function tap(game: Game, item: Entity): Result {
  if (itemKind(item) === 'cat') return no(definition(item.def).name + ' kehrää. Prrr! ♥');
  if (itemKind(item) === 'device') return cook(game, item);
  if (itemKind(item) === 'gift') {
    game.birthday++;
    return okay('Hyvää 9-vuotissyntymäpäivää, Ella!');
  }
  if (itemKind(item) === 'secret') {
    game.found = true;
    return okay('Löysit yövalon salaisen tähtikissan!', item.id);
  }
  if (itemKind(item) === 'door') return invite(game, 'aava');
  if (item.pose === 'sleep') return no('Psst… täällä nukutaan.');
  return no(definition(item.def).name);
}

export function nextDay(game: Game): Result {
  if (!game.slept && game.phase === 0) return no('Tämä aamu on jo alkanut!');
  game.day++;
  game.phase = 0;
  game.slept = false;
  game.concert = false;
  game.effect = false;
  const ella = find(game, 'ella');
  if (ella?.pose === 'sleep') {
    detach(ella);
    placeOnWalk(ella, 'front', 34);
  }
  return okay('Hyvää huomenta, Ella!', 'ella');
}

export function phase(game: Game, index: number): Result {
  if (!phases[index]) return no();
  game.phase = index;
  return okay(phases[index][1] + '.');
}

const booleanKeys = ['cafeOpen','concert','effect','muted','slept','found'] as const;
const isInt = (value: unknown) => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const validCoordinate = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;

export function decode(raw: string | null): Game | undefined {
  if (!raw) return;
  try {
    const game = JSON.parse(raw) as Game;
    if (!game || game.version !== 1 || !roomExists(game.room) || !isInt(game.day) || game.day < 1 ||
        !isInt(game.phase) || !phases[game.phase] || !isInt(game.serial) || !isInt(game.birthday) ||
        !booleanKeys.every(key => typeof game[key] === 'boolean') || !['pink','blue'].includes(game.lights) ||
        typeof game.volume !== 'number' || game.volume < 0 || game.volume > 1 ||
        !Array.isArray(game.entities) || game.entities.length > 2000) return;
    const ids = new Map<string, Entity>();
    for (const item of game.entities) {
      if (!item || typeof item.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(item.id) || ids.has(item.id) || !Object.hasOwn(catalog, item.def) ||
          !roomExists(item.room) || !validCoordinate(item.x) || !validCoordinate(item.y) ||
          (item.size !== undefined && (!validCoordinate(item.size) || item.size < 5 || item.size > 55)) ||
          (item.pose !== undefined && !['sleep','sit','play','wash','teeth'].includes(item.pose)) ||
          (item.dirty !== undefined && (typeof item.dirty !== 'boolean' || definition(item.def).kind !== 'dish')) ||
          (item.outfit !== undefined && (!Object.hasOwn(catalog, item.outfit) || definition(item.outfit).kind !== 'outfit'))) return;
      if (item.id.startsWith('item-') && (!/^item-[1-9][0-9]*$/.test(item.id) || Number(item.id.slice(5)) > game.serial)) return;
      if ((item.parent === undefined) !== (item.link === undefined) || (item.parent !== undefined && (typeof item.parent !== 'string' || !item.parent))) return;
      if (item.link && !['carry','store','seat','input','surface'].includes(item.link)) return;
      ids.set(item.id, item);
    }
    for (const [id, def] of spawns) {
      const expected = definition(def).kind;
      if ((!movable.has(expected) && expected !== 'mess') || characters.has(expected)) {
        if (ids.get(id)?.def !== def) return;
      }
    }
    for (const item of ids.values()) {
      if (!item.parent) continue;
      const seen = new Set([item.id]);
      for (let ancestor = item.parent; ancestor;) {
        const parent = ids.get(ancestor);
        if (!parent || item.room !== parent.room || seen.has(ancestor)) return;
        seen.add(ancestor);
        ancestor = parent.parent ?? '';
      }
    }
    return game;
  } catch {
    return undefined;
  }
}

export function readSave(storage: Pick<Storage, 'getItem'>) {
  try {
    const raw = storage.getItem(SAVE);
    const game = decode(raw);
    if (game) return { game: restoreWalk(game), notice: '' };
    const backup = decode(storage.getItem(BACKUP));
    if (backup) return { game: restoreWalk(backup), notice: 'Viimeisin toimiva tallennus palautettiin.' };
    return { game: newGame(), notice: raw ? 'Tallennusta ei voitu avata. Aloitetaan uusi leikki.' : '' };
  } catch {
    return { game: newGame(), notice: 'Selaintallennus ei ole käytettävissä.' };
  }
}

function restoreWalk(game: Game) {
  const ella = find(game, 'ella')!;
  game.room = ella.room;
  if (!ella.parent) {
    const back = walkRooms[ella.room].back;
    const frontX = clamp(ella.x, floorWalk.left, floorWalk.right);
    const backX = back.spans.map(span => clamp(ella.x, span.left, span.right))
      .reduce((nearest, x) => Math.abs(x - ella.x) < Math.abs(nearest - ella.x) ? x : nearest);
    const backDistance = Math.hypot(ella.y - back.y, ella.x - backX);
    const frontDistance = Math.hypot(ella.y - floorWalk.y, ella.x - frontX);
    if (backDistance < frontDistance) placeOnWalk(ella, 'back', backX);
    else placeOnWalk(ella, 'front', frontX);
  }
  return game;
}

export function writeSave(storage: Pick<Storage, 'getItem' | 'setItem'>, game: Game, reset = false) {
  try {
    const raw = JSON.stringify(game);
    const previous = storage.getItem(SAVE);
    storage.setItem(SAVE, raw);
    if (reset) storage.setItem(BACKUP, raw);
    else if (previous && previous !== raw && decode(previous)) storage.setItem(BACKUP, previous);
    return true;
  } catch {
    return false;
  }
}
