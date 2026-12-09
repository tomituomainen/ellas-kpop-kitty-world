import './style.css';
import { art, birthdayCake, character, roomArt } from './art';
import { Sounds } from './audio';
import { definition, phases, recipes, rooms, walkRooms } from './content';
import type { Room } from './content';
import { assessDrop, canChangeWalkLevel, canMove, changeWalkLevel, children, drop, enterRoom, find, invite, itemKind, nearbyAction, newGame, nextDay, phase, readSave, restock, stageSeatX, tap, transfer, useNearbyAction, walk, walkLevel, writeSave } from './state';
import type { Entity, Result } from './state';

const app = document.querySelector<HTMLElement>('#app')!;
const loaded = readSave({
  getItem: key => localStorage.getItem(key),
});
let game = loaded.game;
let lastSaved = JSON.stringify(game);
let resetPending = false;
let selected = '';
let reaction = '';
let quiet = false;
let offlineReady = false;
let offlineFailed = false;
let renderedRoom: Room | undefined;
const sound = new Sounds();
const initialMessage = loaded.notice || 'Kävele Ellalla nuolilla tai silitä Lunaa napauttamalla.';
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
  '<section class="layout"><div class="room-card"><header class="room-head" id="room-head"></header><div class="board" id="board" aria-label="Leikkihuone" role="group" tabindex="-1" aria-keyshortcuts="Enter Space"><div class="scenery" id="scenery"></div><div class="tint"></div><div id="sprites"></div><div class="effects" id="effects"></div><div id="placements"></div></div>'+
  '<div class="walk-controls" id="walk-controls" role="group" aria-label="Ohjaa Ellaa"><span>Ohjaa Ellaa</span><button type="button" data-walk="ArrowLeft" aria-label="Kävele vasemmalle">←</button><button type="button" data-walk="ArrowUp" aria-label="Siirry taaemmas">↑</button><button type="button" data-walk="ArrowDown" aria-label="Palaa etualalle">↓</button><button type="button" data-walk="ArrowRight" aria-label="Kävele oikealle">→</button></div>'+
  '<div class="message"><span class="message-icon">'+art('star','#ffdd8e')+'</span><span id="feedback" aria-live="polite"></span></div></div>'+
  '<aside class="tools" aria-label="Huoneen toiminnot"><div class="tools-inner" id="tools"></div></aside></section>'+
  '<dialog id="dialog" aria-labelledby="dialog-title"></dialog>'));
const top = document.querySelector<HTMLElement>('#top-actions')!;
const nav = document.querySelector<HTMLElement>('#rooms')!;
const head = document.querySelector<HTMLElement>('#room-head')!;
const board = document.querySelector<HTMLElement>('#board')!;
const scenery = document.querySelector<HTMLElement>('#scenery')!;
const sprites = document.querySelector<HTMLElement>('#sprites')!;
const effects = document.querySelector<HTMLElement>('#effects')!;
const placements = document.querySelector<HTMLElement>('#placements')!;
const tools = document.querySelector<HTMLElement>('#tools')!;
const feedback = document.querySelector<HTMLElement>('#feedback')!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const walkControls = document.querySelector<HTMLElement>('#walk-controls')!;
const ella = () => find(game, 'ella')!;
let actionMarker = '';

