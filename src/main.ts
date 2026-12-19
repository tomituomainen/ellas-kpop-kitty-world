import './style.css';
import { art, birthdayCake, character, roomArt } from './art';
import { Sounds } from './audio';
import { cafeSlots, definition, phases, recipes, rooms, walkRooms } from './content';
import type { Def, Room } from './content';
import { assessDrop, canChangeWalkLevel, canMove, changeWalkLevel, children, drop, enterRoom, fillingPair, find, invite, itemKind, nearbyAction, newGame, nextDay, phase, readSave, restock, serving, stageSeatX, storageItems, takeStored, tap, transfer, useNearbyAction, walk, walkLevel, writeSave } from './state';
import type { Effect, Entity, Result } from './state';

const app = document.querySelector<HTMLElement>('#app')!;
const loaded = readSave({
  getItem: key => localStorage.getItem(key),
});
let game = loaded.game;
let lastSaved = JSON.stringify(game);
let resetPending = false;
let selected = '';
let reaction = '';
let reactionEffect: Effect | undefined;
let quiet = false;
let offlineReady = false;
let offlineFailed = false;
let renderedRoom: Room | undefined;
const sound = new Sounds();
const initialMessage = loaded.notice || (game.room === 'cafe'
  ? 'Herkut hyllyltä. Täydennä vitriini, kun tarvitset astioita.'
  : 'Kävele Ellalla nuolilla tai silitä kissaa napauttamalla.');
const shell = (markup: string) => {
  const box = document.createElement('template');
  box.innerHTML = markup;
  return box.content;
};
function control(label: string, action: string, icon?: string, extra = '') {
  return '<button class="control '+extra+'" type="button" data-action="'+action+'">'+(icon ? art(icon) : '')+'<span>'+label+'</span></button>';
}

app.replaceChildren(shell(
  '<header class="topbar"><div class="brand"><div class="brand-icon">'+art('paw','#ecb7e9')+'</div><h1>Ella&#39;s K-Pop<br class="brand-break"> Kitty World</h1></div><div class="top-actions" id="top-actions"></div></header>'+
  '<nav class="rooms" aria-label="Huoneet" id="rooms"></nav>'+
  '<section class="layout"><div class="room-card"><header id="room-head"><div class="room-head" id="room-summary"></div><div id="cafe-feedback"></div></header><div class="board" id="board" aria-label="Leikkihuone" role="group" tabindex="-1" aria-keyshortcuts="Enter Space"><div class="scenery" id="scenery"></div><div class="tint"></div><div id="sprites"></div><div class="effects" id="effects"></div><div id="placements"></div><div id="drop-preview" aria-hidden="true" hidden></div><div id="room-feedback" aria-hidden="true" hidden></div></div>'+
  '<div class="walk-controls" id="walk-controls" role="group" aria-label="Ohjaa Ellaa"><span>Ohjaa Ellaa</span><button type="button" data-walk="ArrowLeft" aria-label="Kävele vasemmalle">←</button><button type="button" data-walk="ArrowUp" aria-label="Siirry taaemmas">↑</button><button type="button" data-walk="ArrowDown" aria-label="Palaa etualalle">↓</button><button type="button" data-walk="ArrowRight" aria-label="Kävele oikealle">→</button></div>'+
  '<div class="message"><span class="message-icon">'+art('star','#ffdd8e')+'</span><span id="feedback" aria-live="polite"></span></div></div>'+
  '<aside class="tools" aria-label="Huoneen toiminnot"><div class="tools-inner" id="tools"></div></aside></section>'+
  '<dialog id="dialog" aria-labelledby="dialog-title"></dialog>'));
const top = document.querySelector<HTMLElement>('#top-actions')!;
const nav = document.querySelector<HTMLElement>('#rooms')!;
const head = document.querySelector<HTMLElement>('#room-summary')!;
const board = document.querySelector<HTMLElement>('#board')!;
const scenery = document.querySelector<HTMLElement>('#scenery')!;
const sprites = document.querySelector<HTMLElement>('#sprites')!;
const effects = document.querySelector<HTMLElement>('#effects')!;
const roomFeedback = document.querySelector<HTMLElement>('#room-feedback')!;
const preview = document.querySelector<HTMLElement>('#drop-preview')!;
const placements = document.querySelector<HTMLElement>('#placements')!;
const tools = document.querySelector<HTMLElement>('#tools')!;
const feedback = document.querySelector<HTMLElement>('#feedback')!;
const cafeFeedback = document.querySelector<HTMLElement>('#cafe-feedback')!;
const footerFeedback = feedback.parentElement!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const walkControls = document.querySelector<HTMLElement>('#walk-controls')!;
const ella = () => find(game, 'ella')!;
let actionMarker = '';

