import './style.css';
import { art, birthdayCake, character, homeBookPage, homeRings, roomArt, stageEffectsArt } from './art';
import { Sounds } from './audio';
import { chooseTicMove, emptyTicBoard, ticWin } from './tic';
import { cafeDishwasher, cafePlaces, cafeSlots, definition, kitchenCrumbs, kitchenShelfSlots, kitchenSpill, recipes, rooms, stageLights, walkRooms } from './content';
import type { Def, Room } from './content';
import { advanceDayTime, assessDrop, BACKUP, canMove, canSayGoodbye, changeWalkLevel, children, cook, costumeKinds, costumeOnElla, dayHour, dayPhase, drop, ellaIsSleeping, enterRoom, fillingPair, find, followRoute, hasPerformer, invite, isCostume, isHomeClothing, isOnKitchenToolShelf, itemKind, nearbyAction, neighborRoom, newGame, nextDay, playAtHome, readSave, recipeState, restock, returnCostume, roamVisitors, SAVE, sayGoodbye, serving, stageSeatX, stopHomePlay, storageItems, takeStored, tap, toggleConcert, toggleConfetti, toggleStageLights, transfer, useRoomAction, visitors, wakeElla, walk, walkLevel, walkTo, WALK_ROUTE_EDGE, wearFromHomeCabinet, wornCostume, writeSave } from './state';
import { advanceCafeTime, operateDishwasher, toggleCafe } from './state';
import type { Effect, Entity, Result, Side } from './state';

const app = document.querySelector<HTMLElement>('#app')!;
const observedSaves = new Map<string,string | null>();
const loaded = readSave({
  getItem: key => {
    const value = localStorage.getItem(key);
    observedSaves.set(key,value);
    if (key === SAVE) observedSaves.set(BACKUP,localStorage.getItem(BACKUP));
    return value;
  },
});
let game = loaded.game;
let lastSaved = JSON.stringify(game);
let resetPending = false;
let selected = '';
let reaction = '';
let reactionEffect: Effect | undefined;
let quiet = document.hidden;
let offlineReady = false;
let offlineFailed = false;
let renderedRoom: Room | undefined;
let recipeDevice = '';
let completedDish = '';
let recipeCompletionTimer = 0;
let fridgeOpen = false;
const floorRoom = () => game.room === 'cafe' || game.room === 'kitchen';
const roomStatus = () => floorRoom() || game.room === 'stage' || game.room === 'home';
const sound = new Sounds();
const currentStageLight = () => stageLights.find(light => light.id === game.lights)!;
const roomArrivalMessage = () => game.room === 'stage' && game.concert ? 'Keikka käynnissä!' : '';
const shell = (markup: string) => {
  const box = document.createElement('template');
  box.innerHTML = markup;
  return box.content;
};
function control(label: string, action: string, icon?: string, extra = '', color?: string) {
  return '<button class="control '+extra+'" type="button" data-action="'+action+'">'+(icon ? art(icon,color) : '')+'<span>'+label+'</span></button>';
}

app.replaceChildren(shell(
  '<section class="layout"><div class="room-card" id="room-card"><header class="topbar"><div class="room-head" id="room-summary"><h2 id="room-title"></h2><span id="feedback" aria-live="polite"></span><div class="room-chip" hidden><span id="room-phase"></span></div></div><div class="top-actions" id="top-actions"></div></header>'+ 
  '<div class="board" id="board" aria-label="Leikkihuone" role="group" tabindex="-1" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter Space"><div class="scenery" id="scenery"></div><div class="tint"></div><div class="daylight"></div><div id="sprites"></div><div class="effects" id="effects" aria-hidden="true"></div><div id="placements"></div><div id="routes"></div><div id="drop-preview" aria-hidden="true" hidden></div><div id="room-feedback" aria-hidden="true" hidden></div><div id="concert-controls" hidden></div><div id="kitchen-controls" hidden></div></div>'+ 
  '<div id="selection" class="selection" hidden></div></div></section>'+
  '<dialog id="dialog" aria-labelledby="dialog-title"></dialog>'));
const top = document.querySelector<HTMLElement>('#top-actions')!;
const routes = document.querySelector<HTMLElement>('#routes')!;
const head = document.querySelector<HTMLElement>('#room-summary')!;
const roomCard = document.querySelector<HTMLElement>('#room-card')!;
const board = document.querySelector<HTMLElement>('#board')!;
const scenery = document.querySelector<HTMLElement>('#scenery')!;
const sprites = document.querySelector<HTMLElement>('#sprites')!;
const effects = document.querySelector<HTMLElement>('#effects')!;
effects.replaceChildren(shell(stageEffectsArt()));
const roomFeedback = document.querySelector<HTMLElement>('#room-feedback')!;
const preview = document.querySelector<HTMLElement>('#drop-preview')!;
const placements = document.querySelector<HTMLElement>('#placements')!;
const concertControls = document.querySelector<HTMLElement>('#concert-controls')!;
const kitchenControls = document.querySelector<HTMLElement>('#kitchen-controls')!;
const selectionControls = document.querySelector<HTMLElement>('#selection')!;
const feedback = document.querySelector<HTMLElement>('#feedback')!;
const roomTitle = document.querySelector<HTMLElement>('#room-title')!;
const roomPhase = document.querySelector<HTMLElement>('#room-phase')!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const ella = () => find(game, 'ella')!;
let actionMarker = '';
const sides: Side[] = ['left','right'];

function inform(message: string, wrap = false) {
  feedback.classList.toggle('wrap-feedback',wrap);
  if (feedback.textContent !== message) feedback.textContent = message;
}
function persist(reset = false) {
  resetPending ||= reset;
  const snapshot = JSON.stringify(game);
  if (!resetPending && snapshot === lastSaved) return;
  if (writeSave({
    getItem: key => localStorage.getItem(key),
    setItem: (key,value) => {
      localStorage.setItem(key,value);
      observedSaves.set(key,value);
    },
  }, game, resetPending)) {
    lastSaved = snapshot;
    resetPending = false;
  } else {
    inform('Tallennus ei juuri nyt onnistu. Voit jatkaa leikkiä.');
  }
}
const clockTime = () => String(dayHour(game)).padStart(2,'0')+':00';
const clockIcon = () => dayPhase(game) === 3 ? 'moon' : 'sun';
const roomPhaseLabel = () => game.cafeOpen ? 'Auki' : 'Suljettu';
function updateDayDisplay() {
  const index = dayPhase(game);
  top.querySelector<HTMLElement>('.clock > span')!.textContent = 'Päivä ' + game.day + ' ' + clockTime();
  const clock = top.querySelector<HTMLButtonElement>('.clock')!;
  if ((board.dataset.dayPhase === '3') !== (index === 3)) clock.querySelector('svg')?.replaceWith(shell(art(clockIcon())));
  roomPhase.textContent = roomPhaseLabel();
  roomPhase.parentElement!.hidden = game.room !== 'cafe';
  board.dataset.dayPhase = String(index);
}
function draw(after?: Result) {
  updateHomeTimer();
  updateVisitorHomeTimers();
  const room = rooms.find(entry => entry.id === game.room)!;
  const activeConcert = game.room === 'stage' && game.concert && !quiet;
  top.replaceChildren(shell(control('Päivä '+game.day+' '+clockTime(), 'clock', clockIcon(),'clock')+
    control('Puhelin', 'phone', 'phone','icon-button phone-toggle','#f3a5bb')+
    control(game.muted ? 'Äänet pois' : 'Äänet päällä', 'mute', game.muted ? 'note-off' : 'note','icon-button sound-toggle')+
    (document.fullscreenEnabled && typeof roomCard.requestFullscreen === 'function'
      ? control(document.fullscreenElement ? 'Poistu koko näytöstä' : 'Koko näyttö', 'fullscreen', document.fullscreenElement ? 'fullscreen-exit' : 'fullscreen','icon-button fullscreen-toggle') : '')+
    control('Aloita alusta', 'reset', 'reset','icon-button reset-toggle')));
  top.querySelector<HTMLButtonElement>('.sound-toggle')?.setAttribute('aria-pressed',String(game.muted));
  roomTitle.textContent = room.title;
  roomPhase.textContent = roomPhaseLabel();
  roomPhase.parentElement!.hidden = game.room !== 'cafe';
  if (renderedRoom !== game.room) {
    recipeDevice = '';
    clearRecipeCompletion();
    fridgeOpen = false;
    roomFeedback.hidden = true;
    roomFeedback.hidden = true;
    scenery.replaceChildren(shell(roomArt(game.room)));
    renderedRoom = game.room;
  }
  board.dataset.dayPhase = String(dayPhase(game));
  board.classList.toggle('cafe-board', floorRoom());
  board.classList.toggle('kitchen-board', game.room === 'kitchen');
  board.classList.toggle('stage-board', game.room === 'stage');
  board.classList.toggle('home-board', game.room === 'home');
  board.classList.toggle('fridge-open', fridgeOpen);
  board.classList.toggle('concert', activeConcert);
  if (game.room === 'stage') {
    const light = currentStageLight();
    board.dataset.light = light.id;
    board.style.setProperty('--beam-left',light.beams[0]);
    board.style.setProperty('--beam-right',light.beams[1]);
    board.style.setProperty('--wash',light.wash);
  } else delete board.dataset.light;
  effects.classList.toggle('confetti-on', activeConcert && game.effect);
  if (!activeConcert) clearStageCues();

  sprites.replaceChildren(...game.entities.filter(item => {
    if (item.room !== game.room || item.link === 'wear' || item.link === 'wash' || (item.link === 'store' && !(fridgeOpen && item.parent === 'fridge'))) return false;
    const place = cafePlaces.find(place => place.target === item.id);
    return !place || game.cafeService.dirty.includes(place.chair) || game.cafeService.visits.some(visit => visit.chair === place.chair);
  }).map(sprite));
  if (floorRoom()) {
    for (const node of sprites.querySelectorAll<HTMLElement>('[data-item]')) {
      const item = find(game, node.dataset.item!)!;
      if (item.parent || item.id === kitchenCrumbs[0] || item.id === cafeDishwasher || cafePlaces.some(place => place.target === item.id)) placeSprite(node, item, ...position(item));
    }
  }
  const selectedItem = find(game, selected);
  const localSelection = selectedItem && selectedItem.room === game.room &&
    (selectedItem.link !== 'store' || (fridgeOpen && selectedItem.parent === 'fridge'));
  concertControls.hidden = game.room !== 'stage' || !game.concert;
  concertControls.replaceChildren(shell(concertControls.hidden ? '' : stageActions()));
  const kitchenMarkup = game.room !== 'kitchen' ? '' : fridgeOpen ? fridgePanel() : recipeDevice ? recipePanel() : '';
  kitchenControls.hidden = !kitchenMarkup;
  kitchenControls.replaceChildren(shell(kitchenMarkup));
  selectionControls.hidden = true;
  selectionControls.replaceChildren();
  if (drag?.ghost && find(game,drag.id)?.room === game.room) {
    sprites.querySelector('[data-item="'+drag.id+'"]')?.classList.add('held');
    sprites.append(drag.ghost);
  }
  const targets = showPlacements(drag?.moved ? drag.id : localSelection ? selected : '',Boolean(drag?.moved));
  if (after || localSelection) {
    const hint = localSelection && !(floorRoom() && after?.effect) ? placementHint(targets, selected) : '';
    const farewell = after?.cafeMotions?.some(motion => motion.farewell === after.text);
    inform([after?.text, hint].filter(Boolean).join(' '),farewell);
  }
  sound.update(game.concert, game.muted, game.volume, quiet);
}

