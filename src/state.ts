import { aavaHome, cafeCloth, cafeClothSlot, cafeDisplay, cafeFixtures, cafeFloor, cafePlaces, cafeSlots, cafeWcReturn, catalog, definition, floorWalk, fridgePickup, homeBed, homeClothes, homeFixtures, homeGift, kitchenCrumbs, kitchenDisplay, kitchenFixtures, kitchenFridgeStock, kitchenPaper, kitchenSpill, kitchenToolShelf, novaHome, phases, recipes, rooms, spawns, stageLights, stageProps, stageWardrobe, toothpasteHome, walkRooms } from './content.js';
import type { Def, Kind, KitchenMeal, Room, Spawn, StageLight, WalkLevel } from './content.js';
import { cafeDishes, cafeDishwasher, cafeFloorBowl } from './content.js';
import { emptyTicBoard, validTicBoard } from './tic.js';
import type { TicCell } from './tic.js';

export type Link = 'carry' | 'store' | 'seat' | 'input' | 'output' | 'surface' | 'display' | 'topping' | 'wear' | 'setting' | 'wash';
type Fill = 'coffee' | 'catfood' | 'water' | KitchenMeal;
const fills: Record<Fill, Def> = { coffee: 'cup', catfood: 'bowl', water: 'glass', smoothie: 'glass', cookies: 'plate', chocolate: 'cup' };
type HomePose = 'read' | 'handstand' | 'swing';
const homePoses: readonly HomePose[] = ['read','handstand','swing'];
export type Entity = {
  id: string; def: Def; room: Room | 'away'; x: number; y: number; size?: number;
  parent?: string; link?: Link; slot?: number; fill?: Fill;
  roam?: -1 | 0 | 1;
  outfit?: Def; dirty?: boolean; pasted?: true; pose?: 'sleep' | 'sit' | 'play' | 'wash' | 'teeth' | HomePose;
};
type CafeChair = typeof cafePlaces[number]['chair'];
type CafeVisit = { guest: string; chair?: CafeChair; remaining: number; served: boolean };
type CafeService = { next: number; nextGuest: number; visits: CafeVisit[]; dirty: CafeChair[] };
const CAFE_MINUTE = 60_000;
const newCafeService = (): CafeService => ({ next: CAFE_MINUTE, nextGuest: 0, visits: [], dirty: [] });
export type Game = {
  version: 3; room: Room; day: number; dayElapsed: number; serial: number; entities: Entity[];
  cafeOpen: boolean; cafeService: CafeService; concert: boolean; lights: StageLight; effect: boolean; muted: boolean;
  volume: number; birthday: number; found: boolean;
  bookPage: number; homeLayout: 2; ticBoard: TicCell[];
};
export const SAVE = 'ellankittyworld-v1';
export const BACKUP = SAVE + '-backup';
const HOUR_DURATION = 30_000;
export const PHASE_DURATION = 6 * HOUR_DURATION;
const DAY_DURATION = phases.length * PHASE_DURATION;
export const dayPhase = (game: Game) => Math.floor(game.dayElapsed / PHASE_DURATION);
export const dayHour = (game: Game) => (6 + Math.floor(game.dayElapsed / HOUR_DURATION)) % 24;
const roomExists = (id: unknown) => rooms.some(room => room.id === id);
export const costumeKinds = ['outfit','hat','mask','glasses'] as const;
export type CostumeKind = typeof costumeKinds[number];
export const isCostume = (kind: Kind): kind is CostumeKind => costumeKinds.some(category => category === kind);
const movable = new Set<Kind>(['person','cat','food','ingredient','catfood','toy',...costumeKinds,'dish','dirty','tool','trash']);
const characters = new Set<Kind>(['person', 'cat']);
export const itemKind = (item: Entity) => item.dirty ? 'dirty' : definition(item.def).kind;
export const serving = (game: Game, item: Entity) => item.fill ??
  children(game, item.id, 'topping')[0]?.def ?? item.def;
export const canMove = (item: Entity) => movable.has(itemKind(item));
export function fillingPair(first: Entity, second: Entity) {
  const [supply,vessel] = first.def === 'pot' || first.def === 'catfood' ? [first,second] : [second,first];
  if (supply.def === 'pot' && (vessel.def === 'cup' || vessel.def === 'coffee')) {
    return { supply, vessel, fill: 'coffee' as const };
  }
  if (supply.def === 'catfood' && (vessel.def === 'bowl' || vessel.def === 'catfood')) {
    return { supply, vessel, fill: 'catfood' as const };
  }
}
export function find(game: Game, id: 'ella'): (Entity & {room: Room}) | undefined;
export function find(game: Game, id: string): Entity | undefined;
export function find(game: Game, id: string) {
  return game.entities.find(item => item.id === id);
}
export const children = (game: Game, id: string, link?: Link) =>
  game.entities.filter(item => item.parent === id && (!link || item.link === link));
export const wornCostume = (game: Game, kind: CostumeKind) =>
  children(game,'ella','wear').find(item => itemKind(item) === kind);
export const costumeOnElla = (game: Game, kind: CostumeKind) =>
  wornCostume(game,kind)?.def ?? (kind === 'outfit' ? find(game,'ella')?.outfit : undefined);

export function returnCostume(game: Game, kind: CostumeKind): Result {
  const ella = find(game,'ella')!;
  const legacy = kind === 'outfit' && ella.outfit && ella.outfit !== 'casual' ? ella.outfit : undefined;
  if (legacy && isHomeClothing(legacy) && !wornCostume(game,kind)) {
    ella.outfit = 'casual';
    return okay(definition(legacy).name + ' palautettu vaatekaappiin.',ella.id);
  }
  const item = wornCostume(game,kind) ?? (legacy ? add(game,legacy,ella.room,ella.x,ella.y) : undefined);
  if (!item) return no('Ellalla ei ole palautettavaa asustetta.');
  if (kind === 'outfit') ella.outfit = 'casual';
  if (ella.room === 'stage' || stageWardrobe.some(([id]) => id === item.id)) attach(game,item,find(game,'rack')!,'store');
  else {
    detach(item);
    item.x = clamp(ella.x-9,7,93);
    item.y = clamp(ella.y+5,15,89);
  }
  return okay(definition(item.def).name + ' palautettu.',ella.id);
}
const outfitFor = (id: Def) => id === 'nova' ? 'glitter' : 'casual';
export const isHomeClothing = (def: Def) => homeClothes.some(clothing => clothing === def);

export function wearFromHomeCabinet(game: Game, item: Entity): Result {
  const ella = find(game,'ella')!;
  if (game.room !== 'home' || ella.room !== 'home' || item.parent !== 'cabinet' || !isHomeClothing(item.def)) return no();
  if (wornCostume(game,'outfit')) returnCostume(game,'outfit');
  ella.outfit = item.def;
  return okay(definition(item.def).name + ' päällä!',ella.id);
}