function inform(message: string) {
  if (feedback.textContent !== message) feedback.textContent = message;
}
function persist(reset = false) {
  resetPending ||= reset;
  const snapshot = JSON.stringify(game);
  if (!resetPending && snapshot === lastSaved) return;
  if (writeSave({ getItem: key => localStorage.getItem(key), setItem: (key,value) => localStorage.setItem(key,value) }, game, resetPending)) {
    lastSaved = snapshot;
    resetPending = false;
  } else {
    inform('Tallennus ei juuri nyt onnistu. Voit jatkaa leikkiä.');
  }
}
function draw(after?: Result) {
  const room = rooms.find(entry => entry.id === game.room)!;
  const night = game.phase >= 3;
  const activeConcert = game.room === 'stage' && game.concert && !quiet;
  top.replaceChildren(shell(control('Päivä '+game.day+' · '+phases[game.phase][0], 'clock', night ? 'moon' : 'sun','clock')+
    control(game.muted ? 'Äänet pois' : 'Äänet', 'mute', 'note','sound-toggle')+
    control('Asetukset', 'settings','gear','settings-toggle')));
  nav.replaceChildren(shell(rooms.map(entry =>
    '<button type="button" class="room-tab '+(room.id === entry.id ? 'current' : '')+'" data-action="room:'+entry.id+'" '+(room.id === entry.id ? 'aria-current="true"' : '')+'>'+
    '<span class="tab-icon tab-'+entry.id+'">'+art(entry.icon)+'</span><span>'+entry.name+'</span></button>').join('')));
  head.replaceChildren(shell('<div><h2>'+room.title+'</h2>'+(game.room === 'cafe' ? '' : '<p>'+room.detail+'</p>')+'</div>'+
    '<div class="room-chip">'+art(room.icon)+'<span>'+(game.room === 'cafe' ? game.cafeOpen ? 'Auki' : 'Suljettu' : phases[game.phase][1])+'</span></div>'));
  if (renderedRoom !== game.room) {
    const cafe = game.room === 'cafe';
    const status = cafe ? cafeFeedback : footerFeedback;
    status.append(feedback);
    cafeFeedback.hidden = !cafe;
    footerFeedback.hidden = cafe;
    roomFeedback.hidden = true;
    scenery.replaceChildren(shell(roomArt(game.room)));
    renderedRoom = game.room;
  }
  board.classList.toggle('night', night);
  board.classList.toggle('cafe-board', game.room === 'cafe');
  board.classList.toggle('concert', activeConcert);
  board.classList.toggle('blue', game.lights === 'blue');
  effects.classList.toggle('sparkling', activeConcert && game.effect);

  sprites.replaceChildren(...game.entities.filter(item =>
    item.room === game.room && item.link !== 'store').map(sprite));
  if (game.room === 'cafe') {
    for (const node of sprites.querySelectorAll<HTMLElement>('[data-item]')) {
      const item = find(game, node.dataset.item!)!;
      if (item.parent) placeSprite(node, item, ...position(item));
    }
  }
  const selectedItem = find(game, selected);
  const localSelection = selectedItem && selectedItem.room === game.room && selectedItem.link !== 'store';
  const actions: Record<Room, string> = {
    cafe: control(game.cafeOpen ? 'Sulje kahvila' : 'Avaa kahvila','cafe','cup','primary')+
      control('Kutsu vieras','guest','heart')+control('Täydennä vitriini','restock','cake'),
    kitchen: control('Reseptit','recipes','cookie','primary')+
      control('Täydennä ainekset','restock','berry')+control('Hae takaisin','recover','fridge'),
    stage: control(game.concert ? 'Lopeta keikka' : 'Aloita keikka','concert','mic','primary')+
      control('Kutsu Nova','artist','star')+control('Kutsu fani','fan','heart')+
      control('Vaihda valoja','lights','sun')+control(game.effect ? 'Konfetti pois' : 'Konfetti','effect','gift')+
      control('Täydennä vedet','restock','glass'),
    home: control('Kutsu ystävä','guest','heart','primary')+
      control('Aloita aamu','morning','sun')+control('Hae takaisin','recover','fridge'),
  };
  tools.replaceChildren(shell('<h3>'+art('heart','#efb6d5')+'Huoneessa</h3><div class="actions">'+actions[game.room]+'</div>'+
    '<div class="selection"><h3>'+art('paw','#d6b7ef')+(localSelection ? 'Valittu esine' : 'Vapaa leikki')+'</h3>'+
    (localSelection
      ? '<p class="selected-name"></p>'+control('Siirrä huoneeseen','move','door')+
        (game.room === 'cafe' && itemKind(selectedItem) === 'person' ? control('Ulos','leave-cafe','exit') : '')+control('Peru valinta','deselect')
      : '<p>Vedä esineitä tai valitse toinen hahmo siirrettäväksi.</p>'+control('Tuo hahmo tänne','bring','door'))+
    '</div>'));
  if (localSelection) tools.querySelector('.selected-name')!.textContent = itemName(selectedItem);
  const targets = showPlacements(localSelection ? selected : '');
  updateDepthControls();
  if (after || localSelection) {
    const hint = localSelection && !(game.room === 'cafe' && after?.effect) ? placementHint(targets, selected) : '';
    inform([after?.text, hint].filter(Boolean).join(' '));
  }
  sound.update(game.concert && !quiet, game.muted, game.volume);
}

function position(item: Entity): [number, number] {
  const parent = item.parent ? find(game, item.parent) : undefined;
  if (!parent) return [item.x,item.y];
  const [x,y] = position(parent);
  const index = children(game, parent.id, item.link).indexOf(item);
  if (item.link === 'topping') {
    const height = cafeSize(parent);
    return [x, y - 100 * height * .30 / board.clientHeight];
  }
  if (parent.id === 'tree' || parent.id === 'table' || (parent.id === 'counter' && item.link === 'display')) {
    return fixturePoint(parent, cafeSlots[parent.id][item.slot ?? index]);
  }
  if (item.link === 'carry') return [Math.min(x+5,95), hasFootAnchor(parent) ? y-11 : Math.min(y+4,89)];
  if (item.link === 'input') return [x-4+index*8, y+5];
  if (item.link === 'surface') return [x-6+index*4, y-2];
  if (itemKind(parent) === 'stage') {
    return [stageSeatX(parent,index), item.id === 'ella' ? walkRooms.stage.back.y : y+3];
  }
  return [x,y-3];
}

function cafeSize(item: Entity): number {
  const width = board.clientWidth * (item.size ?? 8) / 100;
  const cap = item.id === 'counter' ? .86 : canMove(item) ? .34 : .54;
  const size = Math.max(34, Math.min(width, board.clientHeight * cap));
  if (item.link === 'topping') return Math.max(12,cafeSize(find(game, item.parent!)!) * .68);
  if (item.link === 'display') return Math.max(20,cafeSize(find(game, 'counter')!) * .105);
  if (item.link === 'surface') return Math.max(20,cafeSize(find(game, 'table')!) * .22);
  if (item.parent === 'tree') return cafeSize(find(game, 'tree')!) * .33;
  return item.link === 'carry' ? size * .72 : size;
}

function fixturePoint(item: Entity, [svgX, svgY]: readonly [number, number]): [number, number] {
  const svg = sprites.querySelector<SVGSVGElement>('[data-item="'+item.id+'"] .figure svg');
  const matrix = svg?.getScreenCTM();
  if (matrix) {
    const point = new DOMPoint(svgX, svgY).matrixTransform(matrix);
    return stageCoords(point.x, point.y);
  }
  return [item.x,item.y];
}

const hasFootAnchor = (item: Entity) => item.id === 'ella' && (!item.parent || item.parent === 'platform');
function cafeAnchor(item: Entity) {
  if (item.link === 'carry' || (item.link === 'seat' && item.parent !== 'tree')) return;
  const base: Record<string, number> = { cup: .83, bowl: .79, plate: .77, yarn: .81, pot: .83 };
  return ['person', 'cat'].includes(itemKind(item)) ? .94 : base[definition(item.def).art] ?? .86;
}

function itemName(item: Entity) {
  const name = definition(item.def).name;
  if (item.dirty) return 'Likainen ' + name;
  if (item.fill) return item.fill === 'coffee' ? 'Muki täynnä kahvia' : 'Täysi ruokakuppi';
  const meal = serving(game, item);
  return meal !== item.def ? name + ' · ' + definition(meal).name : name;
}