function stageActions() {
  return '<div class="stage-cues" role="group" aria-label="Keikan ohjaimet">' +
    control('Tanssi','stage-cue:dance','note') + control('Pompi','stage-cue:jump','star') +
    control(game.effect ? 'Konfetti pois' : 'Konfetti','effect','gift') +
    control('Savu','stage-cue:smoke') + control('Tuli','stage-cue:fire') +
    control('Lopeta keikka','concert','mic','primary') + '</div>';
}

function fixtureCommand(id: string) {
  switch (id) {
    case 'counter': return 'Täydennä vitriini';
    case 'pantry': return 'Täydennä tarvikkeet';
    case 'stage-bar': return 'Täydennä vedet';
    case 'cafe-entrance': return game.cafeOpen ? 'Sulje kahvila' : 'Avaa kahvila';
    case 'platform': return game.concert ? '' : 'Aloita keikka';
    default: return '';
  }
}

function startConcert() {
  stopWalking();
  if (!hasPerformer(game)) {
    const placement = drop(game,'ella',0,0,'platform');
    if (!placement.changed) {
      apply({...placement,reaction:'platform'});
      return;
    }
  }
  sound.clearTrack();
  apply(toggleConcert(game));
  concertControls.querySelector('button')?.focus({preventScroll:true});
}

const stageCues = {
  dance: { channel:'move', duration:2250, text:'Kaikki tanssimaan!' },
  jump: { channel:'move', duration:1950, text:'Pomppuja lavalla!' },
  smoke: { channel:'smoke', duration:5400, text:'Savupilvi leijailee lavalla!' },
  fire: { channel:'fire', duration:2400, text:'Lieskat nousevat lavan edessä!' },
} as const;
const cueTimers = new Map<string,number>();
function clearStageCues() {
  for (const [channel,timer] of cueTimers) {
    window.clearTimeout(timer);
    delete board.dataset[channel];
  }
  cueTimers.clear();
}

function playStageCue(name: string) {
  if (game.room !== 'stage' || !game.concert || !Object.hasOwn(stageCues,name)) return;
  const cue = stageCues[name as keyof typeof stageCues];
  window.clearTimeout(cueTimers.get(cue.channel));
  apply({text:cue.text,changed:false},'',true);
  delete board.dataset[cue.channel];
  void board.offsetWidth;
  board.dataset[cue.channel] = name;
  cueTimers.set(cue.channel,window.setTimeout(() => {
    delete board.dataset[cue.channel];
    cueTimers.delete(cue.channel);
  },cue.duration));
}

function recipePanel() {
  const device = find(game, recipeDevice);
  const state = device && recipeState(game,device);
  if (!state) return '';
  const {recipe, inputs, missing, output} = state;
  const dish = completedDish ? find(game,completedDish) : undefined;
  if (dish?.room === 'kitchen' && dish.fill === recipe.output && (dish.parent === 'worktop' || !dish.parent)) {
    const name = recipe.output === 'chocolate' ? 'Herkullinen kaakao' : definition(recipe.output).name;
    const place = dish.parent === 'worktop' ? 'pöydällä' : 'lattialla';
    return '<section class="kitchen-panel recipe-panel recipe-complete" role="region" aria-label="'+
      definition(recipe.output).name+' · ohje"><p role="status">'+name+' valmiina '+place+'!</p>'+
      control('Sulje ohje','kitchen-close')+'</section>';
  }
  const entries = [...recipe.ingredients, recipe.vessel].map(def => {
    const name = definition(def).name;
    const input = inputs.find(item => item.def === def);
    if (input) return '<li><span class="recipe-ready">✓ '+name+' laitteessa</span></li>';
    const supply = game.entities.find(item => item.room === 'kitchen' && item.def === def && !item.dirty &&
      !item.fill && !children(game,item.id,'topping').length && item.parent !== recipeDevice);
    const parent = supply?.parent ? find(game,supply.parent) : undefined;
    const source = parent?.id === 'fridge' ? 'jääkaapista' : parent?.id === 'pantry' ? 'hyllyltä' :
      parent?.id === 'worktop' ? 'työtasolta' : parent ? 'toisesta paikasta' : supply ? 'keittiöstä' : '';
    const hint = source
      ? 'Etsi '+name.toLowerCase()+' '+source+' ja vedä se laitteeseen.'
      : name+' puuttuu. Täydennä tarvikkeet hyllyn vieressä.';
    return '<li><span class="recipe-missing">'+hint+'</span></li>';
  }).join('');
  const steps = output ? '<p>Valmis! Tarjoa tai ota mukaan.</p><div class="recipe-buttons">'+
    control('Tarjoa Ellalle','recipe-serve:'+output.id,'heart','primary')+
    control('Ota annos','recipe-pick:'+output.id,definition(recipe.vessel).art)+'</div>'+
    (output.fill === 'cookies' ? '<p>Tähtikeksejä voi tarjota myös kissalle.</p>' : '')
    : '<p>Vedä jokainen tarvittava tavara laitteeseen.</p><ul class="recipe-steps">'+entries+'</ul>'+
      (missing.length ? '' : control(recipe.action,'cook:'+device.id,definition(recipe.output).art,'primary'));
  return '<section class="kitchen-panel recipe-panel" role="region" aria-label="'+definition(recipe.output).name+' · ohje">'+
    '<header class="kitchen-panel-head"><h3>'+definition(recipe.output).name+'</h3>'+control('Sulje ohje','kitchen-close')+'</header>'+steps+'</section>';
}

function fridgePanel() {
  const items = storageItems(game,'fridge');
  return '<section class="kitchen-panel fridge-panel" role="region" aria-label="Jääkaapin sisältö">'+
    (items.length ? '<p>Vedä aines suoraan laitteeseen.</p>'
      : '<p>Jääkaapissa ei ole tarvikkeita. Täydennä tarvikkeet hyllyn vieressä.</p>')+
    control('Sulje jääkaappi','kitchen-close')+'</section>';
}

function clearRecipeCompletion() {
  window.clearTimeout(recipeCompletionTimer);
  completedDish = '';
}

function openKitchenPanel(id: string) {
  selected = '';
  clearRecipeCompletion();
  fridgeOpen = id === 'fridge';
  recipeDevice = fridgeOpen ? '' : id;
  draw();
  sound.playEffect('chime',game.muted);
  if (fridgeOpen) showRoomFeedback({ text: '', changed: false, reaction: 'fridge', effect: 'land' });
}

const compactLandscape = window.matchMedia('(orientation: landscape) and (max-height: 570px)');

function landscapeShelfSize(id: string) {
  const {clientWidth: width, clientHeight: height} = board;
  if (id === 'counter') return Math.min(height * .99, width * .38);
  if (id === 'fridge') return Math.min(height * .85, width * .28);
  return Math.max(54, Math.min(height * .25, 76));
}

function position(item: Entity): [number, number] {
  if (item.id === kitchenCrumbs[0]) return fixturePoint(find(game,'worktop')!,[53,44]);
  if (item.id === cafeDishwasher) return fixturePoint(find(game,'counter')!,[77,compactLandscape.matches ? 77 : 70]);
  const place = cafePlaces.find(place => place.target === item.id);
  if (place) return fixturePoint(find(game,'table')!,place.point);
  if (item.link === 'setting') {
    const setting = cafePlaces.find(place => place.target === item.parent)!;
    return fixturePoint(find(game,'table')!,setting.dishes[item.slot ?? 0]);
  }
  const parent = item.parent ? find(game, item.parent) : undefined;
  if (!parent) {
    if (compactLandscape.matches && item.id === 'counter') return [84,40];
    if (compactLandscape.matches && item.id === 'fridge' && fridgeOpen) return [item.x+1,item.y];
    return [item.x,item.y];
  }
  const [x,y] = position(parent);
  const index = children(game, parent.id, item.link).indexOf(item);
  if (parent.id === 'pantry') return fixturePoint(parent,kitchenShelfSlots[item.slot ?? index]);
  if (parent.id === 'fridge' && item.link === 'store') {
    const row = Math.floor(index / 2);
    return fixturePoint(parent, compactLandscape.matches
      ? [35 + index % 2 * 34, 34 + row * 28]
      : [34 + index % 2 * 33, 37 + row * 23]);
  }
  if (parent.id === 'worktop') return fixturePoint(parent,cafeSlots.table[item.slot ?? index]);
  if (item.link === 'topping') {
    const height = cafeSize(parent);
    return [x, y - 100 * height * .30 / board.clientHeight];
  }
  if (parent.id === 'tree' || parent.id === 'table' || (parent.id === 'counter' && item.link === 'display')) {
    return fixturePoint(parent, cafeSlots[parent.id][item.slot ?? index]);
  }
  if (item.link === 'carry') {
    if (item.def === 'mic' && itemKind(parent) === 'cat') {
      const offset = Math.max(19,board.clientWidth * (parent.size ?? 11) * .0029);
      return [Math.min(x + offset * 100 / board.clientWidth,96), hasFootAnchor(parent)
        ? y - cafeSize(parent) * 48 / board.clientHeight : y + 1];
    }
    return [Math.min(x+5,95), hasFootAnchor(parent) ? y-11 : Math.min(y+4,89)];
  }
  if (item.link === 'input') {
    const recipe = recipes.find(entry => entry.device === parent.def)!;
    const step = [...recipe.ingredients,recipe.vessel].indexOf(item.def);
    const inputHeight = parent.id === 'brewer' && board.clientWidth > board.clientHeight * 2 ? 66 : 40;
    return fixturePoint(parent, [16 + step * 33, inputHeight]);
  }
  if (item.link === 'output') return fixturePoint(parent,[97,106]);
  if (item.link === 'surface') return [x-6+index*4, y-2];
  if (itemKind(parent) === 'stage') {
    return [stageSeatX(parent,index), item.id === 'ella' ? walkRooms.stage.back.y : y+3];
  }
  return [x,y-3];
}

const isPreparedMealOnWorktop = (item: Entity) => item.parent === 'worktop' &&
  item.link === 'surface' && recipes.some(recipe => recipe.output === item.fill);