export function newGame(): Game {
  const game: Game = {
    version: 3, room: 'cafe', day: 1, dayElapsed: 0, serial: 0, cafeOpen: false, cafeService: newCafeService(), concert: false,
    lights: 'white', effect: false, muted: false, volume: .55, birthday: 0, found: false,
    bookPage: 0, homeLayout: 2, ticBoard: emptyTicBoard(),
    entities: spawns.map(([id, def, room, x, y, size]) => ({
      id, def, room: id !== 'ella' && definition(def).kind === 'person' ? 'away' : room, x, y, size,
      ...(definition(def).kind === 'person' ? { outfit: outfitFor(def) } : {}),
    })),
  };
  initializeRoaming(game);
  stockCafeCloth(game);
  stockKitchen(game, true);
  restock(game);
  const rack = find(game,'rack')!;
  for (const [id] of stageWardrobe) attach(game,find(game,id)!,rack,'store');
  const cabinet = find(game,'cabinet')!;
  for (const def of homeClothes) attach(game,find(game,def)!,cabinet,'store');
  return game;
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

function addKitchenObject(game: Game, [id,def,room,x,y,size]: Spawn) {
  if (!find(game,id)) add(game,def,room,x,y,id).size = size;
}

const cleaningTool = (def: Def): def is keyof typeof kitchenToolShelf => def === 'mop' || def === 'cloth';

export function isOnKitchenToolShelf(item: Entity) {
  if (item.room !== 'kitchen' || item.parent || !cleaningTool(item.def)) return false;
  const [x,y] = kitchenToolShelf[item.def];
  return item.x === x && item.y === y;
}

function returnCleaningTool(item: Entity) {
  if (!cleaningTool(item.def)) return;
  detach(item);
  [item.x,item.y] = kitchenToolShelf[item.def];
}

function detach(item: Entity) {
  delete item.parent;
  delete item.link;
  delete item.slot;
  delete item.pose;
}

function updateRoom(game: Game, item: Entity, room: Entity['room']) {
  const entering = item.room !== room;
  item.room = room;
  if (entering && room !== 'away' && isVisitor(item)) chooseRoaming(game,item);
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
export type Effect = 'land' | 'return' | 'serve' | 'pour' | 'feed' | 'yarn' | 'climb' | 'case' | 'stock' | 'wc' | 'sleep' | 'pet' | 'sign' | 'cook' | 'wash' | 'sing' | 'mouse-orbit' | 'sweep' | 'whoosh' | 'murmur' | 'case-eat';
export type Side = 'left' | 'right';
export type Motion = { id: string; edge?: Side; leaves?: true; farewell?: string };
export type Result = { text: string; changed: boolean; reaction?: string; effect?: Effect; prop?: Def; toyId?: string; motion?: Motion; cafeMotions?: Motion[] };
const okay = (text: string, reaction?: string, effect?: Effect, prop?: Def): Result => ({ text, changed: true, reaction, effect, prop });
const no = (text = invalid): Result => ({ text, changed: false });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const WALK_ROUTE_EDGE = 8;

export function walkLevel(ella: Entity): WalkLevel {
  return ella.parent === 'platform' || (!ella.parent && ella.room !== 'away' && ella.y === walkRooms[ella.room].back.y) ? 'back' : 'front';
}

export const stageSeatX = (stage: Entity, index: number) => stage.x - 16 + index * 8;

function walkOrigin(game: Game, ella: Entity) {
  const stage = ella.parent === 'platform' && find(game, 'platform');
  return stage ? stageSeatX(stage, children(game, stage.id, 'seat').indexOf(ella)) : ella.x;
}

function placeOnWalk(ella: Entity, level: WalkLevel, x: number) {
  ella.x = x;
  ella.y = level === 'front' || ella.room === 'away' ? floorWalk.y : walkRooms[ella.room].back.y;
}

function backSpan(room: Room, x: number) {
  return walkRooms[room].back.spans.find(span => span.left <= x && x <= span.right);
}

const roomIndex = (room: Entity['room']) => rooms.findIndex(entry => entry.id === room);
const sideStep = (side: Side) => side === 'left' ? -1 : 1;
export const neighborRoom = (room: Room, side: Side) => rooms[roomIndex(room) + sideStep(side)];

export function followRoute(game: Game, side: Side, selected?: string) {
  const neighbor = neighborRoom(game.room, side);
  if (!neighbor) return false;
  const item = selected ? find(game, selected) : undefined;
  if (item && item.id !== 'ella' && canMove(item) && item.room === game.room && !characters.has(itemKind(item))) {
    if (item.parent !== 'ella' || item.link !== 'carry') transfer(game, item.id, neighbor.id);
  }
  enterRoom(game, neighbor.id, side === 'left' ? floorWalk.right : floorWalk.left);
  return true;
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

export function walk(game: Game, distance: number, selected?: string, routeFromBack = false) {
  const ella = find(game, 'ella')!;
  const level = walkLevel(ella);
  const origin = walkOrigin(game, ella);
  const lane = level === 'front' ? floorWalk : backSpan(ella.room, origin);
  if (!lane) return false;
  const x = origin + distance;
  const side = x < lane.left ? 'left' : x > lane.right ? 'right' : undefined;
  if (side && (level === 'front' || routeFromBack) && followRoute(game, side, selected)) return true;
  const nextX = clamp(x, lane.left, lane.right);
  if (!ella.parent && !ella.pose && nextX === ella.x) return false;
  detach(ella);
  placeOnWalk(ella, level, nextX);
  return true;
}

export function walkTo(game: Game, x: number, selected?: string) {
  if (!Number.isFinite(x) || x < 0 || x > 100) return false;
  const side = x <= WALK_ROUTE_EDGE ? 'left' : x >= 100 - WALK_ROUTE_EDGE ? 'right' : undefined;
  if (side && followRoute(game, side, selected)) return true;
  const ella = find(game, 'ella')!;
  return walk(game, x - walkOrigin(game, ella), selected);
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
  if (ella.room === 'home' && game.room === 'home') {
    if (ella.parent === 'bed') return {target:'bed',label:'Univalinnat',markerX:36};
    if (ella.pose === 'read') return {target:'home-book',label:'Käännä sivua',markerX:45};
    if (ella.pose === 'swing') return {target:'home-rings',label:'Lopeta keinuminen',markerX:78};
  }
  if (ella.parent || ella.room !== game.room) return;
  const level = walkLevel(ella);
  return walkRooms[ella.room].actions
    .filter(action => action.level === level && find(game, action.target))
    .filter(action => game.room !== 'cafe' || !cafePlaces.some(place => place.chair === action.target) ||
      !children(game,action.target,'seat').length)
    .map(action => ({ ...action, distance: Math.abs(ella.x - (action.x ?? find(game, action.target)!.x)) }))
    .filter(action => action.distance <= (action.reach ?? 7))
    .sort((left, right) => left.distance - right.distance)[0];
}

export function useNearbyAction(game: Game, target: string): Result {
  if (nearbyAction(game)?.target !== target) return no('Kävele ensin lähemmäs.');
  return useRoomAction(game, target);
}

export function useRoomAction(game: Game, target: string): Result {
  if (game.room === 'home' && (target === 'bed' || target === 'home-book' || target === 'home-mat' || target === 'home-rings')) {
    return playAtHome(game,target);
  }
  const item = find(game, target);
  if (!item || item.room !== game.room) return no();
  if (item.def === 'gift') return tap(game,item);
  return drop(game, 'ella', item.x, item.y, target);
}

export function transfer(game: Game, id: string, room: Room): Result {
  const item = find(game, id);
  if (!item || !canMove(item)) return no();
  detach(item);
  endCafeVisit(game,id);
  updateRoom(game, item, room);
  const slots = [[15,75],[24,87],[35,75],[47,78],[57,66],[66,79],[75,86],[87,78]];
  const neighbors = game.entities.filter(other => other !== item && other.room === room && canMove(other) && !other.parent);
  const clearance = ([x,y]: number[]) => Math.min(20, ...neighbors.map(other => Math.hypot(x-other.x,(y-other.y)*.65)));
  slots.sort((left,right) => clearance(right) - clearance(left));
  [item.x,item.y] = slots[0];
  game.room = room;
  return okay(definition(item.def).name + ' saapui huoneeseen.', id);
}

const homeActivities = {
  'home-book': { pose:'read', level:'back', spots:[44,49], message:'Ella lukee kuvakirjaa.' },
  'home-mat': { pose:'handstand', level:'front', spots:[49,54,43,59], message:'Ella seisoo käsillään!' },
  'home-rings': { pose:'swing', level:'back', spots:[72,79], message:'Huu, mikä keinu!' },
} as const;

function homeSpot(game: Game, x: number, y: number, except: string) {
  return !game.entities.some(item => item.room === 'home' && item.id !== except && !item.parent &&
    characters.has(itemKind(item)) && Math.abs(item.x-x) < 5 && Math.abs(item.y-y) < 7);
}

export function stopHomePlay(game: Game, pose: HomePose, actorId = 'ella'): Result {
  const actor = find(game,actorId);
  if (!actor || itemKind(actor) !== 'person' || actor.pose !== pose) return no('');
  delete actor.pose;
  const name = definition(actor.def).name;
  return okay(pose === 'read' ? name+' sulki kirjan.' : pose === 'swing' ? name+' laskeutui lattialle.' : '',pose === 'read' ? 'home-book' : undefined);
}

export const ellaIsSleeping = (game: Game) => {
  const ella = find(game,'ella');
  return ella?.parent === 'bed' && ella.pose === 'sleep';
};

function getOutOfBed(game: Game) {
  const ella = find(game,'ella')!;
  detach(ella);
  placeOnWalk(ella,'front',homeSpot(game,34,floorWalk.y,'ella') ? 34 : 40);
}

export function wakeElla(game: Game): Result {
  if (!ellaIsSleeping(game)) return no();
  getOutOfBed(game);
  return okay('Ella heräsi. Sama päivä jatkuu.','bed');
}

export function playAtHome(game: Game, id: 'bed' | keyof typeof homeActivities, actorId = 'ella'): Result {
  const actor = find(game,actorId);
  if (!actor || itemKind(actor) !== 'person' || actor.room !== 'home' || game.room !== 'home') return no();
  if (id === 'bed') return drop(game,actor.id,0,0,'bed');
  const activity = homeActivities[id];
  if (actor.pose === 'read' && id === 'home-book') {
    game.bookPage = (game.bookPage + 1) % 3;
    return okay(definition(actor.def).name+' käänsi sivua. Sivu '+(game.bookPage+1)+' / 3',id);
  }
  if (actor.pose === 'swing' && id === 'home-rings') return stopHomePlay(game,'swing',actor.id);
  const otherPlayer = game.entities.find(other => other !== actor && other.room === 'home' && other.pose === activity.pose);
  if (otherPlayer) return { text:definition(otherPlayer.def).name+' käyttää jo tätä leikkipaikkaa.',changed:false,reaction:id };
  const y = activity.level === 'front' ? floorWalk.y : walkRooms.home.back.y;
  const x = activity.spots.find(spot => homeSpot(game,spot,y,actor.id));
  if (x === undefined) return { text:'Tee vähän tilaa.',changed:false,reaction:id };
  detach(actor);
  placeOnWalk(actor,activity.level,x);
  actor.pose = activity.pose;
  const message = actor.id === 'ella' ? activity.message :
    activity.pose === 'read' ? definition(actor.def).name+' lukee kuvakirjaa.' :
      activity.pose === 'handstand' ? definition(actor.def).name+' seisoo käsillään!' :
        definition(actor.def).name+' keinuu renkaissa!';
  return okay(id === 'home-book' ? message + ' Sivu '+(game.bookPage+1)+' / 3' : message,actor.id,activity.pose === 'read' ? 'murmur' : 'whoosh');
}

type Placement = { allowed: true; hint: string; apply: () => Result; slot?: number } | { allowed: false; reason: string };
const allow = (hint: string, apply: () => Result, slot?: number): Placement => ({ allowed: true, hint, apply, slot });
const reject = (reason = invalid): Placement => ({ allowed: false, reason });

export function assessDrop(game: Game, id: string, targetId?: string, x = 0, y = 0, slots?: number[]) {
  const placement = planDrop(game, id, x, y, targetId, slots);
  return placement.allowed ? { allowed: true as const, hint: placement.hint, slot: placement.slot } : placement;
}

export function drop(game: Game, id: string, x: number, y: number, targetId?: string, slots?: number[], random = Math.random): Result {
  const placement = planDrop(game, id, x, y, targetId, slots, random);
  if (!placement.allowed) return no(placement.reason);
  const result = placement.apply();
  const moved = game.cafeService.visits.find(visit => visit.guest === id);
  if (moved) {
    const chair = customerChair(find(game,id)!);
    if (chair !== moved.chair) {
      moved.chair = chair;
      if (chair) setCafeDishes(game,chair);
    }
  }
  const served = result.effect === 'serve' && game.cafeService.visits.find(visit => visit.guest === result.reaction);
  if (served) {
    if (served.chair && !game.cafeService.dirty.includes(served.chair)) game.cafeService.dirty.push(served.chair);
    if (!served.served) result.text = 'Hyvää palvelua!';
    served.served = true;
    served.remaining = CAFE_MINUTE;
  }
  return result;
}

function slotFor(game: Game, target: 'table' | 'tree' | 'worktop', item: Entity, link: Link, preferred?: number[]) {
  const occupants = children(game, target, link);
  const occupied = occupants.map((child, index) => child === item ? -1 : child.slot ?? index);
  const positions = cafeSlots[target === 'worktop' ? 'table' : target];
  return (preferred ?? positions.map((_, index) => index))
    .find(slot => !!positions[slot] && !occupied.includes(slot));
}

function isCafeFloor(x: number, y: number) {
  return x >= 0 && x <= 100 && y >= cafeFloor.top && y <= 100;
}

function putOnCafeFloor(item: Entity, x: number, y: number) {
  detach(item);
  item.x = clamp(x, cafeFloor.left, cafeFloor.right);
  item.y = clamp(y, cafeFloor.top, cafeFloor.bottom);
}

export function storageItems(game: Game, id: string) {
  return [...children(game, id, 'store'), ...children(game, id, 'display')];
}

export function takeStored(game: Game, parent: Entity, item: Entity): Result {
  if (parent.id === 'cabinet' && isHomeClothing(item.def)) return wearFromHomeCabinet(game,item);
  if (parent.id === 'fridge') {
    if (item.parent !== parent.id || item.link !== 'store') return no();
    const {x,y} = fridgePickup;
    if (game.entities.some(other => other !== item && other.room === 'kitchen' &&
        !other.parent && canMove(other) && Math.hypot(other.x-x,other.y-y) < 6)) {
      return no('Noutopaikka on varattu. Siirrä tavara sivuun tai vedä kaapista suoraan kohteeseen.');
    }
    const result = drop(game, item.id, x, y);
    if (result.changed) result.text = definition(item.def).name + ' noudettu!';
    return result;
  }
  return drop(game, item.id, Math.min(parent.x+8,92), Math.min(parent.y+13,86));
}

const kitchenFloorSpots = [54, 65, 76, 86].flatMap(row =>
  [10, 21, 32, 43, 54, 65, 76, 87].map(column => ({x:column,y:row})));
const kitchenServingSpots = [84, 92].flatMap(row =>
  [12, 25, 68, 80].map(column => ({x:column,y:row})));

function freeKitchenSpot(game: Game, item: Entity, x: number, y: number, spots = kitchenFloorSpots, clearance = 8) {
  const neighbors = game.entities.filter(other =>
    other !== item && other.room === 'kitchen' && !other.parent && canMove(other));
  return [...spots].sort((a,b) => Math.hypot(a.x-x,a.y-y) - Math.hypot(b.x-x,b.y-y))
    .find(spot => neighbors.every(other => Math.hypot(spot.x-other.x,spot.y-other.y) >= clearance));
}

export function takeKitchenInput(game: Game, item: Entity): Result {
  if (game.room !== 'kitchen' || item.room !== 'kitchen' || item.link !== 'input') return no();
  const point = freeKitchenSpot(game,item,item.x,item.y+20);
  if (!point) return no('Tee ensin tilaa lattialle.');
  const result = drop(game,item.id,point.x,point.y);
  if (result.changed) result.text = definition(item.def).name + ' otettu pois laitteesta.';
  return result;
}

function freeDisplaySlot(game: Game, except?: Entity) {
  const taken = children(game, 'counter', 'display').filter(item => item !== except).map(item => item.slot);
  const slots = cafeSlots.counter.map((_, slot) => slot).filter(slot => slot !== cafeClothSlot);
  return slots.find(slot => slot >= cafeDisplay.length && !taken.includes(slot)) ??
    slots.find(slot => !taken.includes(slot));
}

function stockCafeCloth(game: Game) {
  const [id,def,room,x,y] = cafeCloth;
  if (find(game,id)) return;
  const cloth = add(game,def,room,x,y,id);
  attach(game,cloth,find(game,'counter')!,'display');
  cloth.slot = cafeClothSlot;
}

export function operateDishwasher(game: Game, action: 'start' | 'empty'): Result {
  if (game.room !== 'cafe') return no();
  const machine = find(game,cafeDishwasher)!;
  const load = children(game,machine.id,'wash');
  if (action === 'start') {
    for (const dish of load) delete dish.dirty;
    return load.length ? okay('Astiat ovat puhtaita!','cafe-dishwasher','wash') : no('Kone on tyhjä.');
  }
  if (load.some(dish => dish.dirty)) return no('Laita pesukone ensin päälle.');
  if (!load.length) return no('Kone on tyhjä.');
  const counter = find(game,'counter')!;
  const taken = new Set(children(game,counter.id,'display').map(dish => dish.slot));
  const slots = cafeSlots.counter.map((_,slot) => slot).filter(slot => slot !== cafeClothSlot && !taken.has(slot));
  if (!slots.length) return no('Vitriinissä ei ole vapaata paikkaa.');
  const returned = load.slice(0,slots.length);
  returned.forEach((dish,index) => {
    attach(game,dish,counter,'display');
    dish.slot = slots[index];
  });
  return okay(load.length === returned.length ? 'Astiat palautettiin vitriiniin.' : 'Osa astioista odottaa vitriinissä tilaa.',machine.id,'stock');
}

function serveCafeSetting(game: Game, dish: Entity, fallback: Result): Result {
  if (dish.link !== 'setting') return fallback;
  const place = cafePlaces.find(place => place.target === dish.parent);
  const visit = place && game.cafeService.visits.find(visit => visit.chair === place.chair);
  if (!visit) return fallback;
  const placement = planDrop(game,dish.id,0,0,visit.guest);
  return placement.allowed ? placement.apply() : fallback;
}

function eatDisplay(game: Game, counter: Entity, cat: Entity) {
  let eaten = false;
  for (const item of storageItems(game, counter.id)) {
    const topping = children(game, item.id, 'topping')[0];
    if (topping) {
      remove(game, topping);
      item.dirty = true;
    } else if (item.fill) {
      delete item.fill;
      item.dirty = true;
    } else if (['food', 'catfood'].includes(itemKind(item))) {
      remove(game, item);
    } else continue;
    eaten = true;
  }
  putOnCafeFloor(cat, 89, 58);
  return okay(eaten ? 'Voi ei, kaikki herkut menivät!' : 'Ei täällä ollutkaan herkkuja!', cat.id, eaten ? 'case-eat' : 'case', cat.def);
}

function planDrop(game: Game, id: string, x: number, y: number, targetId?: string, slots?: number[], random = Math.random): Placement {
  const item = find(game, id);
  const target = targetId ? find(game, targetId) : undefined;
  if (!item || !canMove(item) || item.room !== game.room || (targetId && !target) ||
      (target && (target.room !== item.room || createsCycle(game, item, target)))) return reject();
  if (!target) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > 100 || y > 100) return reject();
    if (id === 'ella') {
      if (!isCafeFloor(x,y)) return reject('Kokeile lattiaa.');
      const back = walkRooms[item.room].back;
      const span = backSpan(item.room, x);
      const level = span && Math.abs(y-back.y) < Math.abs(y-floorWalk.y) ? 'back' : 'front';
      return allow('Siirrä Ella lattialle', () => {
        detach(item);
        placeOnWalk(item,level,clamp(x,floorWalk.left,floorWalk.right));
        return okay('Ella siirtyi.',item.id,'land');
      });
    }
    if (game.room === 'cafe' || game.room === 'kitchen') {
      if (!isCafeFloor(x, y)) return reject('Kokeile lattiaa.');
      return allow('Laske lattialle', () => {
        putOnCafeFloor(item, x, y);
        return okay('Paikallaan!', item.id, 'land');
      });
    }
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
  const cafe = game.room === 'cafe';
  const kitchen = game.room === 'kitchen';
  if (game.room === 'home' && source === 'person' &&
      (target.id === 'home-book' || target.id === 'home-mat' || target.id === 'home-rings')) {
    const activityId = target.id as keyof typeof homeActivities;
    const activity = homeActivities[activityId];
    if (item.pose !== activity.pose && game.entities.some(other => other !== item &&
        other.room === 'home' && other.pose === activity.pose)) return reject('Leikkipaikka on varattu.');
    const y = activity.level === 'front' ? floorWalk.y : walkRooms.home.back.y;
    if (!activity.spots.some(spot => homeSpot(game,spot,y,item.id))) return reject('Tee vähän tilaa.');
    return allow('Käytä '+name.toLowerCase(), () => playAtHome(game,activityId,item.id));
  }
  if (cafe && target.id === 'cafe-entrance') {
    if (!canSayGoodbye(game,item)) return reject();
    return allow('Heippa · Kahvilan ovi', () => {
      const farewell = sayGoodbye(game,item.id,'right');
      return {...farewell,motion:undefined,cafeMotions:farewell.motion ? [farewell.motion] : []};
    });
  }
  if (cafe && target.id === cafeDishwasher) {
    if (definition(item.def).kind !== 'dish') return reject('Koneeseen sopivat pelin astiat.');
    return allow('Laita astianpesukoneeseen', () => {
      for (const topping of children(game,item.id,'topping')) remove(game,topping);
      delete item.fill;
      attach(game,item,target,'wash');
      return okay('Astia on pesukoneessa!',target.id,'land');
    });
  }
  const place = cafe && cafePlaces.find(place => place.target === target.id);
  if (place) {
    const dirty = game.cafeService.dirty.includes(place.chair);
    if (dirty && item.def === 'cloth') return allow('Pyyhi murut', () => {
      game.cafeService.dirty = game.cafeService.dirty.filter(chair => chair !== place.chair);
      if (item.id === cafeCloth[0]) {
        attach(game,item,find(game,'counter')!,'display');
        item.slot = cafeClothSlot;
      }
      return okay('Pöytä on puhdas!',target.id,'sweep');
    });
    const visit = game.cafeService.visits.find(visit => visit.chair === place.chair);
    if (visit && definition(serving(game,item)).kind === 'food') {
      return planDrop(game,id,x,y,visit.guest);
    }
    return reject(dirty ? 'Pöytä kaipaa siivousta' : 'Tarjoa asiakkaalle syötävää tai juotavaa.');
  }
  if (cafe && target.id === 'door' && characters.has(source)) {
    return allow('Käy WC:ssä', () => {
      const {x,y} = cafeWcReturn;
      putOnCafeFloor(item, source === 'cat' ? x+7 : x, source === 'cat' ? y+6 : y);
      return okay('WC-käynti tehty!', target.id, 'wc', item.def);
    });
  }
  if (cafe && target.id === 'counter' && source === 'cat') {
    return allow('Hyppää vitriiniin', () => eatDisplay(game, target, item));
  }
  if (cafe && (item.def === 'cake' || item.def === 'muffin') && target.def === 'plate') {
    if (target.dirty) return reject('Pese lautanen ensin.');
    if (target.fill || children(game, target.id, 'topping').length) return reject('Lautasella on jo herkku.');
    const label = item.def === 'cake' ? 'Kakku' : 'Muffinssi';
    return allow('Laita ' + label.toLowerCase() + ' lautaselle', () => {
      attach(game, item, target, 'topping');
      return serveCafeSetting(game,target,okay(label + ' lautasella!', target.id, 'land'));
    });
  }
  const pair = fillingPair(item, target);
  if (pair) {
    const { supply, vessel, fill } = pair;
    if (vessel.dirty) return reject('Pese kuppi ennen täyttämistä.');
    if (vessel.fill || vessel.def === 'coffee' || vessel.def === 'catfood') return reject('Kuppi on jo täynnä.');
    if (vessel.link === 'input') return reject('Ota astia laitteesta ennen täyttämistä.');
    const coffee = fill === 'coffee';
    return allow(coffee ? 'Kaada kahvia' : 'Täytä ruokakuppi', () => {
      vessel.fill = fill;
      if (!coffee) remove(game, supply);
      else if (cafe && !find(game,'spill')) {
        const roll = random();
        if (roll < .30) {
          const [, , , bowlX,bowlY] = cafeFloorBowl;
          add(game,'spill','cafe',bowlX + (roll < .15 ? -8 : 8),bowlY,'spill');
        }
      }
      return serveCafeSetting(game,vessel,okay(coffee ? 'Muki täynnä!' : 'Ruoka on valmista!', vessel.id, coffee ? 'pour' : 'feed', supply.def));
    });
  }
  const meal = serving(game, item);
  const mealKind = definition(meal).kind;
  if (cafe && source === 'cat' && !target.parent &&
      definition(serving(game, target)).kind === 'catfood') {
    return allow('Syö ruokakupilta', () => {
      putOnCafeFloor(item, target.x - 6, target.y + 2);
      if (target.def === 'catfood') target.def = 'bowl';
      delete target.fill;
      target.dirty = true;
      return okay('Rouskis!', item.id, 'serve', 'catfood');
    });
  }
  if ((dest === 'cat' && (mealKind === 'catfood' || meal === 'cookies' || (cafe && meal === 'cake'))) ||
      (dest === 'person' && mealKind === 'food')) {
    return allow(dest === 'cat' ? (meal === 'cookies' ? 'Tarjoa tähtikeksi' : 'Ruoki kissa') : 'Tarjoile herkku', () => {
      const dish = definition(meal).dish;
      const topping = children(game, item.id, 'topping')[0];
      const plate = item.link === 'topping' ? find(game, item.parent!) : undefined;
      if (plate) {
        remove(game, item);
        plate.dirty = true;
        return okay(meal === 'cake' ? 'Nam, kakkua!' : 'Nam, muffinssia!', target.id, 'serve', meal);
      }
      if (topping || item.fill) {
        if (topping) remove(game, topping);
        const drink = item.fill !== undefined && !['catfood','cookies'].includes(item.fill);
        delete item.fill;
        item.dirty = true;
        if (item.link === 'output' || (drink && item.link !== 'setting' && !['table','worktop'].includes(item.parent ?? ''))) {
          if (cafe || kitchen) putOnCafeFloor(item, target.x + 8, target.y + 7);
          else {
            detach(item);
            item.x = clamp(target.x + 8, 8, 94);
            item.y = clamp(target.y + 7, 18, 87);
          }
        }
        const text = drink ? 'Hörps!' : meal === 'cookies' ? (dest === 'cat' ? name + ' rouskutti tähtikeksiä!' : 'Nam, tähtikeksejä!')
          : topping ? (meal === 'cake' ? 'Nam, kakkua!' : 'Nam, muffinssia!') : 'Rouskis!';
        return okay(text, target.id, 'serve', meal);
      }
      if (dish && dish in catalog) {
        const keepTable = cafe && item.parent === 'table' && meal === 'coffee';
        if (!keepTable) {
          detach(item);
          item.x = clamp(target.x + 8, 8, 94);
          item.y = clamp(target.y + 7, cafe ? cafeFloor.top : 18, 87);
        }
        item.def = dish as Def;
        item.dirty = true;
      } else remove(game, item);
      if (meal === 'cookies' && dest === 'cat') return okay(name + ' rouskutti tähtikeksiä!', target.id, 'serve', meal);
      if (cafe) return okay(meal === 'coffee' ? 'Hörps!' : meal === 'cake' ? 'Nam, kakkua!' :
        dest === 'cat' ? 'Rouskis! ' + name + ' maiskuttelee.' : 'Nam, kiitos!', target.id, 'serve', meal);
      return okay(dest === 'cat' ? name + ' maiskuttelee tyytyväisenä!' : name + ' sanoo: Nam, kiitos!', target.id, 'serve', meal);
    });
  }
  if (kitchen && dest === 'cat' && mealKind === 'food') return reject('Kissalle voi tarjota tähtikeksejä tai kissanruokaa.');
  if (kitchen && dest === 'person' && ['dish','dirty'].includes(source)) {
    return reject(item.dirty ? 'Pese astia ensin.' : 'Tarjoa valmis herkku tai lasillinen vettä.');
  }
  if (item.def === 'mic' && dest === 'cat') {
    if (children(game,target.id,'carry').some(child => child !== item)) return reject('Kissan tassut ovat jo täynnä.');
    return allow('Anna mikrofoni kissalle', () => {
      attach(game,item,target,'carry');
      return okay(name + ' laulaa! Miau, miau! ♪',target.id,'sing');
    });
  }
  if (source === 'toy' && dest === 'cat') {
    return allow('Leiki kissan kanssa', () => {
      if (target.pose !== 'sleep' || !cafe) target.pose = 'play';
      if (item.def === 'mouse') {
        const perch = target.parent ? find(game,target.parent) : undefined;
        const x = perch?.id === 'platform' ? stageSeatX(perch,children(game,perch.id,'seat').indexOf(target)) : perch?.x ?? target.x;
        const y = perch?.y ?? target.y;
        putOnCafeFloor(item,x + (x > 80 ? -9 : 9),y+5);
        return {...okay(name + (kitchen ? ' nappasi lelun!' : ' nappasi hiiren!'),target.id,'mouse-orbit'),toyId:item.id};
      }
      return kitchen ? okay(name + ' nappasi lelun!', target.id, 'yarn', item.def)
        : cafe && item.def === 'yarn' ? okay('Nappasin kerän!', target.id, 'yarn', 'yarn')
        : okay(name + ' innostui leikkimään!', target.id, 'yarn');
    });
  }
  if (isCostume(source) && dest === 'person' && (source !== 'outfit' || (target.id === 'ella' && game.room === 'stage'))) {
    if (target.id !== 'ella') return reject('Tämä asuste sopii Ellalle.');
    return allow('Pue ' + definition(item.def).name.toLowerCase(), () => {
      if (item !== wornCostume(game,source)) returnCostume(game,source);
      attach(game,item,target,'wear');
      return okay('Ellalla on nyt ' + definition(item.def).name.toLowerCase() + '!',target.id);
    });
  }
  if (source === 'outfit' && dest === 'person') {
    return allow('Vaihda asu', () => {
      if (target.id === 'ella' && wornCostume(game,'outfit')) returnCostume(game,'outfit');
      const next = item.def;
      const previous = target.outfit ?? 'casual';
      item.def = target.id === 'ella' && isHomeClothing(previous) ? 'casual' : previous;
      detach(item);
      item.x = clamp(target.x - 9, 7, 93);
      item.y = clamp(target.y + 5, 15, 89);
      target.outfit = next;
      return okay(name + ' vaihtoi asun!', target.id);
    });
  }
  if (dest === 'device') {
    const recipe = recipes.find(entry => entry.device === target.def)!;
    const needed = [...recipe.ingredients, recipe.vessel];
    if (!needed.includes(item.def)) {
      return reject(name + ' tarvitsee nämä: ' + needed.map(def => definition(def).name.toLowerCase()).join(', ') + '.');
    }
    if (item.dirty || item.fill || children(game, item.id, 'topping').length) {
      return reject(item.dirty ? 'Pese astia ensin.' : 'Valitse tyhjä astia.');
    }
    const ingredient = definition(item.def).name;
    if (children(game, target.id, 'input').some(child => child.def === item.def)) {
      return reject(ingredient + ' on jo lisätty.');
    }
    return allow('Lisää ' + ingredient.toLowerCase(), () => {
      attach(game, item, target, 'input');
      return okay(ingredient + ' paikallaan!', item.id, 'land');
    });
  }
  if (dest === 'sink') {
    if (kitchen && source === 'person') {
      return allow('Pese kädet', () => {
        detach(item);
        placeOnWalk(item,'back',target.x);
        item.pose = 'wash';
        addKitchenObject(game,kitchenPaper);
        return okay(definition(item.def).name+' pesi kätensä!', target.id, 'wash');
      });
    }
    if (kitchen && item.def === 'glass' && !item.dirty && !item.fill) {
      return allow('Täytä vedellä', () => {
        item.fill = 'water';
        if (item.link === 'input' || item.link === 'store' || item.link === 'display') {
          putOnCafeFloor(item, target.x, target.y + 13);
        }
        addKitchenObject(game,kitchenSpill);
        return okay('Lasi täynnä vettä!', item.id, 'pour', 'glass');
      });
    }
    if (source !== 'dirty') return reject('Altaalle sopii likainen astia tai tyhjä lasi.');
    return allow('Pese ' + definition(item.def).name.toLowerCase(), () => {
      delete item.dirty;
      detach(item);
      item.x = target.x;
      item.y = clamp(target.y + 13, 15, 89);
      return okay('Puhdasta tuli!', item.id, 'wash');
    });
  }
  const crumbs = target.id === 'worktop' ? find(game,kitchenCrumbs[0]) : target.id === kitchenCrumbs[0] ? target : undefined;
  if (kitchen && crumbs && cleaningTool(item.def)) {
    if (item.def !== 'cloth') return reject('Pyyhi työtason murut siivousliinalla.');
    return allow('Pyyhi murut', () => {
      remove(game,crumbs);
      returnCleaningTool(item);
      return okay('Työtaso puhdas!', 'worktop', 'sweep');
    });
  }
  if (kitchen && target.id === kitchenSpill[0] && cleaningTool(item.def)) {
    if (item.def !== 'mop') return reject('Kuivaa lattialätäkkö mopilla.');
    return allow('Kuivaa lätäkkö', () => {
      remove(game,target);
      returnCleaningTool(item);
      return okay('Lattia kuiva!', item.id, 'sweep');
    });
  }
  if (dest === 'mess' && cleaningTool(item.def)) {
    return allow('Pyyhi sotku', () => {
      remove(game, target);
      if (kitchen) returnCleaningTool(item);
      return okay('Tahra katosi. Siistiä!', item.id, 'sweep');
    });
  }
  if (dest === 'bin') {
    if (source !== 'trash') return reject('Roskiin kuuluvat vain paperiroskat.');
    return allow('Heitä paperi roskiin', () => {
      remove(game, item);
      return okay('Paperi meni roskiin!', target.id, 'land');
    });
  }
  if (dest === 'bath' && source === 'person') {
    const alreadyWashing = game.entities.some(other => other !== item && other.room === 'home' && other.pose === 'wash' &&
      Math.abs(other.x-target.x) < 6);
    if (alreadyWashing) return reject('Pesunurkkaus on varattu.');
    return allow('Peseydy', () => {
      detach(item);
      placeOnWalk(item,'back',target.x);
      item.pose = 'wash';
      return okay(definition(item.def).name+' peseytyi. Kuplia!', target.id,'wash');
    });
  }
  if ((item.def === 'toothpaste' && target.def === 'brush') || (item.def === 'brush' && target.def === 'toothpaste')) {
    return allow('Laita tahnaa harjaan', () => {
      const brush = item.def === 'brush' ? item : target;
      brush.pasted = true;
      return okay('Tahnaa harjassa!',brush.id,'land');
    });
  }
  if (dest === 'person' && source === 'tool' && item.def === 'brush' && (game.room === 'home' || target.id === 'ella')) {
    if (children(game,target.id,'carry').some(child => child !== item)) return reject(definition(target.def).name+' käsi on varattu.');
    return allow('Pese '+definition(target.def).name+'n hampaat', () => {
      attach(game,item,target,'carry');
      delete item.pasted;
      target.pose = 'teeth';
      const paste = find(game,'toothpaste')!;
      detach(paste);
      updateRoom(game,paste,'home');
      Object.assign(paste,toothpasteHome);
      return okay(definition(target.def).name+'n hampaat kiiltävät!',target.id,'wash');
    });
  }
  const seat = (source === 'person' && (dest === 'seat' || dest === 'bed' || dest === 'stage')) ||
    (source === 'cat' && (dest === 'bed' || dest === 'petbed' || dest === 'tree' || dest === 'stage'));
  if (seat) {
    const dirtyChair = cafePlaces.find(place => place.chair === target.id)?.chair;
    if (dirtyChair && game.cafeService.dirty.includes(dirtyChair) && item.parent !== target.id) {
      return reject('Pöytä kaipaa siivousta');
    }
    const tree = cafe && target.id === 'tree';
    const seatSlot = tree ? slotFor(game, 'tree', item, 'seat', slots) : undefined;
    if (tree ? seatSlot === undefined : children(game, target.id, 'seat').filter(child => child !== item).length >= (dest === 'stage' ? 5 : 1)) {
      return reject(dest === 'stage' ? 'Lava on täynnä. Siirrä ensin yksi hahmo pois lavalta.' :
        dest === 'bed' ? 'Sänky on varattu.' : 'Paikka on jo varattu.');
    }
    const sleeping = dest === 'bed' || dest === 'petbed';
    const hint = sleeping ? 'Nukkumaan' : dest === 'stage' ? 'Esiintymään' : dest === 'tree' ? 'Kiipeämään' : 'Istumaan';
    return allow(hint + ' · ' + name, () => {
      attach(game, item, target, 'seat');
      item.pose = sleeping ? 'sleep' : 'sit';
      if (tree) {
        item.slot = seatSlot;
        return okay(definition(item.def).name + ' kiipesi puuhun!', item.id, 'climb');
      }
      if (cafe) return okay(sleeping ? 'Hyvää yötä!' : 'Istumaan!', item.id, sleeping ? 'sleep' : 'land');
      if (dest === 'bed' && item.def === 'ella') {
        if (game.cafeOpen) closeCafe(game);
        return okay('Hyvää yötä, Ella! Sängystä löydät univalinnat.', item.id, 'sleep');
      }
      return okay(dest === 'stage' ? definition(item.def).name + ' on valmiina esitykseen!' : name + ' sai oman paikan.', item.id, sleeping ? 'sleep' : undefined);
    }, seatSlot);
  }
  if (dest === 'storage' && !characters.has(source)) {
    if (target.id === 'stage-bar') return reject('Baaritiskiltä saa vettä.');
    if (target.id === 'pantry') return reject('Ota tarvikkeet hyllyltä. Omille tavaroille on jääkaappi ja työtaso.');
    if (target.id === 'fridge' && cleaningTool(item.def)) {
      return reject('Siivousvälineen paikka on altaan yläpuolella.');
    }
    if (target.id === 'counter') {
      const slot = item.id === cafeCloth[0] ? cafeClothSlot
        : item.link === 'display' && item.parent === target.id ? item.slot : freeDisplaySlot(game);
      if (slot === undefined) return reject('Vitriini on täynnä.');
      return allow('Laita vitriiniin', () => {
        attach(game, item, target, 'display');
        item.slot = slot;
        return okay(definition(item.def).name + ' vitriinissä.', item.id, 'land');
      });
    }
    const counted = children(game,target.id,'store').filter(child =>
      child !== item && (target.id !== 'rack' || !isCostume(itemKind(child))) &&
      (target.id !== 'cabinet' || !isHomeClothing(child.def)));
    if (!(target.id === 'rack' && isCostume(source)) && counted.length >= 6) return reject('Säilytyspaikka on täynnä.');
    return allow('Laita talteen · ' + name, () => {
      attach(game, item, target, 'store');
      return okay('Tallessa kaapissa. Napauta kalustetta noutaaksesi.', target.id, kitchen ? 'land' : undefined);
    });
  }
  if (dest === 'table' && !characters.has(source)) {
    const isWorktop = target.id === 'worktop';
    const tableSlot = slotFor(game, isWorktop ? 'worktop' : 'table', item, 'surface', slots);
    if (tableSlot === undefined) return reject(isWorktop ? 'Työtaso on täynnä.' : 'Pöytä on täynnä.');
    const place = isWorktop ? 'työtasolle' : 'pöydälle';
    return allow('Laita ' + place, () => {
      attach(game, item, target, 'surface');
      item.slot = tableSlot;
      return okay(definition(item.def).name + (isWorktop ? ' työtasolla!' : ' pöydällä!'), item.id, 'land');
    }, tableSlot);
  }
  if (dest === 'person' && source !== 'person' && !['ingredient','catfood','food'].includes(mealKind)) {
    if (children(game, target.id, 'carry').some(child => child !== item)) return reject('Sylissä on jo tavara tai kissa.');
    return allow(source === 'cat' ? 'Kissa syliin' : 'Tavara mukaan', () => {
      attach(game, item, target, 'carry');
      return okay(source === 'cat' ? name + ' sai kissan syliin!' : name + ' otti tavaran mukaan.', item.id);
    });
  }
  return reject();
}

export function recipeState(game: Game, device: Entity) {
  const recipe = recipes.find(entry => entry.device === device.def);
  if (!recipe) return;
  const inputs = children(game, device.id, 'input');
  const missing = [...recipe.ingredients, recipe.vessel].filter(def => !inputs.some(item =>
    item.def === def && !item.dirty && !item.fill && !children(game, item.id, 'topping').length));
  const output = children(game, device.id, 'output')[0];
  return { recipe, inputs, missing, output };
}

export function recipeSupply(game: Game, def: Def) {
  const available = game.entities.filter(item => item.room === 'kitchen' && item.def === def &&
    !item.dirty && !item.fill && !children(game,item.id,'topping').length);
  return available.find(item => item.parent === 'pantry') ??
    available.find(item => !item.parent || item.link === 'surface');
}

function placeKitchenMeal(game: Game, vessel: Entity, device: Entity) {
  const worktop = find(game,'worktop')!;
  const slot = slotFor(game,'worktop',vessel,'surface',[1,2,3,0]);
  if (slot !== undefined) {
    attach(game,vessel,worktop,'surface');
    vessel.slot = slot;
    return true;
  }
  const spot = freeKitchenSpot(game,vessel,device.x,92,kitchenServingSpots,12);
  if (!spot) return false;
  putOnCafeFloor(vessel,spot.x,spot.y);
  return true;
}

export function cook(game: Game, device: Entity): Result {
  const state = recipeState(game, device);
  if (!state || device.room !== game.room || find(game, device.id) !== device) return no();
  if (state.output) return no('Ota valmis annos ensin.');
  if (state.missing.length) {
    return no('Tarvitset vielä ' + state.missing.map(def => definition(def).name.toLowerCase()).join(' ja ') + '.');
  }
  const vessel = state.inputs.find(item => item.def === state.recipe.vessel)!;
  if (!placeKitchenMeal(game,vessel,device)) return no('Tee ensin tilaa työtasolle tai lattialle.');
  for (const input of state.inputs) {
    if (input !== vessel) remove(game, input);
  }
  vessel.fill = state.recipe.output;
  if (state.recipe.output === 'cookies') addKitchenObject(game,kitchenCrumbs);
  return okay('Valmis!', vessel.id, 'cook');
}

function stockKitchen(game: Game, initial = false) {
  const shelf = find(game,'pantry')!;
  const fridge = find(game,'fridge')!;
  let added = 0;
  kitchenFridgeStock.forEach(def => {
    if (children(game,fridge.id,'store').some(item => item.def === def)) return;
    const existing = initial ? find(game,def) : undefined;
    const item = existing ?? add(game,def,'kitchen',fridge.x,fridge.y);
    attach(game,item,fridge,'store');
    added++;
  });
  const occupied = children(game,shelf.id,'display');
  kitchenDisplay.forEach((def, slot) => {
    if (occupied.some(item => item.def === def)) return;
    const existing = initial ? find(game,def) : undefined;
    const item = existing ?? add(game,def,'kitchen',shelf.x,shelf.y,initial ? 'kitchen-' + def : undefined);
    attach(game,item,shelf,'display');
    item.slot = slot;
    added++;
  });
  return added > 0;
}

export function restock(game: Game): Result {
  if (game.room === 'kitchen') {
    return stockKitchen(game) ? okay('Tarvikkeet jääkaapissa ja hyllyllä!', 'pantry', 'stock') : no('Tarvikkeet ovat jo esillä.');
  }
  if (game.room === 'cafe') {
    const counter = find(game, 'counter')!;
    const occupied = children(game, counter.id, 'display');
    let added = false;
    cafeDisplay.forEach((def, slot) => {
      if (occupied.some(item => item.slot === slot) || (def === 'pot' && game.entities.some(item =>
        item.room === 'cafe' && item.def === 'pot'))) return;
      const item = add(game, def, 'cafe', counter.x, counter.y, find(game, def) ? undefined : def);
      attach(game, item, counter, 'display');
      item.slot = slot;
      added = true;
    });
    return added ? okay('Vitriini täynnä herkkuja!', counter.id, 'stock') : no('Valikoima on jo esillä.');
  }
  if (game.room !== 'stage') return no();
  if (game.entities.some(item => item.def === 'water' && item.room === 'stage' && !item.parent)) {
    return no('Baaritiskillä on jo vettä.');
  }
  const bar = find(game,'stage-bar')!;
  add(game,'water','stage',bar.x,bar.y-2);
  return okay('Baaritiskillä on vettä!',bar.id,'stock');
}

const isVisitor = (item: Entity) => item.id !== 'ella' && characters.has(itemKind(item));
export const visitors = (game: Game) => game.entities.filter(isVisitor);

function chooseRoaming(game: Game, item: Entity) {
  const local = visitors(game).filter(other => other !== item && other.room === item.room && other.roam !== undefined);
  const moving = local.filter(other => other.roam !== 0).length;
  item.roam = moving * 2 > local.length ? 0 : item.x > 50 ? -1 : 1;
}

function initializeRoaming(game: Game) {
  for (const item of visitors(game)) {
    if (item.room !== 'away' && item.roam === undefined) chooseRoaming(game,item);
  }
}
export const canSayGoodbye = (game: Game, item: Entity | undefined) =>
  !!item && item.room === game.room && item.id !== 'ella' && characters.has(itemKind(item));

function visitPoint(game: Game, item: Entity, room: Room, side: Side) {
  const edgeX = (x: number) => side === 'left' ? x : 100-x;
  const preferred = [87,92,79].flatMap(y => [18,28,37,44].map(x => [edgeX(x),y] as const));
  const openFloor = [90,78,94,83,70,64,58].flatMap(y =>
    Array.from({length:floorWalk.right-floorWalk.left+1},(_,index) => [edgeX(index+floorWalk.left),y] as const));
  const occupants = game.entities.filter(other => other !== item && other.room === room &&
    ((!other.parent && canMove(other)) || other.link === 'seat')).map(other => ({
    x: other.x, y: other.y, character: characters.has(itemKind(other)),
  }));
  let best: readonly [number,number] | undefined;
  let bestClearance = 0;
  for (const point of [...preferred,...openFloor]) {
    const [x,y] = point;
    const clearance = Math.min(...occupants.map(other =>
      Math.max(Math.abs(x-other.x)/(other.character ? 15 : 8),
        Math.abs(y-other.y)/(other.character ? 14 : 7))));
    if (clearance >= 1) return point;
    if (clearance > bestClearance) {
      best = point;
      bestClearance = clearance;
    }
  }
  return best;
}

function moveVisitor(game: Game, item: Entity, room: Entity['room'], point: readonly [number,number] = [item.x,item.y]) {
  detach(item);
  endCafeVisit(game,item.id);
  [item.x,item.y] = point;
  updateRoom(game,item,room);
}

export function invite(game: Game, id: string): Result {
  const item = visitors(game).find(visitor => visitor.id === id);
  if (!item) return no();
  if (item.room === game.room) return no(definition(item.def).name + ' on jo täällä.');
  const side = item.room !== 'away' && roomIndex(item.room) < roomIndex(game.room) ? 'left' : 'right';
  const point = visitPoint(game,item,game.room,side);
  if (!point) return no('Huoneessa ei ole vapaata paikkaa.');
  moveVisitor(game,item,game.room,point);
  return { ...okay(definition(item.def).name + ' saapui!'), motion: {id:item.id,edge:side} };
}

export function sayGoodbye(game: Game, id: string, side: Side): Result {
  const item = find(game,id);
  const neighbor = neighborRoom(game.room,side);
  if (!canSayGoodbye(game,item) || !item || !neighbor) return no();
  moveVisitor(game,item,'away');
  return { ...okay(definition(item.def).name+' sanoo Ellalle: Hei!'), motion: {id,edge:side,leaves:true} };
}

const freeVisitor = (item: Entity) => !item.parent &&
  !['sit','sleep','wash','teeth','read','handstand','swing'].includes(item.pose ?? '');

export function roamVisitors(game: Game, elapsedMs: number) {
  const {left,right} = floorWalk;
  const distance = (right-left) * elapsedMs / 30_000;
  const moved: Entity[] = [];
  if (!(distance > 0) || !Number.isFinite(distance)) return moved;
  for (const item of visitors(game)) {
    if (item.room !== game.room || !item.roam || !freeVisitor(item)) continue;
    const lane = clamp(item.y,86,floorWalk.y);
    if (item.y !== lane) {
      item.y += clamp(lane-item.y,-distance,distance);
    } else {
      const edge = item.roam < 0 ? left : right;
      item.x = clamp(item.x + distance * item.roam,left,right);
      if (item.x === edge) item.roam = item.roam === -1 ? 1 : -1;
    }
    moved.push(item);
  }
  return moved;
}

const cafeResident = (item: Entity) => item.id === 'mango' || item.id === 'noki';

function endCafeVisit(game: Game, id: string) {
  game.cafeService.visits = game.cafeService.visits.filter(visit => visit.guest !== id);
}

function customerChair(guest: Entity) {
  if (guest.link !== 'seat' || guest.pose !== 'sit') return;
  return cafePlaces.find(place => place.chair === guest.parent)?.chair;
}

function leaveCafe(game: Game, guest: Entity) {
  for (const cat of children(game,guest.id,'carry').filter(cafeResident)) {
    putOnCafeFloor(cat,guest.x + 8,guest.y + 12);
  }
  moveVisitor(game,guest,'away');
}

function closeCafe(game: Game): Result {
  game.cafeOpen = false;
  game.cafeService.next = CAFE_MINUTE;
  const motions: Motion[] = [];
  for (const guest of visitors(game).filter(item => item.room === 'cafe' && !cafeResident(item))) {
    if (guest.room !== 'cafe') continue;
    leaveCafe(game,guest);
    motions.push({id:guest.id,edge:'right',leaves:true});
  }
  return {...okay('Kahvila suljettiin. Leikki jatkuu.','cafe-entrance','sign'),cafeMotions:motions};
}

function setCafeDishes(game: Game, chair: CafeChair) {
  const place = cafePlaces.find(place => place.chair === chair)!;
  const tablePlace = find(game,place.target)!;
  const seat = find(game,chair)!;
  const dishes = children(game,place.target,'setting');
  cafeDishes.forEach((def,slot) => {
    const previous = dishes.find(dish => dish.slot === slot);
    if (previous && !previous.dirty && serving(game,previous) === previous.def) return;
    if (previous) putOnCafeFloor(previous,seat.x + (slot === 0 ? -5 : 5),seat.y + 13);
    const dish = add(game,def,'cafe',tablePlace.x,tablePlace.y);
    attach(game,dish,tablePlace,'setting');
    dish.slot = slot;
  });
}

function seatCafeGuest(game: Game, departing: Set<string>): Result {
  const service = game.cafeService;
  const empty = cafePlaces.filter(({ chair }) => children(game,chair,'seat').length === 0);
  const place = empty.find(({ chair }) => !service.dirty.includes(chair));
  if (!place) return empty.length ? okay('Pöytä kaipaa siivousta','table') : no('');
  const friends = visitors(game).filter(item => itemKind(item) === 'person');
  for (let offset = 0; offset < friends.length; offset++) {
    const index = (service.nextGuest + offset) % friends.length;
    const guest = friends[index];
    if (guest.room !== 'away' || departing.has(guest.id)) continue;
    attach(game,guest,find(game,place.chair)!,'seat');
    guest.pose = 'sit';
    setCafeDishes(game,place.chair);
    service.visits.push({guest:guest.id,chair:place.chair,remaining:CAFE_MINUTE,served:false});
    service.nextGuest = (index+1) % friends.length;
    return {...okay(definition(guest.def).name + ' saapui!'),motion:{id:guest.id,edge:'right'}};
  }
  return no('');
}

export function toggleCafe(game: Game): Result {
  if (game.room !== 'cafe') return no();
  if (game.cafeOpen) return closeCafe(game);
  game.cafeOpen = true;
  game.cafeService.next = CAFE_MINUTE;
  const arrival = seatCafeGuest(game,new Set());
  const text = arrival.text === 'Pöytä kaipaa siivousta' ? arrival.text : 'Kahvila on auki!';
  return {...okay(text,'cafe-entrance','sign'),motion:arrival.motion};
}

export function advanceCafeTime(game: Game, elapsed: number): Result | undefined {
  if (!game.cafeOpen || !Number.isFinite(elapsed) || elapsed <= 0) return;
  const service = game.cafeService;
  const motions: Motion[] = [];
  let text = '';
  while (elapsed > 0) {
    const advance = Math.min(elapsed,service.next,...service.visits.map(visit => visit.remaining));
    elapsed -= advance;
    service.next -= advance;
    for (const visit of service.visits) visit.remaining -= advance;
    const departing = new Set<string>();
    for (const visit of service.visits.filter(visit => visit.remaining === 0)) {
      const guest = find(game,visit.guest)!;
      leaveCafe(game,guest);
      departing.add(guest.id);
      const farewell = visit.served ? 'Maistuvat herkut. Kiitos Ella, nähdään!' : 'Ei tänään herkkuja. Nähdään Ella!';
      motions.push({id:guest.id,edge:'right',leaves:true,farewell});
      text = farewell;
    }
    if (service.next === 0) {
      service.next = CAFE_MINUTE;
      const arrival = seatCafeGuest(game,departing);
      if (arrival.motion) motions.push(arrival.motion);
      if (!departing.size && arrival.text) text = arrival.text;
    }
  }
  return text ? {...okay(text),cafeMotions:motions} : undefined;
}

export function tap(game: Game, item: Entity): Result {
  if (itemKind(item) === 'cat') {
    const name = definition(item.def).name;
    if (children(game,item.id,'carry').some(child => child.def === 'mic')) {
      return {text:name + ' laulaa! Miau, miau! ♪',changed:false,reaction:item.id,effect:'sing'};
    }
    return no(name + ' kehrää. Prrr! ♥');
  }
  if (itemKind(item) === 'gift') {
    game.birthday++;
    return okay('Hyvää 9-vuotissyntymäpäivää, Ella!');
  }
  if (itemKind(item) === 'secret') {
    game.found = true;
    return okay('Löysit yövalon salaisen tähtikissan!', item.id);
  }
  if (item.pose === 'sleep') return no('Psst… täällä nukutaan.');
  return no(definition(item.def).name);
}

export const hasPerformer = (game: Game) =>
  children(game,'platform','seat').some(item => item.room === 'stage' && itemKind(item) === 'person');

export function toggleConcert(game: Game): Result {
  if (!game.concert && !hasPerformer(game)) return no('Siirrä Ella tai ystävä lavalle.');
  game.concert = !game.concert;
  if (!game.concert) game.effect = false;
  return okay(game.concert ? 'Kuunvalon pop alkaa!' : 'Kiitos keikasta!');
}

export function toggleStageLights(game: Game): Result {
  const index = stageLights.findIndex(light => light.id === game.lights);
  const next = stageLights[(index+1) % stageLights.length];
  game.lights = next.id;
  return okay(next.label + ' lavavalot!');
}

export function toggleConfetti(game: Game): Result {
  if (!game.concert) return no('Konfettia voi käyttää keikan aikana.');
  game.effect = !game.effect;
  return okay(game.effect ? 'Konfettia!' : 'Konfetti sammui.');
}

function beginDay(game: Game, days: number, elapsed: number) {
  game.day += days;
  game.dayElapsed = elapsed;
  if (ellaIsSleeping(game)) getOutOfBed(game);
}

export function nextDay(game: Game): Result {
  if (!ellaIsSleeping(game)) return no('Ella on jo hereillä.');
  beginDay(game,1,0);
  return okay('Hyvää huomenta, Ella!', 'ella');
}

export function advanceDayTime(game: Game, elapsed: number) {
  if (!Number.isFinite(elapsed) || elapsed <= 0) return;
  const total = game.dayElapsed + elapsed;
  const days = Math.floor(total / DAY_DURATION);
  if (days) beginDay(game,days,total % DAY_DURATION);
  else game.dayElapsed = total;
}

const legacyPhases = [0,1,1,2,2,3];
const booleanKeys = ['cafeOpen','concert','effect','muted','found'] as const;
const isInt = (value: unknown) => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const validCoordinate = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;

function validCafeService(game: Game) {
  const service = game.cafeService;
  const validTime = (time: unknown) => typeof time === 'number' && time > 0 && time <= CAFE_MINUTE;
  const validChair = (chair: unknown) => cafePlaces.some(place => place.chair === chair);
  return service && validTime(service.next) && isInt(service.nextGuest) &&
    Array.isArray(service.dirty) && service.dirty.every(validChair) && new Set(service.dirty).size === service.dirty.length &&
    Array.isArray(service.visits) && (game.cafeOpen || !service.visits.length) &&
    new Set(service.visits.map(visit => visit?.guest)).size === service.visits.length &&
    service.visits.every(visit => {
      if (!visit || !validTime(visit.remaining) || typeof visit.served !== 'boolean') return false;
      const guest = find(game,visit.guest);
      return guest && guest.id !== 'ella' && itemKind(guest) === 'person' && guest.room === 'cafe' &&
        customerChair(guest) === visit.chair &&
        (!visit.chair || children(game,visit.chair,'seat').length === 1);
    });
}

export function decode(raw: string | null): Game | undefined {
  if (!raw) return;
  try {
    const saved = JSON.parse(raw) as Omit<Game,'version'> & {version: number; phase?: number; slept?: boolean; dominoes?: unknown};
    if (!saved) return;
    if (saved.version === 1) {
      if (saved.phase === undefined || !isInt(saved.phase) || saved.phase >= legacyPhases.length || typeof saved.slept !== 'boolean') return;
      saved.dayElapsed = legacyPhases[saved.phase] * PHASE_DURATION;
      saved.version = 2;
      delete saved.phase;
      delete saved.slept;
    }
    const oldGuestRooms = saved.version === 2;
    if (!oldGuestRooms && saved.version !== 3) return;
    const game = saved as Game & {dominoes?: unknown};
    const oldCafe = game.cafeService === undefined;
    if (oldCafe) {
      game.cafeService = newCafeService();
      game.cafeOpen = false;
    }
    if (!roomExists(game.room) || !isInt(game.day) || game.day < 1 ||
        typeof game.dayElapsed !== 'number' || !(game.dayElapsed >= 0 && game.dayElapsed < DAY_DURATION) ||
        !isInt(game.serial) || !isInt(game.birthday) ||
        !booleanKeys.every(key => typeof game[key] === 'boolean') ||
        typeof game.volume !== 'number' || game.volume < 0 || game.volume > 1 ||
        !Array.isArray(game.entities) || game.entities.length > 2000) return;
    if ((game.lights as unknown) === 'pink') game.lights = 'white';
    if (!stageLights.some(light => light.id === game.lights)) return;
    if (game.bookPage === undefined) game.bookPage = 0;
    if (game.ticBoard === undefined) game.ticBoard = emptyTicBoard();
    if (!validTicBoard(game.ticBoard)) return;
    if (!isInt(game.bookPage) || game.bookPage > 2) return;
    delete game.dominoes;
    game.entities = game.entities.filter(item => !item ||
      (!['exit','stage-exit','home-door','home-phone'].includes(item.id) &&
        !(item.id === 'spill' && item.room === 'cafe' && item.x === 45 && item.y === 86)));
    const oldHome = game.homeLayout !== 2;
    game.homeLayout = 2;
    if (oldHome) {
      game.entities = game.entities.filter(item => !item ||
        (item.id !== 'home-domino' && String(item.def) !== 'towel' &&
          !(item.id === 'juice' && item.room === 'home')));
    }
    const ids = new Map<string, Entity>();
    for (const item of game.entities) {
      if (!item || typeof item.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(item.id) || ids.has(item.id) || !Object.hasOwn(catalog, item.def) ||
          (!roomExists(item.room) && item.room !== 'away') || !validCoordinate(item.x) || !validCoordinate(item.y) ||
          (item.size !== undefined && (!validCoordinate(item.size) || item.size < 5 || item.size > 55)) ||
          (item.roam !== undefined && (!isVisitor(item) || ![-1,0,1].includes(item.roam))) ||
          (item.pose !== undefined && !['sleep','sit','play','wash','teeth',...homePoses].includes(item.pose)) ||
          (item.dirty !== undefined && (typeof item.dirty !== 'boolean' || definition(item.def).kind !== 'dish')) ||
          (item.pasted !== undefined && (item.pasted !== true || item.def !== 'brush')) ||
          (item.outfit !== undefined && (!Object.hasOwn(catalog, item.outfit) || definition(item.outfit).kind !== 'outfit'))) return;
      if (item.id.startsWith('item-') && (!/^item-[1-9][0-9]*$/.test(item.id) || Number(item.id.slice(5)) > game.serial)) return;
      if ((item.parent === undefined) !== (item.link === undefined) || (item.parent !== undefined && (typeof item.parent !== 'string' || !item.parent))) return;
      if (item.link && !['carry','store','seat','input','output','surface','display','topping','wear','setting','wash'].includes(item.link)) return;
      if (item.fill !== undefined && (item.dirty || !Object.hasOwn(fills,item.fill) || fills[item.fill] !== item.def)) return;
      if (item.slot !== undefined && (!item.parent || !isInt(item.slot))) return;
      if (homePoses.some(pose => pose === item.pose)) delete item.pose;
      ids.set(item.id, item);
    }
    const oldSettings = !ids.has(cafeDishwasher);
    for (const [id, def, room, x, y, size] of [...cafeFixtures,...stageProps,...homeFixtures]) {
      if (ids.has(id)) continue;
      const item = { id, def, room, x, y, size };
      ids.set(id,item);
      game.entities.push(item);
    }
    const cafeLayout = ['cafe-entrance','door','tree','petbed'];
    if (oldCafe) cafeLayout.push('table','chair','chair2');
    for (const id of cafeLayout) {
      const fixture = ids.get(id);
      const spawn = spawns.find(([key]) => key === id)!;
      if (!fixture) return;
      [fixture.x,fixture.y] = [spawn[3],spawn[4]];
    }
    const bowl = ids.get(cafeFloorBowl[0]);
    if (bowl?.room === 'cafe' && !bowl.parent && bowl.x === 9 && bowl.y === 91) {
      [, , , bowl.x,bowl.y] = cafeFloorBowl;
    }
    for (const [id,oldX,oldY] of [
      ['aava',64,92],['nova',73,72],['luna',68,75],['pippuri',22,84],['disco',51,79],['kitchen-mouse',27,68],['apron',9,63],
    ] as const) {
      const item = ids.get(id);
      const [, , room,x,y] = spawns.find(([key]) => key === id)!;
      if (item?.room === room && !item.parent && item.x === oldX && item.y === oldY) {
        [item.x,item.y] = [x,y];
      }
    }
    if (oldHome) {
      const cabinet = ids.get('cabinet');
      const bed = ids.get('bed');
      if (!cabinet || !bed) return;
      bed.size = homeBed[5];
      for (const def of homeClothes) {
        const clothing = ids.get(def) ?? add(game,def,'home',cabinet.x,cabinet.y,def);
        const ella = ids.get('ella');
        if (ella && clothing.parent === 'ella' && clothing.link === 'wear') ella.outfit = def;
        clothing.def = def;
        attach(game,clothing,cabinet,'store');
        ids.set(def,clothing);
      }
      if (!ids.has('toothpaste')) {
        const paste = add(game,'toothpaste','home',toothpasteHome.x,toothpasteHome.y,'toothpaste');
        paste.size = 7;
        ids.set(paste.id,paste);
      }
      const apron = ids.get('apron');
      if (apron?.room === 'home' && apron.def === 'apron' && (!apron.parent || apron.parent === 'cabinet')) {
        detach(apron);
        updateRoom(game,apron,'kitchen');
        [, , , apron.x,apron.y] = spawns.find(([id]) => id === 'apron')!;
      }
      for (const [id,oldX,oldY] of [['pippuri',41,76],['helmi',83,83]] as const) {
        const cat = ids.get(id);
        if (cat?.room !== 'home' || cat.parent || cat.pose || cat.x !== oldX || cat.y !== oldY ||
            children(game,id).length) continue;
        const [, , room, x, y] = spawns.find(([spawnId]) => spawnId === id)!;
        updateRoom(game,cat,room);
        [cat.x,cat.y] = [x,y];
      }
    }
    for (const [id,def,room,x,y,size] of [aavaHome,novaHome]) {
      if (ids.has(id)) continue;
      const guest = add(game,def,room,x,y,id);
      guest.room = 'away';
      guest.size = size;
      ids.set(id,guest);
    }
    const rack = ids.get('rack');
    if (!rack) return;
    for (const [id,def,room,x,y,size] of stageWardrobe) {
      if (ids.has(id)) continue;
      const item = add(game,def,room,x,y,id);
      item.size = size;
      const ella = ids.get('ella');
      if (id === 'glitter' && ella?.outfit === 'glitter') {
        attach(game,item,ella,'wear');
        ella.outfit = 'casual';
      } else attach(game,item,rack,'store');
      ids.set(id,item);
    }
    const oldKitchen = !ids.has('pantry') && !ids.has('worktop');
    for (const [id, def, room, x, y, size] of kitchenFixtures) {
      if (ids.has(id)) continue;
      if (def === 'mouse' && !oldKitchen) continue;
      const fixture = { id, def, room, x, y, size };
      ids.set(id, fixture);
      game.entities.push(fixture);
    }
    const pantry = ids.get('pantry');
    const fridge = ids.get('fridge');
    if (pantry && fridge) {
      const oldShelf = children(game,pantry.id,'display').sort((left,right) => (left.slot ?? 0) - (right.slot ?? 0));
      for (const item of oldShelf) {
        if ((kitchenFridgeStock as readonly string[]).includes(item.def)) {
          attach(game,item,fridge,'store');
        } else {
          const slot = kitchenDisplay.indexOf(item.def as typeof kitchenDisplay[number]);
          if (slot >= 0) item.slot = slot;
        }
      }
    }
    for (const [id, def] of spawns) {
      const expected = definition(def).kind;
      if ((!movable.has(expected) && expected !== 'mess') || characters.has(expected)) {
        if (ids.get(id)?.def !== def) return;
      }
    }
    if (game.entities.some(item => characters.has(itemKind(item)) && item.id !== item.def)) return;
    const gift = ids.get('gift')!;
    [, , gift.room,gift.x,gift.y,gift.size] = homeGift;
    const slots = new Set<string>();
    for (const item of ids.values()) {
      if (!item.parent) {
        if (item.room === 'away' && !isVisitor(item)) return;
        continue;
      }
      if (item.link === 'wear') {
        const kind = itemKind(item);
        const key = 'ella:' + kind;
        if (item.parent !== 'ella' || !isCostume(kind) || slots.has(key)) return;
        slots.add(key);
      }
      const seen = new Set([item.id]);
      for (let ancestor = item.parent; ancestor;) {
        const parent = ids.get(ancestor);
        if (!parent || item.room !== parent.room || seen.has(ancestor)) return;
        seen.add(ancestor);
        ancestor = parent.parent ?? '';
      }
      if (item.link === 'topping') {
        const plate = ids.get(item.parent)!;
        const key = plate.id + ':cake';
        if (!['cake','muffin'].includes(item.def) || plate.def !== 'plate' || plate.dirty || slots.has(key)) return;
        slots.add(key);
      }
      if (item.link === 'output') {
        const recipe = recipes.find(entry => entry.device === ids.get(item.parent!)?.def);
        const key = item.parent + ':output';
        if (!recipe || recipe.output !== item.fill || slots.has(key)) return;
        slots.add(key);
      }
      if (item.link === 'wash') {
        if (item.parent !== cafeDishwasher || definition(item.def).kind !== 'dish' || item.fill) return;
      }
      const slotTarget = item.link === 'display' && item.parent === 'counter' ? cafeSlots.counter
        : item.link === 'display' && item.parent === 'pantry' ? kitchenDisplay
        : item.link === 'surface' && ['table','worktop'].includes(item.parent) ? cafeSlots.table
        : item.link === 'seat' && item.parent === 'tree' ? cafeSlots.tree
        : item.link === 'setting' && cafePlaces.some(place => place.target === item.parent) ? cafeDishes : undefined;
      if (item.link === 'setting' && (!slotTarget || item.slot === undefined || cafeDishes[item.slot] !== item.def)) return;
      if (item.link === 'display' && (!slotTarget || item.slot === undefined || !canMove(item) ||
          characters.has(itemKind(item)) || (item.parent === 'pantry' && kitchenDisplay[item.slot] !== item.def) ||
          (item.parent === 'counter' && item.slot === cafeClothSlot && item.id !== cafeCloth[0]))) return;
      if (item.slot !== undefined) {
        const key = item.parent + ':' + item.slot;
        if (!slotTarget?.[item.slot] || slots.has(key)) return;
        slots.add(key);
      }
    }
    if (!validCafeService(game)) return;
    if (oldGuestRooms) {
      for (const guest of visitors(game).filter(item => itemKind(item) === 'person' && !item.parent)) {
        moveVisitor(game,guest,'away');
      }
    }
    game.version = 3;
    if (oldSettings) for (const visit of game.cafeService.visits) {
      if (visit.chair) setCafeDishes(game,visit.chair);
    }
    stockCafeCloth(game);
    initializeRoaming(game);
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
  for (const [id, link] of [['table', 'surface'], ['tree', 'seat']] as const) {
    for (const item of children(game, id, link)) {
      if (item.slot !== undefined) continue;
      const slotsTaken = children(game, id, link).map(child => child.slot);
      const slot = cafeSlots[id].findIndex((_, index) => !slotsTaken.includes(index));
      if (slot < 0) putOnCafeFloor(item, item.x, item.y);
      else item.slot = slot;
    }
  }
  for (const item of children(game, 'counter', 'store')) {
    const slot = freeDisplaySlot(game);
    if (slot === undefined) putOnCafeFloor(item, 74, 72);
    else {
      item.link = 'display';
      item.slot = slot;
    }
  }
  for (const item of game.entities) {
    if (item.def === 'coffee') {
      item.def = 'cup';
      item.fill = 'coffee';
    }
    if (item.room === 'cafe' && item !== ella && !item.parent && canMove(item) && !isCafeFloor(item.x, item.y)) {
      putOnCafeFloor(item, item.x, item.y);
    }
  }
  restoreKitchen(game);
  return game;
}

function restoreKitchen(game: Game) {
  const usedInputs = new Set<string>();
  const moveToFloor = (item: Entity) => {
    const nearest = freeKitchenSpot(game,item,item.x,item.y);
    putOnCafeFloor(item,nearest?.x ?? item.x,nearest?.y ?? Math.max(54,item.y));
  };
  for (const item of game.entities) {
    if (item.room !== 'kitchen') continue;
    const oldToolPosition = !item.parent &&
      ((item.id === 'mop' && item.x === 74 && item.y === 81) || (item.id === 'cloth' && item.x === 64 && item.y === 79));
    if (cleaningTool(item.def) && (item.parent === 'fridge' || oldToolPosition)) {
      returnCleaningTool(item);
    } else if (item.link === 'output') {
      placeKitchenMeal(game,item,find(game,item.parent!)!);
    } else if (item.link === 'input') {
      const recipe = recipes.find(entry => entry.device === find(game,item.parent!)?.def);
      const key = item.parent + ':' + item.def;
      if (!recipe || ![...recipe.ingredients,recipe.vessel].includes(item.def) || usedInputs.has(key) ||
          item.dirty || item.fill || children(game,item.id,'topping').length) moveToFloor(item);
      else usedInputs.add(key);
    } else if (!item.parent && item.id !== 'ella' && canMove(item) && !isCafeFloor(item.x,item.y) && !isOnKitchenToolShelf(item)) {
      moveToFloor(item);
    }
  }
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