function inform(message: string) {
  feedback.textContent = message;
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
  head.replaceChildren(shell('<div><h2>'+room.title+'</h2><p>'+room.detail+'</p></div>'+
    '<div class="room-chip">'+art(room.icon)+'<span>'+(game.room === 'cafe' ? game.cafeOpen ? 'Auki' : 'Suljettu' : phases[game.phase][1])+'</span></div>'));
  if (renderedRoom !== game.room) {
    scenery.replaceChildren(shell(roomArt(game.room)));
    renderedRoom = game.room;
  }
  board.classList.toggle('night', night);
  board.classList.toggle('concert', activeConcert);
  board.classList.toggle('blue', game.lights === 'blue');
  effects.classList.toggle('sparkling', activeConcert && game.effect);

  sprites.replaceChildren(...game.entities.filter(item =>
    item.room === game.room && item.link !== 'store').map(sprite));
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
      ? '<p class="selected-name"></p>'+control('Siirrä huoneeseen','move','door')+control('Peru valinta','deselect')
      : '<p>Vedä esineitä tai valitse toinen hahmo siirrettäväksi.</p>'+control('Tuo hahmo tänne','bring','door'))+
    '</div>'));
  if (localSelection) tools.querySelector('.selected-name')!.textContent = definition(selectedItem.def).name;
  const targets = showPlacements(localSelection ? selected : '');
  updateDepthControls();
  if (after || localSelection) {
    const hint = localSelection ? placementHint(targets, selected) : '';
    inform([after?.text, hint].filter(Boolean).join(' '));
  }
  sound.update(game.concert && !quiet, game.muted, game.volume);
}

function position(item: Entity): [number, number] {
  const parent = item.parent ? find(game, item.parent) : undefined;
  if (!parent) return [item.x,item.y];
  const [x,y] = position(parent);
  const index = children(game, parent.id, item.link).indexOf(item);
  if (item.link === 'carry') return [Math.min(x+5,95), hasFootAnchor(parent) ? y-11 : Math.min(y+4,89)];
  if (item.link === 'input') return [x-4+index*8, y+5];
  if (item.link === 'surface') return [x-6+index*4, y-2];
  if (itemKind(parent) === 'stage') {
    return [stageSeatX(parent,index), item.id === 'ella' ? walkRooms.stage.back.y : y+3];
  }
  return [x,y-3];
}