function sprite(item: Entity) {
  const d = definition(item.def);
  const kind = itemKind(item);
  const isCharacter = kind === 'cat' || kind === 'person';
  const [x,y] = position(item);
  const size = item.size ?? 8;
  const isElla = item.id === 'ella';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sprite sprite-'+kind+' art-'+d.art+(canMove(item) && !isElla ? ' movable' : '')+
    (isElla ? ' player' : '')+(hasFootAnchor(item) ? ' on-foot' : '')+
    (isElla || item.id === selected ? ' selected' : '')+(item.id === reaction ? ' reaction' : '')+
    (item.link === 'seat' && item.pose === 'sit' && game.room === 'stage' && item.parent === 'platform' ? ' performing' : '')+
    (item.pose === 'sleep' ? ' sleeping' : '');
  button.dataset.item = item.id;
  if (item.link) button.dataset.link = item.link;
  if (item.id === reaction && reactionEffect) button.dataset.effect = reactionEffect;
  const name = itemName(item);
  button.setAttribute('aria-label', name);
  button.title = name;
  button.style.setProperty('--size', (item.link === 'carry' || item.link === 'input' || item.link === 'surface' ? size * .72 : size)+'%');
  placeSprite(button, item, x, y);
  if (canMove(item)) button.setAttribute('aria-pressed', String(isElla || item.id === selected));
  const meal = serving(game, item);
  const visual = isCharacter ? character(item.def,item.outfit,item.pose)
    : art(d.art,item.dirty ? '#c8a9c5' : d.color, meal === 'coffee' || meal === 'catfood');
  const comment = item.pose === 'sleep' ? 'Zz' : item.pose === 'wash' ? '○' : item.pose === 'teeth' ? '✦'
    : kind === 'person' && ['aava','sumi'].includes(item.def) && item.link !== 'carry' ? '♡' : '';
  button.replaceChildren(shell('<span class="figure">'+visual+'</span>'+
    (isCharacter || ['device','gift'].includes(kind) ? '<span class="name"></span>' : '')+
    (comment ? '<span class="bubble" aria-hidden="true">'+comment+'</span>' : '')+
    (item.id === reaction ? '<span class="reaction-heart" aria-hidden="true">♥</span>' : '')));
  const label = button.querySelector('.name');
  if (label) label.textContent = d.name;
  return button;
}

function placeSprite(button: HTMLElement, item: Entity, x: number, y: number) {
  button.style.setProperty('--x', x+'%');
  button.style.setProperty('--y', y+'%');
  const layer = item.id === 'ella' && !item.parent ? 117
    : canMove(item) ? 120+Math.round(y)+(item.link === 'carry' ? 100 : 0) : Math.round(y);
  button.style.zIndex = String(item.link === 'topping' ? 350 : item.link === 'display' ? 250 : layer);
  if (item.room === 'cafe') {
    button.style.setProperty('--size', cafeSize(item)+'px');
    const anchor = canMove(item) ? cafeAnchor(item) : undefined;
    if (anchor) button.style.setProperty('--anchor', (-anchor * 100)+'%');
  }
}

function positionEllaMarker(marker: HTMLElement, node: HTMLElement) {
  const height = node.offsetHeight;
  const anchor = node.classList.contains('on-foot') ? .94 : .58;
  marker.style.setProperty('--x', node.style.getPropertyValue('--x'));
  marker.style.setProperty('--marker-y', (node.offsetTop - height * anchor - 15)+'px');
}

function apply(result: Result, selection = '') {
  selected = selection;
  reaction = result.reaction ?? '';
  reactionEffect = result.effect;
  draw(result);
  if (game.room === 'cafe' && (!selection || result.effect)) showRoomFeedback(result);
  if (result.changed) persist();
  if (result.reaction && result.effect !== 'return' && result.effect !== 'pet') sound.chime('happy', game.muted);
}
let feedbackTimer = 0;
function showRoomFeedback(result: Result) {
  window.clearTimeout(feedbackTimer);
  roomFeedback.className = 'effect-' + (result.effect ?? (result.changed ? 'land' : 'return'));
  roomFeedback.replaceChildren();
  if (result.prop) {
    const prop = definition(result.prop);
    const figure = prop.kind === 'person' || prop.kind === 'cat'
      ? character(result.prop, find(game, result.prop)?.outfit) : art(prop.art, prop.color, true);
    roomFeedback.append(shell('<span class="feedback-prop">'+figure+'</span>'));
    const anchor = result.reaction && find(game, result.reaction);
    if (anchor) {
      const [x,y] = result.effect === 'case' ? [70,38] : position(anchor);
      roomFeedback.style.setProperty('--fx', x+'%');
      roomFeedback.style.setProperty('--fy', y+'%');
    }
  }
  if (result.effect === 'sign') head.querySelector('.room-chip')?.classList.add('chip-flip');
  roomFeedback.hidden = false;
  feedbackTimer = window.setTimeout(() => { roomFeedback.hidden = true; reaction = ''; }, 1750);
}
const dishHints: Partial<Record<Def, string>> = {
  pot: 'Kaada kannusta tyhjään mukiin.',
  cup: 'Täytä muki kahvikannusta.',
  catfood: 'Kaada ruoka tyhjään ruokakuppiin.',
  bowl: 'Täytä kuppi kissanruokapussista.',
  cake: 'Nosta kakkupala lautaselle.',
  muffin: 'Nosta muffinssi lautaselle.',
  plate: 'Nosta kakku tai muffinssi lautaselle.',
};
function placementHint(targets: Map<string, string>, source: string, dragging = false) {
  if (game.room === 'cafe' && !dragging) {
    const item = find(game, source)!;
    if (item.dirty) return 'Likaisen astian voi pestä keittiössä.';
    const meal = serving(game, item);
    if (item.fill === 'coffee') return 'Tarjoa kahvi Ellalle tai vieraalle.';
    if (item.fill === 'catfood') return 'Tarjoa täysi ruokakuppi kissalle.';
    if (meal !== item.def) return 'Tarjoa lautanen tai nosta herkku pois.';
    return dishHints[item.def] ?? (targets.size ? 'Napauta lattiaa tai ✓-merkkiä.' : 'Napauta lattiaa.');
  }
  if (!targets.size) return dragging ? 'Päästä irti vapaassa kohdassa.' :
    'Vedä vapaaseen kohtaan tai siirrä huoneeseen.';
  if (dragging) return 'Vedä korostettuun kohtaan.';
  const def = find(game, source)?.def;
  const recipe = recipes.find(entry => def && entry.ingredients.includes(def) && targets.has(entry.device));
  const cat = [...targets.keys()].find(id => itemKind(find(game, id)!) === 'cat');
  const example = (recipe && targets.get(recipe.device)) ??
    (cat && targets.get(cat)) ?? targets.values().next().value;
  return 'Napauta korostettua kohdetta. ' + example + '.';
}