function cafeSize(item: Entity): number {
  const width = board.clientWidth * (item.size ?? 8) / 100;
  if (isOnKitchenToolShelf(item)) {
    const size = Math.max(34,Math.min(width,board.clientHeight*.23,50));
    return compactLandscape.matches ? Math.min(size,40) : size;
  }
  const compactDevice = item.room === 'kitchen' && board.clientHeight < 210 &&
    board.clientWidth > board.clientHeight * 2 && ['device','sink'].includes(itemKind(item));
  const cap = item.id === 'counter' ? .86 : canMove(item) ? .34 : compactDevice ? .37 : .54;
  const size = Math.max(34, Math.min(width, board.clientHeight * cap));
  if (item.link === 'topping') return Math.max(12,cafeSize(find(game, item.parent!)!) * .68);
  if (item.link === 'display') {
    const pantry = item.parent === 'pantry';
    const size = Math.max(24,cafeSize(find(game,item.parent!)!) * (pantry ? .125 : .105));
    if (!compactLandscape.matches) return pantry ? Math.max(28,size * 1.15) : size;
    const shelfSize = landscapeShelfSize(item.parent!);
    // Keep the square touch areas within the spacing of adjacent shelf slots.
    const spacing = pantry ? Math.min(shelfSize / 22, Math.max(210,Math.min(board.clientWidth * .53,530)) / 100) * 14
      : shelfSize / 1.2 / 110 * 17;
    return Math.max(28,Math.min(size * 1.55,spacing + (pantry ? 0 : 4)));
  }
  if (item.link === 'surface') {
    const height = cafeSize(find(game,item.parent!)!);
    if (isPreparedMealOnWorktop(item)) {
      return Math.max(34,height * .26);
    }
    return Math.max(20,height * .22);
  }
  if (item.link === 'setting') return Math.max(24,cafeSize(find(game,'table')!) * .21);
  if (item.id === cafeDishwasher) return Math.max(34,cafeSize(find(game,'counter')!) * .23);
  if (item.parent === 'fridge' && item.link === 'store' && compactLandscape.matches) {
    const size = Math.max(21,cafeSize(find(game,'fridge')!) * .28);
    return Math.max(21,Math.min(size * 1.5,landscapeShelfSize('fridge') * .28));
  }
  if (item.link === 'input' || item.link === 'output' || item.link === 'store') {
    return Math.max(item.link === 'output' ? 32 : 21,cafeSize(find(game,item.parent!)!) * .28);
  }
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
  const place = cafePlaces.find(place => place.target === item.id);
  if (place) return game.cafeService.dirty.includes(place.chair) ? 'Pöydän murut' : 'Asiakkaan tarjoilupaikka';
  if (item.id === kitchenSpill[0]) return 'Vesilätäkkö';
  const name = definition(item.def).name;
  if (item.dirty) return 'Likainen ' + name;
  if (item.fill === 'coffee') return 'Muki täynnä kahvia';
  if (item.fill === 'catfood') return 'Täysi ruokakuppi';
  if (item.fill) return definition(item.fill).name;
  const meal = serving(game, item);
  return meal !== item.def ? name + ' · ' + definition(meal).name : name;
}

function homeCommand(id: string) {
  const personAt = (pose: 'read' | 'swing') => game.entities.some(item => item.room === 'home' &&
    itemKind(item) === 'person' && item.pose === pose);
  switch (id) {
    case 'bed': return ellaIsSleeping(game) ? 'Univalinnat' : 'Nukkumaan';
    case 'home-book': return personAt('read') ? 'Käännä sivua' : 'Lue kirjaa';
    case 'home-mat': return 'Seiso käsillä';
    case 'home-rings': return personAt('swing') ? 'Lopeta keinuminen' : 'Keinu renkaissa';
    case 'home-tic': return 'Pelaa risti-nollaa';
    default: return '';
  }
}

let homeTimer = 0;
let timedPose: 'handstand' | 'swing' | undefined;
const visitorHomeTimers = new Map<string,{pose:'handstand'|'swing';timer:number}>();
function updateHomeTimer() {
  const pose = ella().pose;
  const active = game.room === 'home' && (pose === 'handstand' || pose === 'swing') ? pose : undefined;
  if (active === timedPose) return;
  window.clearTimeout(homeTimer);
  timedPose = active;
  if (active) homeTimer = window.setTimeout(() => {
    const result = stopHomePlay(game,active);
    if (result.changed) apply(result.text ? result : {...result,text:'Ella on taas jaloillaan.'},'',false);
  }, active === 'handstand' ? 1550 : 3400);
}

function updateVisitorHomeTimers() {
  for (const [id,entry] of visitorHomeTimers) {
    const actor = find(game,id);
    if (game.room !== 'home' || !actor || actor.room !== 'home' || actor.pose !== entry.pose) {
      window.clearTimeout(entry.timer);
      visitorHomeTimers.delete(id);
    }
  }
  if (game.room !== 'home') return;
  for (const actor of game.entities) {
    if (actor.id === 'ella' || actor.room !== 'home' || itemKind(actor) !== 'person' ||
        (actor.pose !== 'handstand' && actor.pose !== 'swing') || visitorHomeTimers.has(actor.id)) continue;
    const pose = actor.pose;
    const timer = window.setTimeout(() => {
      visitorHomeTimers.delete(actor.id);
      const current = find(game,actor.id);
      if (game.room !== 'home' || current?.pose !== pose) return;
      const result = stopHomePlay(game,pose,actor.id);
      if (result.changed) apply({...result,text:pose === 'handstand'
        ? definition(actor.def).name+' on taas jaloillaan.'
        : definition(actor.def).name+' laskeutui lattialle.'},'',false);
    }, pose === 'handstand' ? 1550 : 3400);
    visitorHomeTimers.set(actor.id,{pose,timer});
  }
}

function useHomeTarget(id: string) {
  stopWalking();
  if (id === 'bed') {
    const sleeping = ellaIsSleeping(game);
    sampleDayClock();
    if (sleeping) {
      if (ellaIsSleeping(game)) openDialog('Ellan uni','<div class="dialog-actions">'+
        control('Herää','wake','sun')+control('Aloita uusi aamu','morning','sun','primary')+'</div>','bed-dialog');
      return;
    }
  }
  switch (id) {
    case 'bed':
    case 'home-book':
    case 'home-mat':
    case 'home-rings': {
      if (id === 'home-mat') timedPose = undefined;
      const activeActor = id === 'home-book' ? game.entities.find(item => item.room === 'home' &&
        itemKind(item) === 'person' && item.pose === 'read') :
        id === 'home-rings' ? game.entities.find(item => item.room === 'home' &&
          itemKind(item) === 'person' && item.pose === 'swing') : undefined;
      const result = playAtHome(game,id,activeActor?.id ?? 'ella');
      if (!result.changed) result.reaction = id;
      apply(result);
      break;
    }
    case 'home-tic':
      stopEllaForHomeDialog(id);
      openTic();
      break;
  }
}

function stopEllaForHomeDialog(id: string) {
  const pose = ella().pose;
  if (ellaIsSleeping(game)) wakeElla(game);
  else if (pose === 'read' || pose === 'handstand' || pose === 'swing') stopHomePlay(game,pose);
  else return;
  draw();
  persist();
  sprites.querySelector<HTMLElement>('[data-item="'+id+'"]')?.focus({preventScroll:true});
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
  button.className = 'sprite sprite-'+kind+' art-'+d.art+(canMove(item) ? ' movable' : '')+
    (isElla ? ' player' : '')+(hasFootAnchor(item) ? ' on-foot' : '')+
    (item.id === selected ? ' selected' : '')+(item.id === reaction ? ' reaction' : '')+
    (item.pose === 'sleep' ? ' sleeping' : '');
  button.dataset.item = item.id;
  if (item.pose) button.dataset.pose = item.pose;
  if (item.link) button.dataset.link = item.link;
  if (item.id === reaction && reactionEffect) button.dataset.effect = reactionEffect;
  const name = itemName(item);
  const state = kind === 'device' ? recipeState(game,item) : undefined;
  const fixture = fixtureCommand(item.id);
  button.classList.toggle('fixture-action',!!fixture);
  const command = fixture || (state && !state.missing.length && !state.output ? state.recipe.action
    : item.id === 'sink' ? 'Pese kädet' : item.room === 'home' ? homeCommand(item.id) : '');
  const homeDiscovery = item.id === 'home-tic';
  button.classList.toggle('home-discovery',homeDiscovery);
  button.setAttribute('aria-label', command || name);
  if (item.room !== 'home') button.title = command || name;
  if (kind === 'switch') {
    button.dataset.light = game.lights;
    button.title = 'Valokatkaisin · ' + currentStageLight().label + ' valot';
  }
  button.style.setProperty('--size', (item.link === 'carry' || item.link === 'input' || item.link === 'surface' ? size * .72 : size)+'%');
  placeSprite(button, item, x, y);
  if (canMove(item)) button.setAttribute('aria-pressed', String(item.id === selected));
  const accessories = isElla ? ellaAccessories() : undefined;
  const place = cafePlaces.find(place => place.target === item.id);
  const cleanPlace = place && !game.cafeService.dirty.includes(place.chair);
  if (place) {
    button.classList.add('cafe-place');
    if (cleanPlace) button.classList.add('cafe-place-clean');
  }
  for (const [kind,def] of Object.entries(accessories ?? {})) {
    if (def) button.dataset[kind] = def;
  }
  let visual = isCharacter ? character(item.def,isElla ? costumeOnElla(game,'outfit') : item.outfit,item.pose,accessories)
    : cleanPlace ? '' : art(place ? 'cookie-crumbs' :
      item.id === 'cafe-entrance' && game.cafeOpen ? 'cafe-entrance-open' :
      item.id === kitchenCrumbs[0] ? 'cookie-crumbs' : fridgeOpen && item.id === 'fridge' ?
        compactLandscape.matches ? 'fridge-open-landscape' : 'fridge-open' : d.art,
      kind === 'switch' ? currentStageLight().switchColor : item.dirty ? '#c8a9c5' : item.id === kitchenSpill[0] ? '#80c6e8' : item.fill === 'smoothie' || item.fill === 'water'
      ? definition(item.fill).color : d.color, item.fill !== undefined || d.kind === 'food' || item.pasted === true) +
      (item.fill === 'cookies' ? '<span class="cookie-on-plate">'+art('cookie',definition('cookies').color)+'</span>' : '');
  if (item.id === 'home-rings') {
    const swinger = game.entities.find(person => person.room === 'home' && itemKind(person) === 'person' && person.pose === 'swing');
    visual = homeRings(d.color,swinger ? character(swinger.def,swinger.id === 'ella' ? costumeOnElla(game,'outfit') : swinger.outfit,
      'swing',swinger.id === 'ella' ? ellaAccessories() : undefined) : '');
  } else if (item.id === 'home-book' && game.entities.some(person => person.room === 'home' &&
      itemKind(person) === 'person' && person.pose === 'read')) {
    visual = homeBookPage(game.bookPage);
    button.dataset.page = String(game.bookPage + 1);
  }
  const comment = item.pose === 'sleep' ? 'Zz' : item.pose === 'wash' ? '○' : item.pose === 'teeth' ? '✦'
    : kind === 'person' && ['aava','sumi'].includes(item.def) && item.link !== 'carry' ? '♡' : '';
  button.replaceChildren(shell('<span class="figure">'+visual+'</span>'+
    (isElla && item.parent === 'bed' && item.pose === 'sleep' ? '<span class="home-blanket" aria-hidden="true"></span>' : '')+
    (isCharacter || (item.room !== 'home' && (['device','gift','switch'].includes(kind) || item.link === 'output' || command)) ? '<span class="name"></span>' : '')+
    (comment ? '<span class="bubble" aria-hidden="true">'+comment+'</span>' : '')+
    (item.id === reaction && reactionEffect === 'sing' ? '<span class="reaction-notes" aria-hidden="true">♪ ♫</span>' : '')));
  const label = button.querySelector('.name');
  if (label) label.textContent = command || (kind === 'switch' ? 'Valot' : item.link === 'output' ? name : d.name);
  if (command) label?.classList.add(fixture ? 'fixture-command' : 'device-command');
  if (state && (item.id === recipeDevice || command)) {
    button.classList.add('recipe-active');
    if (label && !command) label.textContent = state.output ? 'Valmis!'
      : 'Puuttuu ' + state.missing.map(def => definition(def).name.toLowerCase()).join(', ');
  }
  return button;
}

function placeSprite(button: HTMLElement, item: Entity, x: number, y: number) {
  const performer = item.def === 'mic' && item.link === 'carry' ? find(game,item.parent!) ?? item : item;
  button.classList.toggle('performing', performer.room === 'stage' &&
    ((performer.parent === 'platform' && performer.link === 'seat') || (performer.id === 'ella' && walkLevel(performer) === 'back')));
  moveSprite(button,item,x,y);
  if (item.room === 'cafe' || item.room === 'kitchen') {
    button.style.setProperty('--size', cafeSize(item)+'px');
    if (compactLandscape.matches && (item.id === 'counter' || item.id === 'pantry' || (item.id === 'fridge' && fridgeOpen))) {
      button.style.setProperty('--shelf-size', landscapeShelfSize(item.id)+'px');
    }
    const anchor = canMove(item) ? cafeAnchor(item) : undefined;
    if (anchor) button.style.setProperty('--anchor', (-anchor * 100)+'%');
  }
}