const hasFootAnchor = (item: Entity) => item.id === 'ella' && (!item.parent || item.parent === 'platform');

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
  const name = (item.dirty ? 'Likainen ' : '') + d.name;
  button.setAttribute('aria-label', name);
  button.title = name;
  button.style.setProperty('--size', (item.link === 'carry' || item.link === 'input' || item.link === 'surface' ? size * .72 : size)+'%');
  placeSprite(button, item, x, y);
  if (canMove(item)) button.setAttribute('aria-pressed', String(isElla || item.id === selected));
  const visual = isCharacter ? character(item.def,item.outfit,item.pose) : art(d.art,item.dirty ? '#c8a9c5' : d.color);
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
  button.style.zIndex = String(layer);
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
  draw(result);
  if (result.changed) persist();
  if (result.reaction) sound.chime('happy', game.muted);
}
function placementHint(targets: Map<string, string>, source: string, dragging = false) {
  if (!targets.size) return dragging ? 'Päästä irti vapaassa kohdassa.' : 'Vedä vapaaseen kohtaan tai siirrä huoneeseen.';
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
  for (const sprite of sprites.querySelectorAll<HTMLButtonElement>('[data-item]')) {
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
    marker.style.setProperty('--marker-y', (sprite.offsetTop - height * .08 - 25)+'px');
    if (id === 'ella') positionEllaMarker(marker, sprite);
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
    apply(drop(game, previous.id, item.x, item.y, item.id));
    return;
  }
  if (item.id === 'ella') return;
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
  if (kind === 'door' && find(game,'aava')?.room === 'cafe') {
    const guest = find(game,'aava')!;
    transfer(game,guest.id,'home');
    game.room = 'cafe';
    draw({text:'Aava lähti kotiin. Voit kutsua hänet uudestaan.',changed:true});
    persist();
    return;
  }
  const result = tap(game,item);
  if (kind === 'cat') {
    result.reaction = item.id;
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
const stageCoords = (clientX: number, clientY: number) => {
  const rect = board.getBoundingClientRect();
  return [(clientX - rect.left) * 100 / rect.width,(clientY - rect.top) * 100 / rect.height];
};
board.addEventListener('pointerdown', event => {
  const node = (event.target as HTMLElement).closest<HTMLElement>('[data-item]');
  if (!node || !event.isPrimary || event.button !== 0 || drag) return;
  const item = find(game, node.dataset.item!)!;
  if (!canMove(item) || item.id === 'ella') return;
  stopWalking();
  const [startX,startY] = position(item);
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
    old.classList.add('held');
    sprites.append(ghost);
    drag.ghost = ghost;
    drag.candidates = showPlacements(drag.id);
    inform(placementHint(drag.candidates, drag.id, true));
  }
  drag.ghost!.style.setProperty('--x',(drag.startX+x-drag.x)+'%');
  drag.ghost!.style.setProperty('--y',(drag.startY+y-drag.y)+'%');
  const target = hit(event.clientX,event.clientY,drag);
  if (target !== drag.target) {
    drag.target = target;
    const hint = target && drag.candidates.get(target);
    for (const marker of placements.querySelectorAll<HTMLButtonElement>('button')) {
      marker.classList.toggle('placement-hover', marker.dataset.placement === target);
    }
    inform(hint ? 'Päästä irti · ' + hint : placementHint(drag.candidates, drag.id, true));
  }
});
function hit(x: number,y: number, held: Drag) {
  const candidates = document.elementsFromPoint(x,y)
    .map(node => node.closest<HTMLElement>('[data-placement], [data-item]'))
    .map(node => node?.dataset.placement ?? node?.dataset.item)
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
  if (cancel) {
    apply({text:'Siirto peruttu. Tavara jäi paikalleen.',changed:false});
    return;
  }
  const [x,y] = stageCoords(event.clientX,event.clientY);
  const target = hit(event.clientX,event.clientY,held);
  if (x < 0 || x > 100 || y < 0 || y > 100) {
    apply({text:'Tavara jäi paikalleen.',changed:false});
    return;
  }
  sound.unlock();
  apply(drop(game,held.id,held.startX+x-held.x,held.startY+y-held.y,target));
}
board.addEventListener('pointerup', event => endDrag(event,false));
board.addEventListener('pointercancel', event => endDrag(event,true));
board.addEventListener('lostpointercapture', event => {
  if (event.target === board) endDrag(event,true);
});
window.addEventListener('pointerup', event => {
  if (!drag?.moved) endDrag(event,false);
});
window.addEventListener('pointercancel', event => endDrag(event,true));
window.addEventListener('resize', () => {
  if (!drag?.moved) showPlacements(selected);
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
    for (const item of [ella(), ...children(game, 'ella', 'carry')]) {
      const node = sprites.querySelector<HTMLElement>('[data-item="'+item.id+'"]')!;
      node.classList.toggle('step-depth', animateLevel);
      placeSprite(node, item, ...position(item));
      const marker = item.id === 'ella' && placements.querySelector<HTMLElement>('[data-placement="ella"]');
      if (marker) positionEllaMarker(marker, node);
    }
    updateDepthControls();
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
  const stored = children(game,item.id,'store');
  openDialog(definition(item.def).name, stored.length
    ? '<div class="dialog-actions">'+stored.map((child,index) =>
      control(definition(child.def).name,'take:'+index+':'+item.id,definition(child.def).art)).join('')+'</div>'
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
      const item = parent && children(game,parent.id,'store')[Number(value)];
      if (parent && item) {
        dialog.close();
        apply(drop(game,item.id,Math.min(parent.x+8,92),Math.min(parent.y+13,86)),item.id);
      }
      break;
    }
    case 'cafe': {
      game.cafeOpen = !game.cafeOpen;
      const guest = game.cafeOpen && !find(game,'aava') ? invite(game,'aava') : undefined;
      apply({text:game.cafeOpen ? 'Kahvila on auki! '+(guest?.text ?? '') : 'Kahvila suljettiin. Leikki jatkuu.',changed:true,reaction:guest?.reaction});
      break;
    }
    case 'guest': apply(invite(game,'aava')); break;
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
board.addEventListener('click', event => {
  if (event.target === board && selected) apply({text:'Valinta peruttu.',changed:false});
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