function showPlacements(source: string) {
  const nearby = source ? undefined : nearbyAction(game);
  actionMarker = nearby?.target ?? '';
  const targets = new Map<string, string>();
  const markers: HTMLButtonElement[] = [];
  const markerPoints: [number, number][] = [];
  const buttons = Array.from(sprites.querySelectorAll<HTMLButtonElement>('[data-item]'));
  const held = source ? find(game,source) : undefined;
  const fillAreas = held ? buttons
    .filter(button => button.dataset.item !== source && fillingPair(held,find(game,button.dataset.item!)!))
    .map(button => ({id:button.dataset.item, rect:button.getBoundingClientRect()})) : [];
  const [boardX,boardY] = screenPoint([0,0]);
  for (const sprite of buttons) {
    const id = sprite.dataset.item!;
    const result = source ? assessDrop(game, source, id)
      : nearby?.target === id ? { allowed: true, hint: nearby.label } : undefined;
    sprite.classList.toggle('placement-ready', !!result?.allowed);
    if (!result?.allowed) continue;
    if (source) targets.set(id, result.hint);
    const item = find(game, id)!;
    const [x] = position(item);
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'placement-marker';
    if (source) marker.dataset.placement = id;
    else marker.dataset.nearby = id;
    const targetName = definition(item.def).name;
    marker.setAttribute('aria-label', result.hint.endsWith(' · ' + targetName) ? result.hint : targetName + ' · ' + result.hint);
    marker.title = result.hint;
    marker.style.setProperty('--x', (nearby?.markerX ?? x)+'%');
    const height = sprite.offsetHeight;
    const anchor = game.room === 'cafe' && canMove(item) ? cafeAnchor(item) ?? .58 : undefined;
    const markerY = anchor ? sprite.offsetTop - height * anchor - 12 : sprite.offsetTop - height * .08 - 25;
    marker.style.setProperty('--marker-y', markerY+'px');
    if (id === 'ella') positionEllaMarker(marker, sprite);
    if (source && (game.room === 'cafe' || fillAreas.length)) {
      const baseX = x * board.clientWidth / 100;
      const baseY = Number.parseFloat(marker.style.getPropertyValue('--marker-y'));
      const offsets = [[0,0],[0,-44],[44,0],[-44,0],[0,44],[44,-44],[-44,-44],[44,44],[-44,44],[0,-88]];
      const points = offsets.map(([dx,dy]): [number, number] => [
        Math.max(22,Math.min(board.clientWidth-22,baseX+dx)),
        Math.max(22,Math.min(board.clientHeight-22,baseY+dy)),
      ]);
      // Astian päällä ei saa näkyä jonkin toisen toiminnon merkkiä.
      const clearPoints = points.filter(([px,py]) => fillAreas.every(({id:areaId,rect}) =>
        areaId === id || px+boardX+18 <= rect.left || px+boardX-18 >= rect.right ||
        py+boardY+18 <= rect.top || py+boardY-18 >= rect.bottom));
      const [mx,my] = clearPoints.find(([px,py]) => markerPoints.every(([ox,oy]) =>
        Math.hypot(px-ox,py-oy) >= 44)) ?? clearPoints[0] ?? points[0];
      markerPoints.push([mx,my]);
      marker.style.setProperty('--x', mx+'px');
      marker.style.setProperty('--marker-y', my+'px');
    }
    marker.replaceChildren(shell('<span aria-hidden="true">✓</span>'));
    markers.push(marker);
  }
  placements.replaceChildren(...markers);
  return targets;
}

function choose(item: Entity) {
  const previous = find(game, selected);
  const kind = itemKind(item);
  if (previous && previous.id !== item.id && canMove(previous)) {
    applyPlacement(previous.id, [item.x, item.y], item.id);
    return;
  }
  if (item.id === 'ella') return;
  if (item.id === 'counter') {
    inform('Valitse herkku tai astia suoraan hyllyltä.');
    return;
  }
  if (nearbyAction(game)?.target === item.id) {
    activateNearby(item.id);
    return;
  }
  if (kind === 'storage' && item.id !== 'counter') {
    selected = '';
    openStorage(item);
    return;
  }
  if (walkRooms[game.room].actions.some(action => action.target === item.id)) {
    inform('Kävele ensin lähemmäs.');
    return;
  }
  if (kind === 'gift') {
    apply(tap(game,item));
    birthday();
    return;
  }
  const result = tap(game,item);
  if (kind === 'cat') {
    result.reaction = item.id;
    result.effect = 'pet';
    apply(result, item.id === selected ? '' : item.id);
    sound.chime('purr',game.muted);
    return;
  }
  if (kind === 'secret') {
    apply(result);
    openDialog('Tähtikissa', '<div class="secret-art">'+character('tahti')+'</div><p>Tähtikissa piileskeli yövalossa!</p>'+control('Jatka leikkiä','close','star','primary'));
    return;
  }
  if (canMove(item) && !item.pose) result.text = definition(item.def).name + ' valittu.';
  apply(result, canMove(item) && item.id !== selected ? item.id : '');
}

type Drag = { id: string; pointer: number; x: number; y: number; startX: number; startY: number; moved: boolean; ghost?: HTMLElement; target?: string; candidates: Map<string,string> };
let drag: Drag | undefined;
let tapPoint: [number, number] | undefined;
let handledTouch = false;
const stageCoords = (clientX: number, clientY: number) => {
  const rect = board.getBoundingClientRect();
  return [(clientX - rect.left - board.clientLeft) * 100 / board.clientWidth,
    (clientY - rect.top - board.clientTop) * 100 / board.clientHeight] as [number, number];
};
const insideBoard = ([x,y]: [number,number]) => x >= 0 && x <= 100 && y >= 0 && y <= 100;
function screenPoint([x,y]: [number,number]) {
  const rect = board.getBoundingClientRect();
  return [rect.left + board.clientLeft + x * board.clientWidth / 100,
    rect.top + board.clientTop + y * board.clientHeight / 100] as const;
}

function visibleAt(node: HTMLElement, x: number, y: number, surfaceOnly: boolean) {
  const selector = surfaceOnly ? '[data-surface]' : '.figure svg :is(path,rect,ellipse,circle,polygon)';
  return Array.from(node.querySelectorAll<SVGGeometryElement>(selector)).some(shape => {
    const matrix = shape.getScreenCTM();
    return matrix && (shape.getAttribute('fill') ?? 'black') !== 'none' &&
      shape.isPointInFill(new DOMPoint(x, y).matrixTransform(matrix.inverse()));
  });
}

function cafePointerItem(x: number, y: number) {
  const nodes = placementNodes(x,y).filter(node => node.dataset.item);
  const visible = nodes.find(node => visibleAt(node,x,y,false));
  if (visible && canMove(find(game,visible.dataset.item!)!)) return visible;
  const top = nodes[0];
  return top && canMove(find(game,top.dataset.item!)!) ? top : visible;
}

function placementNodes(x: number, y: number, source?: string) {
  return document.elementsFromPoint(x,y)
    .map(node => node.closest<HTMLElement>('[data-item], [data-placement]'))
    .filter((node): node is HTMLElement => !!node && (!node.dataset.item || node.dataset.item !== source));
}

function markerAtPoint(node: HTMLElement, x: number, y: number) {
  if (!node.dataset.placement) return false;
  const mark = node.firstElementChild!.getBoundingClientRect();
  return x >= mark.left && x <= mark.right && y >= mark.top && y <= mark.bottom;
}