function moveSprite(button: HTMLElement, item: Entity, x: number, y: number) {
  button.style.setProperty('--x', x+'%');
  button.style.setProperty('--y', y+'%');
  const kind = itemKind(item);
  const depth = Math.round(y);
  const spriteRank = Math.round(depth / 5);
  const objectLayer = item.link === 'topping' ? 270 + spriteRank
    : ['display','store','input','output'].includes(item.link ?? '') ? 250
      : 120 + depth;
  const layer = item.link === 'carry' ? 410 + spriteRank
    : item.id === 'ella' ? 370 + spriteRank
      : item.link === 'setting' || isPreparedMealOnWorktop(item) ? 365
        : kind === 'person' ? 340 + spriteRank
          : kind === 'cat' ? 310 + spriteRank
            : item.id === cafeDishwasher ? 215
              : cafePlaces.some(place => place.target === item.id) ? 205
                : item.id === 'home-mat' ? 100 : kind === 'home-play' ? 215
                  : item.id === 'stage-switch' ? 106 : item.id === kitchenCrumbs[0] ? 112
                    : canMove(item) ? objectLayer : depth;
  button.style.zIndex = String(layer);
}

function positionEllaMarker(marker: HTMLElement, node: HTMLElement) {
  const height = node.offsetHeight;
  const anchor = node.classList.contains('on-foot') ? .94 : .58;
  marker.style.setProperty('--x', node.style.getPropertyValue('--x'));
  marker.style.setProperty('--marker-y', (node.offsetTop - height * anchor - 15)+'px');
}

function apply(result: Result, selection = '', successSound = result.changed) {
  const motions = [...(result.motion ? [result.motion] : []),...(game.room === 'cafe' ? result.cafeMotions ?? [] : [])];
  const actors = motions.map(motion => [motion.id,...children(game,motion.id,'carry').map(item => item.id)].map(id =>
    [id,sprites.querySelector<HTMLElement>('[data-item="'+id+'"]')] as const));
  selected = selection;
  reaction = result.reaction ?? '';
  reactionEffect = result.effect;
  draw(result);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const [index,motion] of motions.entries()) for (const [id,old] of actors[index]) {
      const current = sprites.querySelector<HTMLElement>('[data-item="'+id+'"]');
      const node = motion.leaves && old ? old.cloneNode(true) as HTMLElement : current;
      if (!node) continue;
      const x = Number.parseFloat(node.style.getPropertyValue('--x'));
      const cafeMotion = game.room === 'cafe' && (result.cafeMotions?.includes(motion) || result.effect === 'sign');
      const [edgeX,edgeY] = cafeMotion ? fixturePoint(find(game,'cafe-entrance')!,[50,88])
        : [motion.edge === 'left' ? -8 : 108,0];
      const offset = motion.edge ? (edgeX-x)*board.clientWidth/100
        : ((Number.parseFloat(old?.style.getPropertyValue('--x') ?? '') || x)-x)*board.clientWidth/100;
      const y = Number.parseFloat(node.style.getPropertyValue('--y'));
      const rise = cafeMotion ? (edgeY-y)*board.clientHeight/100 : 0;
      const edgeFrame = {translate: offset+'px '+rise+'px',opacity:motion.edge ? .2 : 1};
      const normalFrame = {translate:'0px 0px',opacity:1};
      if (motion.leaves) {
        node.removeAttribute('data-item');
        node.setAttribute('aria-hidden','true');
        node.tabIndex = -1;
        node.classList.add('departing');
        if (id === motion.id) {
          const bubble = document.createElement('span');
          bubble.className = 'bubble farewell';
          bubble.textContent = motion.farewell ?? 'Hei!';
          node.append(bubble);
        }
        sprites.append(node);
      }
      const animation = node.animate(motion.leaves ? [normalFrame,edgeFrame] : [edgeFrame,normalFrame],
        {duration:motion.edge ? 530 : 360,delay:motion.leaves ? 1000 : 0,easing:'ease-in-out'});
      if (motion.leaves) void animation.finished.then(() => node.remove(), () => node.remove());
    }
  }
  if (roomStatus() && (!selection || result.effect)) showRoomFeedback(result);
  if (result.toyId && result.reaction) orbitMouse(result.toyId,result.reaction);
  if (result.changed) persist();
  if (result.effect === 'sing') sound.sing(game.muted);
  else {
    const actor = result.reaction && find(game,result.reaction);
    const effect = result.effect === 'sleep' && actor && itemKind(actor) === 'cat' ? 'pet' : result.effect;
    sound.playEffect(effect,game.muted,successSound);
  }
}
function orbitMouse(toyId: string, catId: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const toy = sprites.querySelector<HTMLElement>('[data-item="'+toyId+'"] .figure');
  const cat = sprites.querySelector<HTMLElement>('[data-item="'+catId+'"] .figure');
  if (!toy || !cat) return;
  const toyRect = toy.getBoundingClientRect();
  const catRect = cat.getBoundingClientRect();
  const bounds = board.getBoundingClientRect();
  const startX = toyRect.x + toyRect.width/2;
  const startY = toyRect.y + toyRect.height/2;
  const centerX = catRect.x + catRect.width/2;
  const centerY = catRect.y + catRect.height*.65;
  const radiusX = Math.max(catRect.width*.53,Math.abs(startX-centerX));
  const radiusY = Math.max(9,catRect.height*.24);
  const startAngle = startX >= centerX ? 0 : Math.PI;
  const track = Array.from({length:17},(_,index) => {
    const angle = startAngle + 2*Math.PI*index/16;
    const x = Math.max(bounds.left+9,Math.min(bounds.right-9,centerX+radiusX*Math.cos(angle)));
    const y = Math.max(bounds.top+9,Math.min(bounds.bottom-9,centerY+radiusY*Math.sin(angle)));
    return {transform:'translate('+(x-startX)+'px,'+(y-startY)+'px)'};
  });
  toy.animate([{transform:'none'},...track,{transform:'none'}],{id:'mouse-orbit',duration:1050,easing:'ease-in-out'});
}