function fillTarget(nodes: HTMLElement[], source: string, x: number, y: number) {
  const held = find(game,source)!;
  if (!['pot','catfood','cup','bowl','coffee'].includes(held.def)) return;
  const isMatch = (node: HTMLElement) => node.dataset.item && node.dataset.item !== source &&
    fillingPair(held,find(game,node.dataset.item)!);
  const matching = nodes.filter(isMatch);
  // Pienet ja osin peittyneet astiat voi täyttää myös niiden kosketusalueelta.
  const direct = matching.find(node => visibleAt(node,x,y,false)) ?? matching[0];
  if (direct) return direct.dataset.item;
  if (!insideBoard(stageCoords(x,y))) return;
  let closest: string | undefined;
  let distance = 6;
  for (const node of sprites.querySelectorAll<HTMLElement>('[data-item]')) {
    if (!isMatch(node)) continue;
    const rect = node.getBoundingClientRect();
    const gap = Math.hypot(Math.max(rect.left-x, 0, x-rect.right), Math.max(rect.top-y, 0, y-rect.bottom));
    if (gap < distance) {
      closest = node.dataset.item;
      distance = gap;
    }
  }
  return closest;
}

function cafeTarget(x: number, y: number, source: string, foot: [number, number]) {
  const pointerHits = placementNodes(x,y,source);
  const marker = pointerHits.find(node => markerAtPoint(node,x,y));
  const fill = fillTarget(pointerHits,source,x,y);
  if (marker || fill) return marker?.dataset.placement ?? fill;
  const visible = (nodes: HTMLElement[], px: number, py: number) => nodes
    .filter(node => node.dataset.item && visibleAt(node, px, py, node.dataset.item === 'table'))
    .map(node => node.dataset.item!);
  const explicit = visible(pointerHits, x, y);
  const direct = explicit.find(id => assessDrop(game,source,id).allowed);
  if (direct && canMove(find(game,direct)!)) return direct;
  const [footX,footY] = screenPoint(foot);
  const footHits = placementNodes(footX,footY,source);
  const supporting = visible(footHits,footX,footY);
  // Pehmustetut painikealueet ja nimilaput eivät varaa lattiaa.
  return fillTarget(footHits,source,footX,footY) ?? direct ??
    explicit.find(id => !canMove(find(game, id)!)) ??
    supporting.find(id => assessDrop(game, source, id).allowed) ??
    supporting.find(id => !canMove(find(game, id)!)) ?? explicit[0];
}

function preferredSlots(target: string | undefined, point: [number, number]) {
  if (target !== 'table' && target !== 'tree') return;
  const fixture = find(game, target)!;
  return cafeSlots[target].map((slot, index) => {
    const [x,y] = fixturePoint(fixture, slot);
    return { index, distance: Math.hypot((point[0]-x)*board.clientWidth, (point[1]-y)*board.clientHeight) };
  }).sort((a,b) => a.distance - b.distance).map(slot => slot.index);
}

function applyPlacement(source: string, point: [number, number], target?: string, slots?: number[]) {
  const result = drop(game, source, ...point, target, slots);
  if (game.room === 'cafe' && !result.changed) {
    result.effect = 'return';
    result.reaction = source;
  }
  apply(result);
}
board.addEventListener('pointerdown', event => {
  tapPoint = undefined;
  handledTouch = false;
  const clicked = (event.target as HTMLElement).closest<HTMLElement>('[data-item]');
  const node = clicked && game.room === 'cafe' ? cafePointerItem(event.clientX,event.clientY) ?? clicked : clicked;
  if (!node || !event.isPrimary || event.button !== 0 || drag) return;
  const item = find(game, node.dataset.item!)!;
  if (!canMove(item) || item.id === 'ella') return;
  stopWalking();
  const [startX,anchorY] = position(item);
  const startY = game.room === 'cafe' && cafeAnchor(item) === undefined
    ? anchorY + cafeSize(item) * .28 * 100 / board.clientHeight : anchorY;
  const [x,y] = stageCoords(event.clientX,event.clientY);
  drag = { id:item.id,pointer:event.pointerId,x,y,startX,startY,moved:false,candidates:new Map() };
});
board.addEventListener('pointermove', event => {
  if (!drag || drag.pointer !== event.pointerId) return;
  const [x,y] = stageCoords(event.clientX,event.clientY);
  const rect = board.getBoundingClientRect();
  if (!drag.moved && Math.hypot((x-drag.x)*rect.width/100,(y-drag.y)*rect.height/100) < 7) return;
  if (!drag.moved) {
    board.setPointerCapture(event.pointerId);
    drag.moved = true;
    const old = [...sprites.children].find(node => (node as HTMLElement).dataset.item === drag!.id) as HTMLElement;
    const ghost = old.cloneNode(true) as HTMLElement;
    ghost.removeAttribute('data-item');
    ghost.setAttribute('aria-hidden','true');
    ghost.tabIndex = -1;
    ghost.classList.add('ghost');
    if (game.room === 'cafe' && cafeAnchor(find(game, drag.id)!) === undefined) {
      ghost.style.setProperty('--anchor', '-86%');
    }
    old.classList.add('held');
    sprites.append(ghost);
    drag.ghost = ghost;
    drag.candidates = showPlacements(drag.id);
    if (game.room === 'cafe') feedback.setAttribute('aria-live', 'off');
    inform(placementHint(drag.candidates, drag.id, true));
  }
  drag.ghost!.style.setProperty('--x',(drag.startX+x-drag.x)+'%');
  drag.ghost!.style.setProperty('--y',(drag.startY+y-drag.y)+'%');
  const point: [number, number] = [drag.startX+x-drag.x, drag.startY+y-drag.y];
  const target = game.room === 'cafe' ? cafeTarget(event.clientX, event.clientY, drag.id, point)
    : hit(event.clientX,event.clientY,drag);
  if (game.room === 'cafe') {
    const evaluation = assessDrop(game, drag.id, target, ...point, preferredSlots(target, [x,y]));
    const allowed = insideBoard([x,y]) && evaluation.allowed;
    const [markX,markY] = evaluation.allowed && evaluation.slot !== undefined && (target === 'table' || target === 'tree')
      ? fixturePoint(find(game, target)!, cafeSlots[target][evaluation.slot]) : point;
    preview.hidden = false;
    preview.style.left = Math.max(2, Math.min(98, markX))+'%';
    preview.style.top = Math.max(2, Math.min(98, markY))+'%';
    preview.classList.toggle('blocked', !allowed);
    preview.textContent = allowed ? '✓' : '×';
    inform(!insideBoard([x,y]) ? 'Tavara jäi paikalleen.' :
      evaluation.allowed ? 'Päästä irti · ' + evaluation.hint : evaluation.reason);
  }
  if (target !== drag.target) {
    drag.target = target;
    const hint = target && drag.candidates.get(target);
    for (const marker of placements.querySelectorAll<HTMLButtonElement>('button')) {
      marker.classList.toggle('placement-hover', marker.dataset.placement === target);
    }
    if (game.room !== 'cafe') inform(hint ? 'Päästä irti · ' + hint : placementHint(drag.candidates, drag.id, true));
  }
});
function hit(x: number,y: number, held: Drag) {
  const nodes = placementNodes(x,y,held.id);
  const marker = nodes.find(node => markerAtPoint(node,x,y));
  const fill = fillTarget(nodes,held.id,x,y);
  if (marker || fill) return marker?.dataset.placement ?? fill;
  const candidates = nodes
    .map(node => node.dataset.placement ?? node.dataset.item)
    .filter((id): id is string => !!id && id !== held.id);
  return candidates.find(id => held.candidates.has(id)) ?? candidates[0];
}
function endDrag(event: PointerEvent, cancel: boolean) {
  if (!drag || event.pointerId !== drag.pointer) return;
  const held = drag;
  drag = undefined;
  if (!held.moved) return;
  if (board.hasPointerCapture(event.pointerId)) board.releasePointerCapture(event.pointerId);
  held.ghost?.remove();
  preview.hidden = true;
  feedback.setAttribute('aria-live', 'polite');
  if (cancel) {
    apply({text:'Siirto peruttu. Tavara jäi paikalleen.',changed:false,reaction:held.id,effect:'return'});
    return;
  }
  const [x,y] = stageCoords(event.clientX,event.clientY);
  const point: [number, number] = [held.startX+x-held.x,held.startY+y-held.y];
  if (!insideBoard([x,y])) {
    apply({text:'Tavara jäi paikalleen.',changed:false,reaction:held.id,effect:'return'});
    return;
  }
  const target = game.room === 'cafe' ? cafeTarget(event.clientX,event.clientY,held.id,point) : hit(event.clientX,event.clientY,held);
  sound.unlock();
  applyPlacement(held.id, point, target, game.room === 'cafe' ? preferredSlots(target, [x,y]) : undefined);
}
board.addEventListener('pointerup', event => {
  const moved = drag?.moved;
  endDrag(event,false);
  if (moved) return;
  const [x,y] = tapPoint = [event.clientX,event.clientY];
  if (event.pointerType !== 'touch' || !event.isPrimary || game.room !== 'cafe') return;
  const node = (event.target as HTMLElement).closest<HTMLElement>('[data-nearby], [data-placement], [data-item]');
  sound.unlock();
  if (node?.dataset.nearby) activateNearby(node.dataset.nearby);
  else if (selected && placeFromTap(event.target as HTMLElement,x,y)) {
    handledTouch = true;
    return;
  } else if (node?.dataset.placement) choose(find(game,node.dataset.placement)!);
  else if (node?.dataset.item) {
    const visible = cafePointerItem(x,y) ?? node;
    choose(find(game,visible.dataset.item!)!);
  } else return;
  handledTouch = true;
});
board.addEventListener('pointercancel', event => endDrag(event,true));
board.addEventListener('lostpointercapture', event => {
  if (event.target === board) endDrag(event,true);
});
window.addEventListener('pointerup', event => {
  if (!drag?.moved) endDrag(event,false);
});
window.addEventListener('pointercancel', event => endDrag(event,true));
window.addEventListener('resize', () => {
  if (drag?.moved) return;
  if (game.room === 'cafe') draw();
  else showPlacements(selected);
});

function activateNearby(id: string) {
  if (drag || selected || nearbyAction(game)?.target !== id) return;
  const target = find(game, id)!;
  stopWalking();
  sound.unlock();
  if (itemKind(target) === 'storage') openStorage(target);
  else apply(useNearbyAction(game, id));
}

function updateDepthControls() {
  for (const button of walkControls.querySelectorAll<HTMLButtonElement>('[data-walk="ArrowUp"],[data-walk="ArrowDown"]')) {
    button.classList.toggle('ready', canChangeWalkLevel(game, button.dataset.walk === 'ArrowUp' ? 'back' : 'front'));
  }
}

function updateWalk(move: () => boolean, animateLevel = false) {
  const room = game.room;
  const attached = ella().parent;
  const pose = ella().pose;
  if (!move()) return false;
  if (room !== game.room) {
    selected = '';
    reaction = '';
    draw({ text: rooms.find(entry => entry.id === game.room)!.name+'.', changed: true });
    persist();
  } else if (attached || pose !== ella().pose) {
    draw();
  } else {
    const carried = children(game, 'ella', 'carry');
    for (const item of [ella(), ...carried]) {
      const node = sprites.querySelector<HTMLElement>('[data-item="'+item.id+'"]')!;
      node.classList.toggle('step-depth', animateLevel);
      placeSprite(node, item, ...position(item));
      const marker = item.id === 'ella' && placements.querySelector<HTMLElement>('[data-placement="ella"]');
      if (marker) positionEllaMarker(marker, node);
    }
    updateDepthControls();
    const held = selected ? find(game,selected) : undefined;
    if (held && carried.some(item => fillingPair(held,item))) showPlacements(selected);
    if (!selected && (nearbyAction(game)?.target ?? '') !== actionMarker) showPlacements('');
  }
  return true;
}

const arrows = new Set(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight']);
const heldDirections = new Map<string | number, -1 | 1>();
let walkFrame = 0;
let lastStep = 0;
function stepWalk(now: number) {
  const direction = [...heldDirections.values()].at(-1);
  if (!direction) return;
  const elapsed = Math.max(0, Math.min(now - lastStep, 40));
  const moved = updateWalk(() => walk(game, direction * elapsed * .047));
  sprites.querySelector('.player')?.classList.toggle('walking', moved);
  lastStep = now;
  walkFrame = requestAnimationFrame(stepWalk);
}
function stopWalking(input?: string | number) {
  if (input === undefined) heldDirections.clear();
  else heldDirections.delete(input);
  if (heldDirections.size) return;
  cancelAnimationFrame(walkFrame);
  walkFrame = 0;
  sprites.querySelector('.player')?.classList.remove('walking');
  persist();
}
function startWalking(key: string, input?: string | number) {
  if (drag || dialog.open || document.hidden) return;
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const level = key === 'ArrowUp' ? 'back' : 'front';
    const hint = walkRooms[game.room].back.blockedHint;
    if (updateWalk(() => changeWalkLevel(game, level), true)) {
      if (feedback.textContent === hint) inform('Ella siirtyi taaemmas.');
      persist();
    } else if (level === 'back' && walkLevel(ella()) === 'front' && hint) inform(hint);
    return;
  }
  const direction = key === 'ArrowLeft' ? -1 : 1;
  updateWalk(() => walk(game, direction * 2));
  if (input === undefined) { persist(); return; }
  heldDirections.set(input, direction);
  if (!walkFrame) {
    lastStep = performance.now();
    walkFrame = requestAnimationFrame(stepWalk);
  }
}
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || dialog.open || event.altKey || event.ctrlKey || event.metaKey || drag) return;
  const target = event.target instanceof Element ? event.target : undefined;
  if (target?.closest('input,select,textarea,[contenteditable]')) return;
  if (arrows.has(event.key)) {
    event.preventDefault();
    if (!event.repeat) {
      board.focus({preventScroll:true});
      startWalking(event.key, event.key);
    }
    return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && actionMarker && !selected &&
      !target?.closest('button:not(.player),a[href]')) {
    event.preventDefault();
    if (!event.repeat) activateNearby(actionMarker);
  }
});
window.addEventListener('keyup', event => {
  if (heldDirections.has(event.key)) stopWalking(event.key);
});
window.addEventListener('blur', () => stopWalking());
walkControls.addEventListener('pointerdown', event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-walk]');
  if (!button || event.button !== 0) return;
  button.setPointerCapture(event.pointerId);
  startWalking(button.dataset.walk!, event.pointerId);
});
for (const event of ['pointerup','pointercancel','lostpointercapture'] as const) {
  walkControls.addEventListener(event, event => {
    if (heldDirections.has(event.pointerId)) stopWalking(event.pointerId);
  });
}
walkControls.addEventListener('click', event => {
  const key = (event.target as HTMLElement).closest<HTMLElement>('[data-walk]')?.dataset.walk;
  if (key && event.detail === 0) startWalking(key);
});