let feedbackTimer = 0;
function showRoomFeedback(result: Result) {
  window.clearTimeout(feedbackTimer);
  const visualEffect = result.effect === 'case-eat' ? 'case' : result.effect;
  roomFeedback.className = 'effect-' + (visualEffect ?? (result.changed ? 'land' : 'return'));
  roomFeedback.replaceChildren();
  if ((game.room === 'home' || !result.changed) && result.reaction && result.text) {
    const item = find(game,result.reaction);
    if (item) {
      const [x,y] = position(item);
      const caption = document.createElement('span');
      caption.className = 'home-caption';
      caption.textContent = result.text;
      roomFeedback.style.setProperty('--fx','clamp(100px, '+x+'%, 100% - 100px)');
      roomFeedback.style.setProperty('--fy',Math.max(14,y-20)+'%');
      roomFeedback.append(caption);
    }
  }
  if (result.prop) {
    const prop = definition(result.prop);
    const figure = prop.kind === 'person' || prop.kind === 'cat'
      ? character(result.prop, find(game, result.prop)?.outfit) : art(prop.art, prop.color, true);
    roomFeedback.append(shell('<span class="feedback-prop">'+figure+'</span>'));
    const anchor = result.reaction && find(game, result.reaction);
    if (anchor) {
      const [x,y] = visualEffect === 'case' ? [70,38] : position(anchor);
      roomFeedback.style.setProperty('--fx', x+'%');
      roomFeedback.style.setProperty('--fy', y+'%');
    }
  }
  if (result.effect === 'wash' && (result.reaction === 'bath' || result.reaction === 'sink' || result.reaction === cafeDishwasher)) {
    const sink = find(game,result.reaction)!;
    const [x,y] = position(sink);
    const offsets = result.reaction === cafeDishwasher ? [-3,0,3] : [3];
    for (const [index,offset] of offsets.entries()) {
      const bubble = document.createElement('span');
      bubble.className = 'soap-bubble';
      bubble.style.left = (x+offset)+'%';
      bubble.style.top = (y-7+(index%2)*2)+'%';
      bubble.style.animationDelay = (index*85)+'ms';
      roomFeedback.append(bubble);
    }
  }
  if (result.effect === 'sign') head.querySelector('.room-chip')?.classList.add('chip-flip');
  roomFeedback.hidden = false;
  feedbackTimer = window.setTimeout(() => {
    roomFeedback.hidden = true;
    reaction = '';
  }, 1750);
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
  if (game.room === 'kitchen' && !dragging) {
    const held = find(game,source);
    if (held && recipes.some(recipe => (recipe.ingredients.includes(held.def) || recipe.vessel === held.def) &&
        assessDrop(game,held.id,recipe.device).allowed)) {
      return 'Vedä '+definition(held.def).name.toLowerCase()+' sopivaan laitteeseen.';
    }
    if (targets.has(kitchenSpill[0])) return 'Kuivaa lätäkkö mopilla.';
    if (targets.has(kitchenCrumbs[0])) return 'Pyyhi työtason murut siivousliinalla.';
    if (!targets.size) return 'Napauta vapaata lattiaa tai siirrä huoneeseen.';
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

const markerAnchors = new WeakMap<HTMLElement,readonly [number,number]>();

function showPlacements(source: string, dragging = false) {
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
    const item = find(game,id)!;
    const needsDrag = game.room === 'kitchen' && !!source && itemKind(item) === 'device';
    sprite.classList.toggle('placement-ready', !!result?.allowed && (!needsDrag || dragging));
    if (!result?.allowed) continue;
    if (needsDrag && !dragging) continue;
    if (source) targets.set(id, result.hint);
    const [x,y] = position(item);
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'placement-marker';
    if (source) {
      marker.dataset.placement = id;
      markerAnchors.set(marker,[x,y]);
    }
    else marker.dataset.nearby = id;
    const targetName = definition(item.def).name;
    marker.setAttribute('aria-label', result.hint.endsWith(' · ' + targetName) ? result.hint : targetName + ' · ' + result.hint);
    if (game.room !== 'home') marker.title = result.hint;
    marker.style.setProperty('--x', (nearby?.markerX ?? x)+'%');
    if (nearby?.target === 'sink') marker.style.setProperty('--x','calc('+x+'% - 44px)');
    const height = sprite.offsetHeight;
    const anchor = floorRoom() && canMove(item) ? cafeAnchor(item) ?? .58 : undefined;
    let markerY = anchor ? sprite.offsetTop - height * anchor - 12 : sprite.offsetTop - height * .08 - 25;
    if (game.room === 'home') markerY = Math.max(22,id === 'home-rings' ? height * .41 : markerY);
    marker.style.setProperty('--marker-y', markerY+'px');
    if (id === 'ella') positionEllaMarker(marker, sprite);
    if (source && (floorRoom() || game.room === 'home' || fillAreas.length)) {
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
  const goodbye = canSayGoodbye(game,held);
  routes.replaceChildren(shell(sides.map(side => {
    const neighbor = neighborRoom(game.room,side);
    if (!neighbor) return '';
    const action = goodbye ? 'goodbye:' : 'route:';
    const label = goodbye ? 'Heippa' : neighbor.name;
    return '<button type="button" class="route route-'+side+(goodbye ? ' goodbye' : '')+
      '" data-action="'+action+side+'" aria-label="'+label+'" title="'+label+'">'+
      (goodbye ? '<span>'+(side === 'left' ? '←' : '→')+' Heippa</span>' : '')+'</button>';
  }).join('')));
  return targets;
}

function choose(item: Entity) {
  const previous = find(game, selected);
  const kind = itemKind(item);
  if (previous && previous.id !== item.id && canMove(previous)) {
    if (game.room === 'kitchen' && recipes.some(recipe => recipe.device === item.def) &&
        assessDrop(game,previous.id,item.id).allowed) {
      apply({text:'Vedä '+itemName(previous).toLowerCase()+' laitteeseen.',changed:false},previous.id,false);
      return;
    }
    applyPlacement(previous.id, [item.x, item.y], item.id);
    return;
  }
  if (item.id === cafeDishwasher) {
    openDialog('Astianpesukone','<p id="dishwasher-status" role="status">'+
      (children(game,cafeDishwasher,'wash').length ? 'Koneessa on '+children(game,cafeDishwasher,'wash').length+' astiaa.' : 'Kone on tyhjä.')+'</p><div class="dialog-actions">'+
      control('Laita päälle','dishwasher:start')+control('Tyhjennä kone','dishwasher:empty')+'</div>','dishwasher-dialog');
    return;
  }
  const place = cafePlaces.find(place => place.target === item.id);
  if (place) {
    apply({text:game.cafeService.dirty.includes(place.chair) ? 'Pöytä kaipaa siivousta' : 'Tarjoa asiakkaalle syötävää tai juotavaa.',changed:false});
    return;
  }
  if (game.room === 'home' && homeCommand(item.id)) {
    useHomeTarget(item.id);
    return;
  }
  if (item.id === 'ella') {
    apply({text:item.id === selected ? 'Valinta peruttu.' : 'Valittu Ella.',changed:false},item.id === selected ? '' : item.id);
    return;
  }
  if (kind === 'switch') {
    apply(toggleStageLights(game));
    return;
  }
  if (item.id === 'sink') {
    apply(drop(game,'ella',item.x,item.y,item.id));
    return;
  }
  if (game.room === 'kitchen' && kind === 'device') {
    openKitchenPanel(item.id);
    return;
  }
  if (item.id === 'fridge') {
    if (item.id === 'fridge' && fridgeOpen) {
      fridgeOpen = false;
      apply({ text: 'Jääkaappi kiinni.', changed: false },'',true);
    } else openKitchenPanel(item.id);
    return;
  }
  if (fixtureCommand(item.id)) {
    if (item.id === 'cafe-entrance') {
      sampleDayClock();
      apply(toggleCafe(game));
    } else if (item.id === 'platform') startConcert();
    else {
      const result = restock(game);
      apply({...result,reaction:item.id});
    }
    return;
  }
  if (kind === 'gift') {
    apply(tap(game,item));
    birthday();
    return;
  }
  if (kind === 'storage' && item.id !== 'counter') {
    selected = '';
    openStorage(item);
    return;
  }
  if (walkRooms[game.room].actions.some(action => action.target === item.id)) {
    activateRoomAction(item.id);
    return;
  }
  const result = tap(game,item);
  if (kind === 'cat') {
    if (result.effect !== 'sing') {
      result.reaction = item.id;
      result.effect = 'pet';
    }
    apply(result, item.id === selected ? '' : item.id);
    return;
  }
  if (kind === 'secret') {
    apply(result);
    openDialog('Tähtikissa', '<div class="secret-art">'+character('tahti')+'</div><p>Tähtikissa piileskeli yövalossa!</p>'+control('Jatka leikkiä','close','star','primary'));
    return;
  }
  if (canMove(item) && !item.pose) result.text = itemName(item) + ' valittu.';
  apply(result, canMove(item) && item.id !== selected ? item.id : '');
}

type WalkDirection = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown';
type BoardWalk = { pointer: number; direction?: WalkDirection };
type Drag = { id: string; pointer: number; x: number; y: number; startX: number; startY: number; moved: boolean; ghost?: HTMLElement; target?: string; candidates: Map<string,string> };
let drag: Drag | undefined;
let pointerWalk: BoardWalk | undefined;
let longPressTimer = 0;
let longPressPointer: number | undefined;
let suppressBoardClick = false;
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

function boardEdgeSide(x: number): Side | undefined {
  return x <= WALK_ROUTE_EDGE ? 'left' : x >= 100 - WALK_ROUTE_EDGE ? 'right' : undefined;
}

function isBoardBackground(target: EventTarget | null) {
  return target instanceof Element && !target.closest(
    '[data-item], [data-nearby], [data-placement], .route, #concert-controls, button, a[href]');
}

function visibleAt(node: HTMLElement, x: number, y: number, surfaceOnly: boolean) {
  if (node.classList.contains('cafe-place')) {
    const rect = node.getBoundingClientRect();
    return Math.hypot(x-rect.x-rect.width/2,y-rect.y-rect.height/2) < rect.width*.37;
  }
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
  const top = nodes[0];
  if (compactLandscape.matches && top?.matches('[data-link="display"], [data-link="store"]') &&
      (!visible || !canMove(find(game,visible.dataset.item!)!))) return top;
  if (visible && game.room === 'kitchen') return visible;
  if (visible && canMove(find(game,visible.dataset.item!)!)) return visible;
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
  const fillable = (node: HTMLElement) => assessDrop(game,source,node.dataset.item!).allowed;
  // Pienet ja osin peittyneet astiat voi täyttää myös niiden kosketusalueelta.
  const direct = matching.find(node => visibleAt(node,x,y,false) && fillable(node)) ??
    matching.find(node => visibleAt(node,x,y,false)) ?? matching.find(fillable) ?? matching[0];
  if (direct) return direct.dataset.item;
  if (!insideBoard(stageCoords(x,y))) return;
  let closest: string | undefined;
  let distance = 6;
  for (const node of sprites.querySelectorAll<HTMLElement>('[data-item]')) {
    if (!isMatch(node) || !fillable(node)) continue;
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
    .filter(node => node.dataset.item && visibleAt(node, px, py, ['table','worktop'].includes(node.dataset.item)))
    .map(node => node.dataset.item!);
  const explicit = visible(pointerHits, x, y);
  const dish = explicit.find(id => find(game,id)?.link === 'setting' && assessDrop(game,source,id).allowed);
  if (dish) return dish;
  const cafePlace = explicit.find(id => cafePlaces.some(place => place.target === id));
  if (cafePlace) return cafePlace;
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

function fixtureSlots(target?: string) {
  if (target === 'worktop' || target === 'table') return cafeSlots.table;
  if (target === 'tree') return cafeSlots.tree;
}

function preferredSlots(target: string | undefined, point: [number, number]) {
  const slots = fixtureSlots(target);
  if (!target || !slots) return;
  const fixture = find(game, target)!;
  return slots.map((slot, index) => {
    const [x,y] = fixturePoint(fixture, slot);
    return { index, distance: Math.hypot((point[0]-x)*board.clientWidth, (point[1]-y)*board.clientHeight) };
  }).sort((a,b) => a.distance - b.distance).map(slot => slot.index);
}

function applyPlacement(source: string, point: [number, number], target?: string, slots?: number[]) {
  if (game.cafeOpen) sampleDayClock();
  const result = drop(game, source, ...point, target, slots);
  if (result.changed && source === completedDish) {
    clearRecipeCompletion();
    recipeDevice = '';
  }
  if (game.room === 'kitchen' && result.changed && target && recipes.some(recipe => recipe.device === target)) {
    recipeDevice = target;
    clearRecipeCompletion();
    fridgeOpen = false;
  }
  if (roomStatus() && !result.changed) {
    result.effect = 'return';
    result.reaction = source;
  }
  apply(result,'',result.changed && (source !== 'ella' || target !== undefined));
}
board.addEventListener('pointerdown', event => {
  suppressBoardClick = false;
  tapPoint = undefined;
  handledTouch = false;
  if (!event.isPrimary || event.button !== 0 || drag) return;
  const route = (event.target as HTMLElement).closest<HTMLElement>('.route:not(.goodbye)');
  const routeSide = route?.classList.contains('route-left') ? 'left' : route ? 'right' : undefined;
  if (routeSide) {
    longPressPointer = event.pointerId;
    longPressTimer = window.setTimeout(() => beginHeldWalk(event.pointerId,
      routeSide === 'left' ? 'ArrowLeft' : 'ArrowRight'), 320);
    return;
  }
  if (isBoardBackground(event.target)) {
    if (!selected && !dialog.open) beginBoardWalk(event);
    return;
  }
  const clicked = (event.target as HTMLElement).closest<HTMLElement>('[data-item]');
  const node = clicked && floorRoom() ? cafePointerItem(event.clientX,event.clientY) ?? clicked : clicked;
  if (!node) return;
  const item = find(game, node.dataset.item!)!;
  if (!canMove(item)) return;
  stopWalking();
  const [startX,anchorY] = position(item);
  const startY = floorRoom() && cafeAnchor(item) === undefined
    ? anchorY + cafeSize(item) * .28 * 100 / board.clientHeight : anchorY;
  const [x,y] = stageCoords(event.clientX,event.clientY);
  drag = { id:item.id,pointer:event.pointerId,x,y,startX,startY,moved:false,candidates:new Map() };
});
board.addEventListener('pointermove', event => {
  if (pointerWalk?.pointer === event.pointerId) {
    updateBoardWalk(event);
    return;
  }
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
    if (floorRoom() && cafeAnchor(find(game, drag.id)!) === undefined) {
      ghost.style.setProperty('--anchor', '-86%');
    }
    old.classList.add('held');
    sprites.append(ghost);
    drag.ghost = ghost;
    drag.candidates = showPlacements(drag.id,true);
    if (floorRoom()) feedback.setAttribute('aria-live', 'off');
    inform(placementHint(drag.candidates, drag.id, true));
  }
  drag.ghost!.style.setProperty('--x',(drag.startX+x-drag.x)+'%');
  drag.ghost!.style.setProperty('--y',(drag.startY+y-drag.y)+'%');
  const point: [number, number] = [drag.startX+x-drag.x, drag.startY+y-drag.y];
  const goodbye = goodbyeAt(event.clientX,event.clientY);
  const target = floorRoom() ? cafeTarget(event.clientX, event.clientY, drag.id, point)
    : hit(event.clientX,event.clientY,drag);
  if (floorRoom()) {
    const evaluation = assessDrop(game, drag.id, target, ...point, preferredSlots(target, [x,y]));
    const allowed = insideBoard([x,y]) && (!!goodbye || evaluation.allowed);
    const slots = fixtureSlots(target);
    const [markX,markY] = target && slots && evaluation.allowed && evaluation.slot !== undefined
      ? fixturePoint(find(game, target)!, slots[evaluation.slot]) : point;
    preview.hidden = false;
    preview.style.left = Math.max(2, Math.min(98, markX))+'%';
    preview.style.top = Math.max(2, Math.min(98, markY))+'%';
    preview.classList.toggle('blocked', !allowed);
    preview.textContent = allowed ? '✓' : '×';
    inform(!insideBoard([x,y]) ? 'Tavara jäi paikalleen.' :
      goodbye ? 'Päästä irti · Heippa' : evaluation.allowed ? 'Päästä irti · ' + evaluation.hint : evaluation.reason);
  }
  if (target !== drag.target) {
    drag.target = target;
    const hint = target && drag.candidates.get(target);
    for (const marker of placements.querySelectorAll<HTMLButtonElement>('button')) {
      marker.classList.toggle('placement-hover', marker.dataset.placement === target);
    }
    if (!floorRoom()) inform(hint ? 'Päästä irti · ' + hint : placementHint(drag.candidates, drag.id, true));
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
function goodbyeAt(x: number, y: number) {
  const button = document.elementFromPoint(x,y)?.closest<HTMLElement>('[data-action^="goodbye:"]');
  return sides.find(side => button?.dataset.action === 'goodbye:'+side);
}

function cancelDrag() {
  if (!drag) return;
  const {id,pointer,moved} = drag;
  drag = undefined;
  if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
  preview.hidden = true;
  feedback.setAttribute('aria-live','polite');
  if (moved) apply({text:'Siirto peruttu. Hahmo tai tavara jäi paikalleen.',changed:false,reaction:id,effect:'return'});
}

function endDrag(event: PointerEvent, cancel: boolean) {
  if (!drag || event.pointerId !== drag.pointer) return;
  if (cancel) {
    cancelDrag();
    return;
  }
  const held = drag;
  drag = undefined;
  if (!held.moved) return;
  if (board.hasPointerCapture(event.pointerId)) board.releasePointerCapture(event.pointerId);
  held.ghost?.remove();
  preview.hidden = true;
  feedback.setAttribute('aria-live', 'polite');
  const [x,y] = stageCoords(event.clientX,event.clientY);
  const point: [number, number] = [held.startX+x-held.x,held.startY+y-held.y];
  if (!insideBoard([x,y])) {
    apply({text:'Tavara jäi paikalleen.',changed:false,reaction:held.id,effect:'return'});
    return;
  }
  const side = goodbyeAt(event.clientX,event.clientY);
  if (side) {
    apply(sayGoodbye(game,held.id,side));
    return;
  }
  const target = floorRoom() ? cafeTarget(event.clientX,event.clientY,held.id,point) : hit(event.clientX,event.clientY,held);
  if (held.id === 'ella' && !target && boardEdgeSide(x)) {
    moveEllaTo(x);
    return;
  }
  sound.unlock();
  applyPlacement(held.id, point, target, floorRoom() ? preferredSlots(target, [x,y]) : undefined);
}
board.addEventListener('pointerup', event => {
  if (longPressPointer === event.pointerId) {
    window.clearTimeout(longPressTimer);
    longPressPointer = undefined;
  }
  if (finishBoardWalk(event.pointerId)) {
    suppressBoardClick = true;
    window.setTimeout(() => { suppressBoardClick = false; },750);
    event.preventDefault();
    if (board.hasPointerCapture(event.pointerId)) board.releasePointerCapture(event.pointerId);
    return;
  }
  const moved = drag?.moved;
  endDrag(event,false);
  if (moved) return;
  const [x,y] = tapPoint = [event.clientX,event.clientY];
  if ((event.target as HTMLElement).closest('.route, #concert-controls')) return;
  if (event.pointerType !== 'touch' || !event.isPrimary || (!floorRoom() && game.room !== 'home')) return;
  const node = (event.target as HTMLElement).closest<HTMLElement>('[data-nearby], [data-placement], [data-item]');
  sound.unlock();
  if (selected && isBoardBackground(event.target)) {
    apply({text:'Valinta peruttu.',changed:false});
    handledTouch = true;
    return;
  }
  if (node?.dataset.nearby) activateNearby(node.dataset.nearby);
  else if (selected && placeFromTap(event.target as HTMLElement,x,y)) {
    handledTouch = true;
    return;
  } else if (node?.dataset.placement) choose(find(game,node.dataset.placement)!);
  else if (node?.dataset.item) {
    const visible = !floorRoom() || (event.target as HTMLElement).closest('.device-command, .fixture-command') ? node : cafePointerItem(x,y) ?? node;
    choose(find(game,visible.dataset.item!)!);
  } else return;
  handledTouch = true;
});
board.addEventListener('pointercancel', event => {
  if (longPressPointer === event.pointerId) { window.clearTimeout(longPressTimer); longPressPointer = undefined; }
  if (!finishBoardWalk(event.pointerId)) endDrag(event,true);
});
board.addEventListener('lostpointercapture', event => {
  if (event.target !== board) return;
  if (longPressPointer === event.pointerId) { window.clearTimeout(longPressTimer); longPressPointer = undefined; }
  if (!finishBoardWalk(event.pointerId)) endDrag(event,true);
});
window.addEventListener('pointerup', event => {
  if (finishBoardWalk(event.pointerId)) return;
  if (!drag?.moved) endDrag(event,false);
});
window.addEventListener('pointercancel', event => {
  if (!finishBoardWalk(event.pointerId)) endDrag(event,true);
});
window.addEventListener('resize', () => {
  if (drag?.moved) return;
  if (floorRoom()) draw();
  else showPlacements(selected);
});

function activateNearby(id: string) {
  if (drag || selected || nearbyAction(game)?.target !== id) return;
  activateRoomAction(id);
}

function activateRoomAction(id: string) {
  const target = find(game, id)!;
  stopWalking();
  sound.unlock();
  if (game.room === 'home' && homeCommand(id)) useHomeTarget(id);
  else if (game.room === 'kitchen' && (id === 'fridge' || itemKind(target) === 'device')) choose(target);
  else if (itemKind(target) === 'storage') openStorage(target);
  else {
    const result = useRoomAction(game,id);
    if (!result.changed) result.reaction = id;
    apply(result);
    if (result.changed && itemKind(target) === 'gift') birthday();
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
    draw({ text: roomArrivalMessage(), changed: true });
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
    const held = selected ? find(game,selected) : undefined;
    if (held && carried.some(item => fillingPair(held,item))) showPlacements(selected);
    if (!selected && (nearbyAction(game)?.target ?? '') !== actionMarker) showPlacements('');
  }
  return true;
}

function moveEllaTo(x: number) {
  const pose = ella().pose;
  if (pose === 'handstand' || pose === 'swing' || pose === 'read') {
    stopHomePlay(game,pose);
    draw();
    persist();
  }
  if (updateWalk(() => walkTo(game,x))) persist();
}

type HorizontalDirection = 'ArrowLeft' | 'ArrowRight';
const arrows = new Set<string>(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']);
const heldDirections = new Map<string | number, HorizontalDirection>();
let walkFrame = 0;
let lastStep = 0;
function stepWalk(now: number) {
  const active = [...heldDirections.entries()].at(-1);
  if (!active) return;
  const [input,direction] = active;
  const elapsed = Math.max(0, Math.min(now - lastStep, 40));
  const distance = direction === 'ArrowLeft' ? -elapsed * .047 : elapsed * .047;
  const moved = updateWalk(() => walk(game, distance, selected, typeof input === 'number'));
  sprites.querySelector('.player')?.classList.toggle('walking', moved);
  lastStep = now;
  walkFrame = requestAnimationFrame(stepWalk);
}
function stopWalking(input?: string | number, save = true) {
  if (input === undefined) {
    heldDirections.clear();
    pointerWalk = undefined;
  } else {
    heldDirections.delete(input);
    if (save && pointerWalk?.pointer === input) pointerWalk = undefined;
  }
  if (heldDirections.size) return;
  cancelAnimationFrame(walkFrame);
  walkFrame = 0;
  sprites.querySelector('.player')?.classList.remove('walking');
  if (save) persist();
}
function startWalking(key: string, input?: string | number) {
  if (drag || dialog.open || document.hidden) return;
  const pose = ella().pose;
  if (pose === 'handstand' || pose === 'swing' || pose === 'read') {
    stopHomePlay(game,pose);
    draw();
    persist();
  }
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const level = key === 'ArrowUp' ? 'back' : 'front';
    const hint = walkRooms[game.room].back.blockedHint;
    if (updateWalk(() => changeWalkLevel(game,level),true)) persist();
    else if (level === 'back' && walkLevel(ella()) === 'front' && hint) inform(hint);
    return;
  }
  const direction = key === 'ArrowLeft' ? -1 : 1;
  updateWalk(() => walk(game, direction * 2,selected,typeof input === 'number'));
  if (input === undefined) { persist(); return; }
  heldDirections.set(input,key as HorizontalDirection);
  if (!walkFrame) {
    lastStep = performance.now();
    walkFrame = requestAnimationFrame(stepWalk);
  }
}

function pointerDirection(clientX: number,clientY: number): WalkDirection | undefined {
  const [x,y] = stageCoords(clientX,clientY);
  const [ellaX,ellaY] = position(ella());
  const dx = x-ellaX;
  const dy = y-ellaY;
  if (Math.hypot(dx,dy) < 3) return;
  if (Math.abs(dx) >= Math.abs(dy)) return dx < 0 ? 'ArrowLeft' : 'ArrowRight';
  return dy < 0 ? 'ArrowUp' : 'ArrowDown';
}

function setBoardWalkDirection(pointer: number,direction?: WalkDirection) {
  const active = pointerWalk;
  if (!active || active.pointer !== pointer || active.direction === direction) return;
  const previous = active.direction;
  active.direction = direction;
  if (previous && (previous === 'ArrowLeft' || previous === 'ArrowRight') &&
      (direction === 'ArrowUp' || direction === 'ArrowDown' || !direction)) stopWalking(pointer,false);
  if (direction) startWalking(direction,direction === 'ArrowLeft' || direction === 'ArrowRight' ? pointer : undefined);
}

function beginBoardWalk(event: PointerEvent) {
  if (pointerWalk) return;
  board.setPointerCapture(event.pointerId);
  pointerWalk = {pointer:event.pointerId};
  setBoardWalkDirection(event.pointerId,pointerDirection(event.clientX,event.clientY));
}

function beginHeldWalk(pointer: number, direction?: WalkDirection) {
  if (longPressPointer !== pointer || dialog.open || document.hidden) return;
  longPressPointer = undefined;
  board.setPointerCapture(pointer);
  pointerWalk = {pointer,direction};
  if (direction) startWalking(direction,direction === 'ArrowLeft' || direction === 'ArrowRight' ? pointer : undefined);
}

function updateBoardWalk(event: PointerEvent) {
  setBoardWalkDirection(event.pointerId,pointerDirection(event.clientX,event.clientY));
}

function finishBoardWalk(pointer: number) {
  if (pointerWalk?.pointer !== pointer) return false;
  pointerWalk = undefined;
  stopWalking(pointer);
  return true;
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
      !target?.closest('button,a[href]')) {
    event.preventDefault();
    if (!event.repeat) activateNearby(actionMarker);
  }
});
window.addEventListener('keyup', event => {
  if (heldDirections.has(event.key)) stopWalking(event.key);
});
window.addEventListener('blur', () => {
  saveOnLeave();
  cancelDrag();
});
let dialogFocus: HTMLElement | null = null;
function openDialog(title: string, body: string, css = '') {
  stopWalking();
  cancelDrag();
  dialog.className = css;
  const heading = '<button type="button" class="close" data-action="close" aria-label="Sulje">×</button><h2 id="dialog-title">'+title+'</h2>';
  const content = css === 'wardrobe' ? '<header class="wardrobe-heading">'+heading+'</header><div class="wardrobe-body">'+body+'</div>' : heading+body;
  dialog.replaceChildren(shell('<div class="dialog-inner">'+content+'</div>'));
  if (!dialog.open) {
    dialogFocus = document.activeElement as HTMLElement | null;
    dialog.showModal();
  }
}
dialog.addEventListener('close', () => {
  if (dialogFocus?.isConnected) dialogFocus.focus();
  else if (dialogFocus?.dataset.action === 'phone') top.querySelector<HTMLElement>('.phone-toggle')?.focus();
  else if (dialogFocus?.dataset.item) sprites.querySelector<HTMLElement>('[data-item="'+dialogFocus.dataset.item+'"]')?.focus();
  else if (dialogFocus?.dataset.nearby === 'bed') sprites.querySelector<HTMLElement>('[data-item="bed"]')?.focus();
});
function openStorage(item: Entity) {
  if (item.id === 'rack') { openWardrobe(); return; }
  const stored = storageItems(game,item.id);
  const outfits = item.id === 'cabinet' ? stored.filter(child => isHomeClothing(child.def)) : [];
  const clothes = outfits.map(child => {
    const {name,art:icon,color} = definition(child.def);
    return '<button class="home-outfit" type="button" data-action="home-wear:'+child.id+'" aria-label="'+name+
      '" aria-pressed="'+(costumeOnElla(game,'outfit') === child.def)+'">'+art(icon,color)+'</button>';
  }).join('');
  const controls = stored.map((child,index) => outfits.includes(child) ? '' :
    control(itemName(child),'take:'+index+':'+item.id,definition(child.def).art)).join('');
  if (outfits.length) {
    openDialog('Vaatekaappi','<div class="home-wardrobe"><div class="wardrobe-preview">'+
      character('ella',costumeOnElla(game,'outfit'),undefined,ellaAccessories())+'</div>'+
      '<div class="home-outfits" role="group" aria-label="Asut">'+clothes+'</div></div>'+
      (controls ? '<div class="dialog-actions">'+controls+'</div>' : ''),'home-cabinet');
    return;
  }
  openDialog(definition(item.def).name, controls
    ? '<div class="dialog-actions">'+controls+'</div>'
    : '<p>Tyhjä. Vedä tavara kalusteeseen, niin se pysyy tallessa.</p>');
}

function openTic(focus?: number, computer?: number) {
  const win = ticWin(game.ticBoard);
  const full = !game.ticBoard.includes(null);
  const status = win ? game.ticBoard[win[0]] === 'X' ? 'Voitit!' : 'Tietokone voitti.' : full ? 'Tasapeli!' : 'Sinun vuorosi.';
  const cells = game.ticBoard.map((mark,index) =>
    '<button type="button" class="tic-cell'+(win?.some(cell => cell === index) ? ' tic-winning' : '')+
    (index === computer ? ' tic-computer' : '')+'" data-action="tic-cell:'+index+'" aria-label="Rivi '+
    (Math.floor(index/3)+1)+', ruutu '+(index%3+1)+(mark ? ', '+(mark === 'X' ? 'risti' : 'nolla') : ', tyhjä')+
    '" aria-disabled="'+Boolean(mark || win || full)+'"><span aria-hidden="true" class="tic-'+(mark ?? 'empty')+'">'+
    (mark === 'X' ? '×' : mark === 'O' ? '○' : '')+'</span></button>').join('');
  openDialog('Risti-nolla','<p class="tic-status" role="status">'+status+'</p><div class="tic-grid" role="group" aria-label="Pelilauta">'+
    cells+'</div>'+control('Uusi peli','tic-reset',undefined,'primary'),'tic-dialog');
  if (focus !== undefined) dialog.querySelector<HTMLElement>('[data-action="tic-cell:'+focus+'"]')?.focus({preventScroll:true});
}

function playTicCell(index: number) {
  if (game.ticBoard[index] !== null || ticWin(game.ticBoard)) return;
  game.ticBoard[index] = 'X';
  const computer = chooseTicMove(game.ticBoard);
  if (computer !== undefined) game.ticBoard[computer] = 'O';
  persist();
  openTic(index,computer);
  sound.playEffect('chime',game.muted);
}

function ellaAccessories() {
  return {hat:costumeOnElla(game,'hat'), mask:costumeOnElla(game,'mask'), glasses:costumeOnElla(game,'glasses')};
}

function openWardrobe(followUp = false) {
  const stored = storageItems(game,'rack');
  const available = game.entities.filter(item => item.room === 'stage' && isCostume(itemKind(item)) &&
    (!item.parent || item.parent === 'rack'));
  const onElla = costumeKinds.map(kind => {
    const def = costumeOnElla(game,kind);
    if (!def || (def === 'casual' && !wornCostume(game,kind))) return '';
    const {name,art:icon,color} = definition(def);
    return control('Palauta · ' + name,'stage-return:'+kind,icon,'',color);
  }).join('');
  const clothes = available.map(item => {
    const {art:icon,color} = definition(item.def);
    return control('Pue · ' + itemName(item),'stage-wear:'+item.id,icon,'',color);
  }).join('');
  const objects = stored.map((item,index) => isCostume(itemKind(item)) ? '' :
    control(itemName(item),'take:'+index+':rack',definition(item.def).art)).join('');
  openDialog('Vaaterekki',
    '<div class="wardrobe-current"><div class="wardrobe-preview">' +
    character('ella',costumeOnElla(game,'outfit'),undefined,ellaAccessories()) +
    '</div><div><h3>Ellalla päällä</h3>' + (onElla ? '<div class="dialog-actions">'+onElla+'</div>' : '<p>Arkiasu</p>') + '</div></div>' +
    '<h3>Asut ja asusteet</h3>' + (clothes ? '<div class="dialog-actions wardrobe-options">'+clothes+'</div>' : '<p>Kaikki asusteet ovat käytössä tai toisessa huoneessa.</p>') +
    (objects ? '<h3>Muut tavarat</h3><div class="dialog-actions">'+objects+'</div>' : ''),'wardrobe');
  if (followUp) {
    const first = dialog.querySelector<HTMLElement>('[data-action^="stage-return:"], [data-action^="stage-wear:"]') ??
      dialog.querySelector<HTMLElement>('.close');
    first?.focus({preventScroll:true});
  }
}

function openPhone() {
  const contacts = visitors(game).sort((a,b) => Number(itemKind(b) === 'person') - Number(itemKind(a) === 'person')).map(item =>
    '<button type="button" class="control phone-contact" data-action="call:'+item.id+'">'+
    character(item.def,item.outfit)+'<span>'+definition(item.def).name+
    (item.room === game.room ? '<small>Jo täällä</small>' : '')+'</span></button>').join('');
  openDialog('Soita kaverille','<p id="phone-status" role="status"></p><div class="phone-contacts">'+contacts+'</div>','phone-dialog');
}
function birthday() {
  openDialog('Hyvää 9-vuotissyntymäpäivää, Ella!',
    '<div class="birthday-confetti" aria-hidden="true">'+Array.from({length: 30},(_, i) =>
      '<i style="--i:'+i+';--column:'+(3+(i*37)%94)+'%"></i>').join('')+'</div>'+
    '<div class="party-art">'+character('nova','glitter')+character('luna')+birthdayCake()+character('mango')+character('ella','party')+'</div>'+
    '<p>Yhdeksän kynttilää ja kokonainen maailma omaa leikkiä.</p>'+
    '<div class="dialog-actions">'+control('Jatka leikkiä','close',undefined,'primary')+'</div>','birthday');
  sound.playBirthday();
}
function action(key: string) {
  const [name,value,location] = key.split(':');
  switch (name) {
    case 'dishwasher': {
      if (value !== 'start' && value !== 'empty') break;
      const result = operateDishwasher(game,value);
      if (result.changed) {
        dialog.close();
        apply(result);
      } else {
        const status = dialog.querySelector('#dishwasher-status');
        if (status) status.textContent = result.text;
      }
      break;
    }
    case 'route': {
      const side = sides.find(side => side === value);
      stopWalking();
      if (side) updateWalk(() => followRoute(game,side,selected));
      break;
    }
    case 'goodbye': {
      const side = sides.find(side => side === value);
      if (side) apply(sayGoodbye(game,selected,side));
      break;
    }
    case 'phone':
      openPhone();
      break;
    case 'call': {
      const result = invite(game,value);
      if (result.changed) {
        dialog.close();
        apply(result);
      } else {
        const status = dialog.querySelector('#phone-status');
        if (status) status.textContent = result.text;
      }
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
    case 'take': {
      const parent = find(game,location);
      const item = parent && storageItems(game,parent.id)[Number(value)];
      if (parent && item) {
        if (dialog.open) dialog.close();
        const result = takeStored(game,parent,item);
        apply(result,result.changed ? item.id : '');
      }
      break;
    }
    case 'kitchen-close': {
      const fixtureId = fridgeOpen ? 'fridge' : recipeDevice;
      fridgeOpen = false;
      recipeDevice = '';
      clearRecipeCompletion();
      apply({text:'Voit jatkaa leikkiä.',changed:false},'',true);
      sprites.querySelector<HTMLElement>('[data-item="'+fixtureId+'"]')?.focus({preventScroll:true});
      break;
    }
    case 'recipe-pick': {
      const item = find(game,value);
      if (item) {
        apply({text:'Valitse vapaa paikka tai korostettu kohde.',changed:false},item.id);
        sprites.querySelector<HTMLElement>('[data-item="'+item.id+'"]')?.focus();
      }
      break;
    }
    case 'cook': {
      const device = find(game,value);
      if (!device) break;
      const result = cook(game,device);
      if (!result.changed) {
        apply(result);
        break;
      }
      clearRecipeCompletion();
      recipeDevice = device.id;
      completedDish = result.reaction ?? '';
      fridgeOpen = false;
      apply({...result,text:''});
      kitchenControls.querySelector<HTMLElement>('[data-action="kitchen-close"]')?.focus({preventScroll:true});
      recipeCompletionTimer = window.setTimeout(() => {
        const returnFocus = kitchenControls.contains(document.activeElement);
        const dishId = completedDish;
        clearRecipeCompletion();
        recipeDevice = '';
        draw();
        if (returnFocus) sprites.querySelector<HTMLElement>('[data-item="'+dishId+'"]')?.focus({preventScroll:true});
      },4000);
      break;
    }
    case 'recipe-serve':
      applyPlacement(value,[0,0],'ella');
      break;
    case 'stage-wear':
      applyPlacement(value,[0,0],'ella');
      openWardrobe(true);
      break;
    case 'stage-return': {
      const kind = costumeKinds.find(kind => kind === value);
      if (kind) {
        apply(returnCostume(game,kind));
        openWardrobe(true);
      }
      break;
    }
    case 'home-wear': {
      const clothing = find(game,value);
      if (!clothing) break;
      apply(wearFromHomeCabinet(game,clothing));
      openStorage(find(game,'cabinet')!);
      dialog.querySelector<HTMLElement>('[data-action="home-wear:'+value+'"]')?.focus({preventScroll:true});
      break;
    }
    case 'tic-cell': playTicCell(Number(value)); break;
    case 'tic-reset':
      game.ticBoard = emptyTicBoard();
      persist();
      openTic(0);
      break;
    case 'concert':
      if (game.room === 'stage' && game.concert) {
        apply(toggleConcert(game));
        sprites.querySelector<HTMLElement>('[data-item="platform"]')?.focus({preventScroll:true});
      }
      break;
    case 'effect': apply(toggleConfetti(game)); break;
    case 'stage-cue': playStageCue(value); break;
    case 'clock':
      openDialog('Vuorokausi','<p>Kello kulkee kaksi tuntia minuutissa, kun peli on näkyvissä. Aamu tulee itsestään kello 06.00. Voit aloittaa uuden aamun heti sängyn univalinnoista.</p><div class="dialog-actions">'+control('Asetukset','settings','gear')+'</div>');
      break;
    case 'wake':
    case 'morning':
      sampleDayClock();
      if (dialog.open && dialog.classList.contains('bed-dialog') && ellaIsSleeping(game)) {
        dialog.close();
        apply(name === 'morning' ? nextDay(game) : wakeElla(game));
      }
      break;
    case 'mute': {
      game.muted = !game.muted;
      apply({text:game.muted ? 'Äänet pois.' : 'Äänet päällä.',changed:true},selected,false);
      if (dialog.open) settings();
      break;
    }
    case 'settings': settings(); break;
    case 'fullscreen': void toggleFullscreen(); break;
    case 'reset':
      openDialog('Aloita alusta?','<p>Huoneet ja leikit palaavat alkutilaan.</p><div class="dialog-actions">'+control('Peruuta','close','heart','primary')+control('Aloita alusta','reset-confirm')+'</div>');
      break;
    case 'reset-confirm':
      sound.clearTrack();
      game = newGame();
      dayClockSample = document.hidden ? undefined : dayClockNow();
      startDayClock();
      dialog.close();
      apply({text:'Tervetuloa takaisin kissakahvilaan!',changed:false});
      persist(true);
      break;
    case 'close': dialog.close(); break;
  }
}
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await roomCard.requestFullscreen();
  } catch {
    inform('Koko näytön tila ei käynnistynyt. Voit jatkaa leikkiä.');
  }
}
document.addEventListener('fullscreenchange', () => draw());
function settings() {
  const availability = offlineReady ? 'Valmis offline-leikkiin.' : offlineFailed ? 'Offline-tila ei vielä onnistunut.' : 'Offline-tila valmistuu tuotantoversiossa.';
  openDialog('Asetukset','<p id="offline-state" role="status">'+availability+'</p><label class="volume">Äänenvoimakkuus <input type="range" min="0" max="100" value="'+Math.round(game.volume*100)+'" id="volume"></label>'+
    '<div class="dialog-actions">'+control(game.muted?'Palauta äänet':'Mykistä','mute','note')+
    control('Aloita alusta','reset','gear')+'</div>');
}
app.addEventListener('click',event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!button) return;
  if (handledTouch && event.detail && dialog.contains(button)) {
    handledTouch = false;
    return;
  }
  sound.unlock();
  if (button.dataset.nearby) activateNearby(button.dataset.nearby);
  if (button.dataset.action) action(button.dataset.action);
  const itemId = button.dataset.placement ?? button.dataset.item;
  if (itemId) {
    const item = find(game,itemId);
    if (item) choose(item);
  }
  if (event.detail === 0 && !dialog.open && !button.isConnected && !concertControls.contains(document.activeElement)) {
    const current = Array.from(app.querySelectorAll<HTMLButtonElement>('button')).find(node =>
      (itemId && node.dataset.item === itemId) ||
      (button.dataset.action && node.dataset.action === button.dataset.action));
    const nextKitchenStep = button.closest('.kitchen-panel') && kitchenControls.querySelector<HTMLElement>(
      '[data-action^="cook:"], [data-action^="recipe-serve:"], [data-action^="recipe-pick:"]');
    (current ?? (nextKitchenStep || (button.dataset.nearby ? sprites.querySelector<HTMLElement>('.player') : undefined)))?.focus();
  }
});
function placeFromTap(node: HTMLElement, x: number, y: number) {
  if (node.closest('.route')) return false;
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
  if (clicked?.dataset.placement) return false;
  if (!floorRoom()) {
    if (selected !== 'ella' || clicked) return false;
    applyPlacement(selected,point);
    return true;
  }
  const target = node.closest('.device-command, .fixture-command') ? clicked?.dataset.item : cafeTarget(x, y, selected, point);
  if (game.room === 'kitchen' && target && recipes.some(recipe => recipe.device === find(game,target)?.def) &&
      assessDrop(game,selected,target).allowed) {
    apply({text:'Vedä '+itemName(find(game,selected)!).toLowerCase()+' laitteeseen.',changed:false},selected,false);
    return true;
  }
  const attempted = assessDrop(game, selected, target, ...point);
  if (!target && !attempted.allowed) apply({text:'Valinta peruttu. Kokeile lattiaa.',changed:false});
  else applyPlacement(selected, point, target, preferredSlots(target, point));
  return true;
}
app.addEventListener('click',event => {
  if (!suppressBoardClick) return;
  suppressBoardClick = false;
  event.preventDefault();
  event.stopImmediatePropagation();
},true);
board.addEventListener('click', event => {
  if (handledTouch && event.detail) {
    handledTouch = false;
    tapPoint = undefined;
    event.stopPropagation();
    return;
  }
  if ((event.target as HTMLElement).closest('.route, #concert-controls')) return;
  const [x,y] = tapPoint ?? [event.clientX, event.clientY];
  tapPoint = undefined;
  if (event.detail && isBoardBackground(event.target)) {
    event.stopPropagation();
    if (selected) apply({text:'Valinta peruttu.',changed:false});
    return;
  }
  if (selected && event.detail) {
    if (placeFromTap(event.target as HTMLElement, x, y)) event.stopPropagation();
    else if (event.target === board) apply({text:'Valinta peruttu.',changed:false});
  } else if (floorRoom() && event.detail) {
    const clicked = (event.target as HTMLElement).closest<HTMLElement>('[data-item]');
    const visible = clicked && !(event.target as HTMLElement).closest('.device-command, .fixture-command') && cafePointerItem(x, y);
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
    sound.update(game.concert,game.muted,game.volume,quiet);
    persist();
  }
});
// Huoneessa käsitellyn kosketuksen click voi osua juuri avautuneeseen valikkoon.
dialog.addEventListener('pointerdown',() => { handledTouch = false; });
let lastRoam = performance.now();
function positionRoamingVisitor(item: Entity) {
  const node = sprites.querySelector<HTMLElement>('[data-item="'+item.id+'"]');
  const [x,y] = position(item);
  if (node) moveSprite(node,item,x,y);
  const marker = selected && placements.querySelector<HTMLElement>('[data-placement="'+item.id+'"]');
  const anchor = marker && markerAnchors.get(marker);
  if (marker && anchor) {
    const width = board.clientWidth;
    const height = board.clientHeight;
    const baseX = marker.style.getPropertyValue('--x');
    const markerX = Number.parseFloat(baseX) * (baseX.endsWith('%') ? width/100 : 1);
    const markerY = Number.parseFloat(marker.style.getPropertyValue('--marker-y'));
    const dx = Math.max(22,Math.min(width-22,markerX+(x-anchor[0])*width/100))-markerX;
    const dy = Math.max(22,Math.min(height-22,markerY+(y-anchor[1])*height/100))-markerY;
    marker.style.translate = dx+'px '+dy+'px';
  }
  for (const carried of children(game,item.id,'carry')) positionRoamingVisitor(carried);
}

window.setInterval(() => {
  const now = performance.now();
  const elapsed = Math.min(now-lastRoam,100);
  lastRoam = now;
  if (document.hidden || drag || dialog.open) return;
  for (const item of roamVisitors(game,elapsed)) positionRoamingVisitor(item);
},50);

const dayClockNow = () => performance.timeOrigin + performance.now();
let pageActive = true;
let dayClockSample = document.hidden ? undefined : dayClockNow();
let stopDayClock: (() => void) | undefined;
function sampleDayClock(suspending = false, now = dayClockNow()) {
  if (dayClockSample === undefined || (document.hidden && !suspending)) return;
  const elapsed = now - dayClockSample;
  // Jonoon jäänyt viesti voi edeltää nollausta tai tuoreempaa näytettä.
  if (elapsed <= 0) return;
  dayClockSample = now;
  const previousDay = game.day;
  const previousPhase = dayPhase(game);
  const previousHour = dayHour(game);
  const sleeping = ellaIsSleeping(game);
  advanceDayTime(game,elapsed);
  const cafeUpdate = advanceCafeTime(game,elapsed);
  if (cafeUpdate && !suspending) {
    if (game.room === 'cafe') {
      if (drag && find(game,drag.id)?.room !== game.room) cancelDrag();
      apply(cafeUpdate,find(game,selected)?.room === game.room ? selected : '',false);
    } else persist();
  }
  if (sleeping && !ellaIsSleeping(game)) {
    if (dialog.open && dialog.classList.contains('bed-dialog')) dialog.close();
    cancelDrag();
    const result = {text:'Hyvää huomenta, Ella!',changed:false,reaction:'ella'};
    apply(result,selected,false);
  } else if (dayHour(game) !== previousHour || game.day !== previousDay) {
    updateDayDisplay();
  }
  if (!suspending && (dayPhase(game) !== previousPhase || game.day !== previousDay)) persist();
}
function receiveDayTick(at: number) {
  if (!pageActive || document.hidden) return;
  if (dayClockSample === undefined) resumeDayClock();
  else sampleDayClock(false,at);
}
function startDayClock() {
  stopDayClock?.();
  const lifecycle = new AbortController();
  let worker: Worker | undefined;
  let fallback: number | undefined;
  const tick = (at: number) => {
    if (!lifecycle.signal.aborted) receiveDayTick(at);
  };
  const startFallback = () => {
    fallback = window.setInterval(() => tick(dayClockNow()),250);
  };
  stopDayClock = () => {
    lifecycle.abort();
    worker?.terminate();
    window.clearInterval(fallback);
  };
  try {
    worker = new Worker(new URL('./day-clock.worker.ts',import.meta.url),{type:'module',name:'day-clock'});
    worker.addEventListener('message',(event: MessageEvent<number>) => tick(event.data),{signal:lifecycle.signal});
    worker.addEventListener('error',() => {
      worker?.terminate();
      startFallback();
    },{once:true,signal:lifecycle.signal});
  } catch {
    startFallback();
  }
}
function saveOnLeave() {
  sampleDayClock(true);
  dayClockSample = undefined;
  stopWalking(undefined,false);
  // Älä kirjoita taustalle jäävän näkymän sijainteja uudemman tallenteen päälle.
  try {
    if ([SAVE,BACKUP].every(key => localStorage.getItem(key) === observedSaves.get(key))) persist();
  } catch { /* Tallennus voi olla estetty selaimen asetuksissa. */ }
}
function resumeDayClock() {
  if (!pageActive || document.hidden || dayClockSample !== undefined) return;
  lastRoam = performance.now();
  dayClockSample = performance.timeOrigin + lastRoam;
}

document.addEventListener('visibilitychange', () => {
  quiet = document.hidden;
  if (quiet) {
    cancelDrag();
    saveOnLeave();
  } else resumeDayClock();
  draw();
});
window.addEventListener('pagehide', () => {
  pageActive = false;
  sound.pause();
  saveOnLeave();
});
window.addEventListener('pageshow', event => {
  pageActive = true;
  resumeDayClock();
  if (event.persisted) sound.update(game.concert,game.muted,game.volume,document.hidden);
});
document.addEventListener('freeze',saveOnLeave);
document.addEventListener('resume',resumeDayClock);
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  let hadController = Boolean(navigator.serviceWorker.controller);
  const refreshOffline = () => {
    offlineReady = Boolean(navigator.serviceWorker.controller);
    const status = dialog.querySelector('#offline-state');
    if (offlineReady && status) status.textContent = 'Valmis offline-leikkiin.';
  };
  navigator.serviceWorker.addEventListener('controllerchange',() => {
    const shouldReload = hadController;
    hadController = Boolean(navigator.serviceWorker.controller);
    refreshOffline();
    if (shouldReload && hadController) location.reload();
  });
  refreshOffline();
  void navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration => registration.update()).catch(() => {
    offlineFailed = true;
    const status = dialog.querySelector('#offline-state');
    if (status) status.textContent = 'Offline-tila ei vielä onnistunut.';
    inform('Offline-valmius ei vielä onnistunut. Kokeile ladata sivu uudelleen.');
  });
}
draw();
inform(loaded.notice || roomArrivalMessage());
startDayClock();