let dialogFocus: HTMLElement | null = null;
function openDialog(title: string, body: string, css = '') {
  stopWalking();
  dialog.className = css;
  dialog.replaceChildren(shell('<div class="dialog-inner"><button type="button" class="close" data-action="close" aria-label="Sulje">×</button><h2 id="dialog-title">'+title+'</h2>'+body+'</div>'));
  if (!dialog.open) {
    dialogFocus = document.activeElement as HTMLElement | null;
    dialog.showModal();
  }
}
dialog.addEventListener('close', () => {
  if (dialogFocus?.isConnected) dialogFocus.focus();
});
function openStorage(item: Entity) {
  const stored = storageItems(game,item.id);
  openDialog(definition(item.def).name, stored.length
    ? '<div class="dialog-actions">'+stored.map((child,index) =>
      control(itemName(child),'take:'+index+':'+item.id,definition(child.def).art)).join('')+'</div>'
    : '<p>Tyhjä. Vedä tavara kalusteeseen, niin se pysyy tallessa.</p>');
}
function birthday() {
  openDialog('Hyvää 9-vuotissyntymäpäivää, Ella!',
    '<div class="confetti" aria-hidden="true">'+Array.from({length: 30},(_, i) =>
      '<i style="--i:'+i+';--cx:'+((i*37)%101)+'%;--cy:'+((i*23)%74)+'%"></i>').join('')+'</div>'+
    '<div class="party-art">'+character('nova','glitter')+character('luna')+birthdayCake()+character('mango')+character('ella','party')+'</div>'+
    '<p>Yhdeksän kynttilää ja kokonainen maailma omaa leikkiä.</p>'+
    '<div class="dialog-actions">'+control('Juhli uudestaan','party','gift','primary')+control('Jatka leikkiä','close')+'</div>','birthday');
  sound.chime('party',game.muted);
}
function recover() {
  const items = game.entities.filter(item => canMove(item) && itemKind(item) !== 'person' && itemKind(item) !== 'cat');
  const menu = document.createElement('select');
  menu.id = 'recover-item';
  menu.setAttribute('aria-label','Haettava esine');
  for (const [index,item] of items.entries()) {
    const option = new Option((item.dirty ? 'Likainen ' : '')+definition(item.def).name+' · '+rooms.find(room => room.id === item.room)!.name, String(index));
    menu.add(option);
  }
  openDialog('Hae tavara takaisin','<p>Valittu tavara tuodaan tämän huoneen lattialle.</p><div id="recover-select"></div>'+control('Tuo tavara','recover-confirm','door','primary'));
  dialog.querySelector('#recover-select')!.append(menu);
}
function bring() {
  const people = game.entities.filter(item => ['person','cat'].includes(itemKind(item)) && item.room !== game.room);
  openDialog('Tuo hahmo tänne',people.length
    ? '<div class="dialog-actions">'+people.map((item,index) => control(definition(item.def).name,'bring:'+index,itemKind(item) === 'cat' ? 'paw' : 'heart')).join('')+'</div>'
    : '<p>Kaikki hahmot ovat jo tässä huoneessa.</p>');
}

function action(key: string) {
  const [name,value,location] = key.split(':');
  switch (name) {
    case 'room': {
      if (!rooms.some(room => room.id === value)) return;
      stopWalking();
      enterRoom(game, value as Room);
      apply({text:rooms.find(room => room.id === value)!.detail+'.',changed:true});
      break;
    }
    case 'move':
      openDialog('Siirrä huoneeseen', '<div class="dialog-actions">'+rooms.filter(room => room.id !== game.room).map(room => control(room.name,'transfer:'+room.id,room.icon)).join('')+'</div>');
      break;
    case 'transfer': {
      dialog.close();
      const result = transfer(game,selected,value as Room);
      if (result.changed) enterRoom(game, value as Room);
      apply(result);
      break;
    }
    case 'bring': {
      if (value === undefined) { bring(); break; }
      const people = game.entities.filter(item => ['person','cat'].includes(itemKind(item)) && item.room !== game.room);
      const item = people[Number(value)];
      if (item) { dialog.close(); apply(transfer(game,item.id,game.room)); }
      break;
    }
    case 'recover':
      recover();
      break;
    case 'recover-confirm': {
      const index = Number(dialog.querySelector<HTMLSelectElement>('#recover-item')!.value);
      const item = game.entities.filter(item => canMove(item) && itemKind(item) !== 'person' && itemKind(item) !== 'cat')[index];
      if (item) { dialog.close(); apply(transfer(game,item.id,game.room)); }
      break;
    }
    case 'take': {
      const parent = find(game,location);
      const item = parent && storageItems(game,parent.id)[Number(value)];
      if (parent && item) {
        dialog.close();
        apply(takeStored(game,parent,item),item.id);
      }
      break;
    }
    case 'cafe': {
      game.cafeOpen = !game.cafeOpen;
      const guest = game.cafeOpen && !find(game,'aava') ? invite(game,'aava') : undefined;
      apply({text:game.cafeOpen ? 'Kahvila on auki! '+(guest?.text ?? '') : 'Kahvila suljettiin. Leikki jatkuu.',changed:true,reaction:guest?.reaction,effect:'sign'});
      break;
    }
    case 'guest': apply(invite(game,'aava')); break;
    case 'leave-cafe': applyPlacement(selected, [0,0], 'exit'); break;
    case 'fan': apply(invite(game,'sumi')); break;
    case 'artist': apply(invite(game,'nova')); break;
    case 'restock': apply(restock(game)); break;
    case 'recipes':
      openDialog('Keittiön reseptit','<ul class="recipe-list">'+recipes.map(recipe =>
        '<li><span>'+art(definition(recipe.device).art)+'</span><div><strong>'+definition(recipe.output).name+'</strong><br>'+definition(recipe.device).name+' · '+recipe.ingredients.map(id=>definition(id).name).join(' + ')+'</div></li>').join('')+'</ul><p>Vedä ainekset laitteeseen. Kävele laitteen luo ja napauta ✓.</p>');
      break;
    case 'concert': {
      if (!game.concert && !children(game,'platform','seat').some(item => itemKind(item) === 'person')) {
        apply({text:'Valitse Ellalle Esiintymään lavalla tai siirrä ystävä lavalle ennen keikkaa.',changed:false});
        break;
      }
      game.concert = !game.concert;
      if (!game.concert) game.effect = false;
      apply({text:game.concert ? 'Kuunvalon pop alkaa!' : 'Kiitos keikasta! Musiikki ja efektit päättyivät.',changed:true});
      break;
    }
    case 'lights':
      game.lights = game.lights === 'pink' ? 'blue' : 'pink';
      apply({text:game.lights === 'blue' ? 'Taivaansiniset lavavalot.' : 'Pinkit lavavalot.',changed:true});
      break;
    case 'effect':
      if (!game.concert) { apply({text:'Aloita keikka, niin voit käynnistää konfetin.',changed:false}); break; }
      game.effect = !game.effect;
      apply({text:game.effect ? 'Konfetti tanssii!' : 'Konfetti sammui.',changed:true});
      break;
    case 'clock':
      openDialog('Päivä '+game.day,'<div class="dialog-actions">'+phases.map(([time,label],index) =>
        control(time+' · '+label,'phase:'+index,index>=3?'moon':'sun',index===game.phase?'primary':'')).join('')+'</div>'+
        control('Aloita seuraava aamu','morning','sun'));
      break;
    case 'phase': dialog.close(); apply(phase(game,Number(value))); break;
    case 'morning': dialog.close(); apply(nextDay(game)); break;
    case 'mute': {
      game.muted = !game.muted;
      apply({text:game.muted ? 'Äänet pois.' : 'Äänet päällä.',changed:true},selected);
      if (dialog.open) settings();
      break;
    }
    case 'settings': settings(); break;
    case 'reset':
      openDialog('Aloita alusta?','<p>Huoneet ja leikit palaavat alkutilaan.</p><div class="dialog-actions">'+control('Peruuta','close','heart','primary')+control('Aloita alusta','reset-confirm')+'</div>');
      break;
    case 'reset-confirm':
      game = newGame();
      dialog.close();
      apply({text:'Tervetuloa takaisin kissakahvilaan!',changed:false});
      persist(true);
      break;
    case 'party':
      if (dialog.classList.contains('birthday')) {
        game.birthday++;
        persist();
        birthday();
      }
      break;
    case 'close': dialog.close(); break;
    case 'deselect': apply({text:'Valinta peruttu.',changed:false}); break;
  }
}
function settings() {
  const availability = offlineReady ? 'Valmis offline-leikkiin.' : offlineFailed ? 'Offline-tila ei vielä onnistunut.' : 'Offline-tila valmistuu tuotantoversiossa.';
  openDialog('Asetukset','<p id="offline-state" role="status">'+availability+'</p><label class="volume">Äänenvoimakkuus <input type="range" min="0" max="100" value="'+Math.round(game.volume*100)+'" id="volume"></label>'+
    '<div class="dialog-actions">'+control(game.muted?'Palauta äänet':'Mykistä','mute','note')+
    control('Aloita alusta','reset','gear')+control('Hae tavara','recover','door')+'</div>');
}
app.addEventListener('click',event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!button) return;
  sound.unlock();
  if (button.dataset.nearby) activateNearby(button.dataset.nearby);
  if (button.dataset.action) action(button.dataset.action);
  const itemId = button.dataset.placement ?? button.dataset.item;
  if (itemId) {
    const item = find(game,itemId);
    if (item) choose(item);
  }
  if (event.detail === 0 && !dialog.open && !button.isConnected) {
    const current = Array.from(app.querySelectorAll<HTMLButtonElement>('button')).find(node =>
      (itemId && node.dataset.item === itemId) ||
      (button.dataset.action && node.dataset.action === button.dataset.action));
    (current ?? (button.dataset.nearby ? sprites.querySelector<HTMLElement>('.player') : undefined))?.focus();
  }
});
function placeFromTap(node: HTMLElement, x: number, y: number) {
  const clicked = node.closest<HTMLElement>('[data-nearby], [data-placement], [data-item]');
  if (clicked && (clicked.dataset.nearby || markerAtPoint(clicked,x,y) ||
      (clicked.dataset.item === selected && visibleAt(clicked,x,y,false)))) return false;
  const point = stageCoords(x, y);
  const fill = fillTarget(placementNodes(x,y,selected),selected,x,y);
  if (fill) {
    sound.unlock();
    applyPlacement(selected,point,fill);
    return true;
  }
  if (game.room !== 'cafe' || clicked?.dataset.placement) return false;
  const target = cafeTarget(x, y, selected, point);
  const attempted = assessDrop(game, selected, target, ...point);
  if (!target && !attempted.allowed) apply({text:'Valinta peruttu. Kokeile lattiaa.',changed:false});
  else applyPlacement(selected, point, target, preferredSlots(target, point));
  return true;
}
board.addEventListener('click', event => {
  const [x,y] = tapPoint ?? [event.clientX, event.clientY];
  tapPoint = undefined;
  if (handledTouch && event.detail) {
    handledTouch = false;
    event.stopPropagation();
  } else if (selected && event.detail) {
    if (placeFromTap(event.target as HTMLElement, x, y)) event.stopPropagation();
    else if (event.target === board) apply({text:'Valinta peruttu.',changed:false});
  } else if (game.room === 'cafe' && event.detail) {
    const clicked = (event.target as HTMLElement).closest<HTMLElement>('[data-item]');
    const visible = clicked && cafePointerItem(x, y);
    if (visible && visible !== clicked) {
      sound.unlock();
      choose(find(game, visible.dataset.item!)!);
      event.stopPropagation();
    }
  } else if (event.target === board && selected) apply({text:'Valinta peruttu.',changed:false});
});
dialog.addEventListener('input',event => {
  const input = event.target as HTMLInputElement;
  if (input.id === 'volume') {
    game.volume = Number(input.value)/100;
    sound.update(game.concert && !quiet,game.muted,game.volume);
    persist();
  }
});
document.addEventListener('visibilitychange', () => {
  quiet = document.hidden;
  if (quiet) stopWalking();
  draw();
});
window.addEventListener('pagehide', () => { sound.stop(); stopWalking(); });
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const refreshOffline = () => {
    offlineReady = Boolean(navigator.serviceWorker.controller);
    const status = dialog.querySelector('#offline-state');
    if (offlineReady && status) status.textContent = 'Valmis offline-leikkiin.';
  };
  navigator.serviceWorker.addEventListener('controllerchange',refreshOffline);
  refreshOffline();
  void navigator.serviceWorker.register('./sw.js').catch(() => {
    offlineFailed = true;
    const status = dialog.querySelector('#offline-state');
    if (status) status.textContent = 'Offline-tila ei vielä onnistunut.';
    inform('Offline-valmius ei vielä onnistunut. Kokeile ladata sivu uudelleen.');
  });
}
draw();
inform(initialMessage);
