export const rooms = [
  { id: 'cafe', name: 'Kissakahvila', icon: 'cup', title: 'Kissakahvila', detail: 'Rapsutuksia ja herkkuja', wall: '#f5ddee', floor: '#d8b8ea', trim: '#a779ba' },
  { id: 'kitchen', name: 'Keittiö', icon: 'oven', title: 'Keittiö', detail: 'Sekoita, paista ja maistele', wall: '#d9f1e7', floor: '#abd9cb', trim: '#67a799' },
  { id: 'stage', name: 'Keikkasali', icon: 'mic', title: 'Keikkasali', detail: 'Kuunvalon pop', wall: '#dacdf8', floor: '#aa97d8', trim: '#8064b6' },
  { id: 'home', name: 'Ellan koti', icon: 'bed', title: 'Ellan koti', detail: 'Pyjamia ja pieniä yllätyksiä', wall: '#ffeadb', floor: '#f0bcca', trim: '#c88baa' },
] as const;
export type Room = typeof rooms[number]['id'];
export type WalkLevel = 'front' | 'back';
type WalkAction = { target: string; level: WalkLevel; label: string; x?: number; reach?: number; markerX?: number };
type WalkSpan = { left: number; right: number };
type RoomWalk = { back: { y: number; spans: readonly [WalkSpan, ...WalkSpan[]]; blockedHint?: string }; arrival: number; actions: WalkAction[] };
export const floorWalk = { y: 92, left: 7, right: 93 };
export const walkRooms: Record<Room, RoomWalk> = {
  cafe: {
    back: {
      y: 72, spans: [{ left: 7, right: 35 }, { left: 57, right: 93 }],
      blockedHint: 'Pöytä on tiellä. Kokeile sen sivulta.',
    }, arrival: 34,
    actions: [
      { target: 'door', level: 'back', label: 'Käy WC:ssä', x: 22 },
      { target: 'chair', level: 'front', label: 'Istumaan' },
      { target: 'chair2', level: 'front', label: 'Istumaan' },
      { target: 'chair3', level: 'back', label: 'Istumaan', x: 35, reach: 5 },
    ],
  },
  kitchen: {
    back: { y: 70, spans: [floorWalk] }, arrival: 32,
    actions: [
      { target: 'fridge', level: 'back', label: 'Avaa jääkaappi' },
      { target: 'oven', level: 'back', label: 'Katso tähtikeksien ohje' },
      { target: 'blender', level: 'back', label: 'Katso smoothien ohje' },
      { target: 'brewer', level: 'back', label: 'Katso kaakaon ohje' },
      { target: 'sink', level: 'back', label: 'Pese kädet' },
    ],
  },
  stage: {
    back: {
      y: 45, spans: [{ left: 33, right: 67 }], blockedHint: 'Lavalle pääsee lavan kohdalta.',
    }, arrival: 50,
    actions: [
      { target: 'platform', level: 'back', label: 'Esiintymään', reach: 18, markerX: 72 },
      { target: 'bench', level: 'front', label: 'Istumaan' },
      { target: 'bench2', level: 'front', label: 'Istumaan' },
      { target: 'rack', level: 'front', label: 'Avaa vaaterekki' },
    ],
  },
  home: {
    back: {
      y: 66, spans: [{ left: 7, right: 14 }, { left: 37, right: 93 }],
      blockedHint: 'Sänky on tiellä. Kokeile sen sivulta.',
    }, arrival: 52,
    actions: [
      { target: 'cabinet', level: 'back', label: 'Avaa vaatekaappi' },
      { target: 'bath', level: 'back', label: 'Peseydy' },
      { target: 'bed', level: 'front', label: 'Nukkumaan', x: 34, markerX: 34 },
      { target: 'home-book', level: 'back', label: 'Lue kirjaa', x: 44, reach: 5 },
      { target: 'home-mat', level: 'front', label: 'Seiso käsillä', x: 49, reach: 6 },
      { target: 'home-rings', level: 'back', label: 'Keinu renkaissa', x: 73, reach: 6, markerX: 78 },
      { target: 'home-tic', level: 'back', label: 'Pelaa risti-nollaa', x: 10, reach: 5 },
      { target: 'gift', level: 'front', label: 'Avaa lahja', x: 89 },
    ],
  },
};
export const phases = ['Aamu', 'Päivä', 'Ilta', 'Yö'] as const;

export type Kind = 'person' | 'cat' | 'food' | 'ingredient' | 'catfood' | 'toy' | 'outfit' | 'hat' | 'mask' | 'glasses' |
  'dish' | 'dirty' | 'tool' | 'mess' | 'trash' | 'seat' | 'petbed' | 'tree' |
  'table' | 'storage' | 'device' | 'sink' | 'bin' | 'stage' | 'bed' | 'bath' |
  'gift' | 'secret' | 'door' | 'window' | 'switch' | 'home-play';
type Definition = { name: string; kind: Kind; art: string; color: string; dish?: string; pattern?: string };
export const catalog = {
  ella: { name: 'Ella', kind: 'person', art: 'person', color: '#f2d487', pattern: 'ella' },
  aava: { name: 'Aava', kind: 'person', art: 'person', color: '#7c392e', pattern: 'aava' },
  sumi: { name: 'Sumi', kind: 'person', art: 'person', color: '#342350', pattern: 'sumi' },
  nova: { name: 'Nova', kind: 'person', art: 'person', color: '#794aba', pattern: 'nova' },
  luna: { name: 'Luna', kind: 'cat', art: 'cat', color: '#4b3b64', pattern: 'moon' },
  mochi: { name: 'Mochi', kind: 'cat', art: 'cat', color: '#fff3ec', pattern: 'fluff' },
  mango: { name: 'Mango', kind: 'cat', art: 'cat', color: '#ffbd79', pattern: 'stripes' },
  noki: { name: 'Noki', kind: 'cat', art: 'cat', color: '#756986', pattern: 'spot' },
  lumi: { name: 'Lumi', kind: 'cat', art: 'cat', color: '#c3d8f6', pattern: 'fluff' },
  pippuri: { name: 'Pippuri', kind: 'cat', art: 'cat', color: '#4d4265', pattern: 'patch' },
  helmi: { name: 'Helmi', kind: 'cat', art: 'cat', color: '#ffe6ad', pattern: 'moon' },
  disco: { name: 'Disco', kind: 'cat', art: 'cat', color: '#fff1db', pattern: 'calico' },
  tahti: { name: 'Tähti', kind: 'cat', art: 'cat', color: '#b7aecb', pattern: 'star' },
  milk: { name: 'Maito', kind: 'ingredient', art: 'carton', color: '#c4e7fc' },
  berry: { name: 'Mansikka', kind: 'ingredient', art: 'berry', color: '#f178a4' },
  cocoa: { name: 'Kaakaojauhe', kind: 'ingredient', art: 'jar', color: '#b97e73' },
  dough: { name: 'Taikina', kind: 'ingredient', art: 'cookie', color: '#ffdd91' },
  smoothie: { name: 'Mansikkasmoothie', kind: 'food', art: 'glass', color: '#f883b3', dish: 'glass' },
  cookies: { name: 'Tähtikeksit', kind: 'food', art: 'cookie', color: '#f3a562', dish: 'plate' },
  chocolate: { name: 'Kuuma kaakao', kind: 'food', art: 'cup', color: '#d4a9ed', dish: 'cup' },
  water: { name: 'Vesi', kind: 'food', art: 'glass', color: '#a9eaff', dish: 'glass' },
  coffee: { name: 'Kahvi', kind: 'food', art: 'cup', color: '#eec2e7', dish: 'cup' },
  muffin: { name: 'Muffinssi', kind: 'food', art: 'muffin', color: '#f4a1bf', dish: 'plate' },
  cake: { name: 'Kakkupala', kind: 'food', art: 'cake', color: '#fcbecb', dish: 'plate' },
  juice: { name: 'Mehu', kind: 'food', art: 'glass', color: '#ffbe82', dish: 'glass' },
  catfood: { name: 'Kissanruoka', kind: 'catfood', art: 'kibble', color: '#e9b38d', dish: 'bowl' },
  yarn: { name: 'Lankakerä', kind: 'toy', art: 'yarn', color: '#bd9eec' },
  mouse: { name: 'Leluhiiri', kind: 'toy', art: 'mouse', color: '#b8dcea' },
  apron: { name: 'Esiliina', kind: 'outfit', art: 'shirt', color: '#80d9be' },
  pajamas: { name: 'Pyjama', kind: 'outfit', art: 'moon-shirt', color: '#d7aff1' },
  gym: { name: 'Jumppa-asu', kind: 'outfit', art: 'weight-shirt', color: '#8bdbd1' },
  glitter: { name: 'Lava-asu', kind: 'outfit', art: 'shirt', color: '#9070da' },
  party: { name: 'Mekko', kind: 'outfit', art: 'flower-dress', color: '#fc8cbc' },
  casual: { name: 'Arkiasu', kind: 'outfit', art: 'shirt', color: '#f3a3b8' },
  heartShow: { name: 'Punainen sydänasu', kind: 'outfit', art: 'heart-shirt', color: '#d93659' },
  starShow: { name: 'Sininen tähtiasu', kind: 'outfit', art: 'star-shirt', color: '#3989e2' },
  popShow: { name: 'Valkea K-Pop-asu', kind: 'outfit', art: 'pop-shirt', color: '#fffafc' },
  feliciaMask: { name: 'Felicia-maski', kind: 'mask', art: 'lace-mask', color: '#24212c' },
  feliciaGlasses: { name: 'Felicia-lasit', kind: 'glasses', art: 'dark-glasses', color: '#23202c' },
  starhat: { name: 'Tähtihattu', kind: 'hat', art: 'starhat', color: '#ce91eb' },
  bowhat: { name: 'Rusettihattu', kind: 'hat', art: 'bowhat', color: '#ffaccc' },
  cup: { name: 'Muki', kind: 'dish', art: 'cup', color: '#ffd7ed' },
  pot: { name: 'Kahvikannu', kind: 'tool', art: 'pot', color: '#dfb9ec' },
  glass: { name: 'Lasi', kind: 'dish', art: 'glass', color: '#d6f1ff' },
  plate: { name: 'Lautanen', kind: 'dish', art: 'plate', color: '#fff6e8' },
  bowl: { name: 'Ruokakuppi', kind: 'dish', art: 'bowl', color: '#ffd6e5' },
  mop: { name: 'Moppi', kind: 'tool', art: 'mop', color: '#7fcebd' },
  cloth: { name: 'Siivousliina', kind: 'tool', art: 'cloth', color: '#8dd8cb' },
  spill: { name: 'Tahra', kind: 'mess', art: 'spill', color: '#b477a7' },
  crumbs: { name: 'Muruset', kind: 'mess', art: 'spill', color: '#db8e78' },
  wrapper: { name: 'Paperiroska', kind: 'trash', art: 'paper-ball', color: '#fff3eb' },
  chair: { name: 'Tuoli', kind: 'seat', art: 'chair', color: '#c997d5' },
  bench: { name: 'Yleisöpenkki', kind: 'seat', art: 'chair', color: '#ba9efa' },
  petbed: { name: 'Kissanpeti', kind: 'petbed', art: 'petbed', color: '#e9a1ce' },
  tree: { name: 'Kiipeilypuu', kind: 'tree', art: 'tree', color: '#b7a3df' },
  table: { name: 'Pöytä', kind: 'table', art: 'table', color: '#efb4c8' },
  counter: { name: 'Vitriini', kind: 'storage', art: 'counter', color: '#f3b1cf' },
  dishwasher: { name: 'Astianpesukone', kind: 'sink', art: 'dishwasher', color: '#a8dadd' },
  cafeEntrance: { name: 'Kahvilan ovi', kind: 'door', art: 'cafe-entrance', color: '#b572a6' },
  stageBar: { name: 'Baaritiski', kind: 'storage', art: 'stage-bar', color: '#8459ac' },
  pantry: { name: 'Tarvikehylly', kind: 'storage', art: 'pantry', color: '#aa84a8' },
  worktop: { name: 'Työtaso', kind: 'table', art: 'table', color: '#b5dbbc' },
  fridge: { name: 'Jääkaappi', kind: 'storage', art: 'fridge', color: '#abe0cd' },
  cabinet: { name: 'Vaatekaappi', kind: 'storage', art: 'fridge', color: '#dfa4ca' },
  rack: { name: 'Vaaterekki', kind: 'storage', art: 'rack', color: '#d5a5ec' },
  blender: { name: 'Tehosekoitin', kind: 'device', art: 'blender', color: '#bbd9f2' },
  oven: { name: 'Uuni', kind: 'device', art: 'oven', color: '#e4b7e5' },
  brewer: { name: 'Juomalaite', kind: 'device', art: 'brewer', color: '#f3bd9e' },
  sink: { name: 'Pesuallas', kind: 'sink', art: 'sink', color: '#94ded1' },
  bin: { name: 'Roskis', kind: 'bin', art: 'bin', color: '#b4c2ed' },
  platform: { name: 'Lava', kind: 'stage', art: 'stage', color: '#9e7ce3' },
  mic: { name: 'Mikrofoni', kind: 'toy', art: 'mic', color: '#dfb1ee' },
  bed: { name: 'Ellan sänky', kind: 'bed', art: 'bed', color: '#e9aad5' },
  bath: { name: 'Pesunurkkaus', kind: 'bath', art: 'sink', color: '#a4ded1' },
  brush: { name: 'Hammasharja', kind: 'tool', art: 'brush', color: '#bda2ef' },
  toothpaste: { name: 'Hammastahna', kind: 'tool', art: 'toothpaste', color: '#85daca' },
  gift: { name: 'Syntymäpäivälahja', kind: 'gift', art: 'gift', color: '#f497c0' },
  secret: { name: 'Yövalo', kind: 'secret', art: 'moon', color: '#ffe29d' },
  door: { name: 'WC', kind: 'door', art: 'door', color: '#cba3df' },
  stageSwitch: { name: 'Valokatkaisin', kind: 'switch', art: 'light-switch', color: '#f7d8ed' },
  homeBook: { name: 'Kissan kuvakirja', kind: 'home-play', art: 'home-book', color: '#bf9be8' },
  homeMat: { name: 'Jumppamatto', kind: 'home-play', art: 'home-mat', color: '#85daca' },
  homeRings: { name: 'Renkaat', kind: 'home-play', art: 'home-rings', color: '#ffd17c' },
  homeTic: { name: 'Risti-nolla', kind: 'home-play', art: 'home-tic', color: '#a4ccf2' },
} satisfies Record<string, Definition>;
export type Def = keyof typeof catalog;
export const definition = (id: Def): Definition => catalog[id];
export type Spawn = [id: string, def: Def, room: Room, x: number, y: number, size?: number];
export const cafePlaces = [
  { chair: 'chair', target: 'cafe-place-left', point: [18,54], dishes: [[24,47],[39,47]] },
  { chair: 'chair2', target: 'cafe-place-right', point: [82,54], dishes: [[61,47],[76,47]] },
  { chair: 'chair3', target: 'cafe-place-back', point: [50,38], dishes: [[38,32],[62,32]] },
] as const;
export const cafeDishes = ['plate','cup'] as const;
export const cafeDishwasher = 'cafe-dishwasher';
export const cafeCloth: Spawn = ['cafe-cloth','cloth','cafe',70,38];
export const cafeClothSlot = 15;
export const cafeFixtures: Spawn[] = [
  ['cafe-entrance','cafeEntrance','cafe',9,36,13],
  ['chair3','chair','cafe',46,49,12],
  [cafeDishwasher,'dishwasher','cafe',70,38,10],
  ...cafePlaces.map(({ target }): Spawn => [target,'crumbs','cafe',46,62,7]),
];
export const stageProps: Spawn[] = [
  ['stage-bar','stageBar','stage',12,62,20],
  ['stage-switch','stageSwitch','stage',19,19,7],
];
export const homeFixtures: Spawn[] = [
  ['home-book','homeBook','home',43,35,11],
  ['home-mat','homeMat','home',50,84,15],
  ['home-rings','homeRings','home',72,0,13],
  ['home-tic','homeTic','home',9,44,12],
];
export const homeClothes = ['pajamas','gym','party'] as const;
export const toothpasteHome = {x:89,y:58};
export const homeBed: Spawn = ['bed','bed','home',25,52,21];
export const homeGift: Spawn = ['gift','gift','home',89,84,12];
export const stageWardrobe: Spawn[] = [
  ['glitter','glitter','stage',90,69],
  ['starhat','starhat','stage',83,58,7],
  ['bowhat','bowhat','stage',91,58,7],
  ['heart-show','heartShow','stage',87,46],
  ['star-show','starShow','stage',87,46],
  ['pop-show','popShow','stage',87,46],
  ['felicia-mask','feliciaMask','stage',87,46],
  ['felicia-glasses','feliciaGlasses','stage',87,46],
];
export const aavaHome: Spawn = ['aava','aava','home',57,85,13];
export const novaHome: Spawn = ['nova','nova','home',77,76,13];
export const stageLights = [
  { id:'white', label:'Valkeat', beams:['#fff8e9b5','#fffdf4bc'], wash:'#a694ba50', switchColor:'#fff9e6' },
  { id:'blue', label:'Siniset', beams:['#8feaffaa','#73a9ffaa'], wash:'#23468b7a', switchColor:'#a4defb' },
  { id:'red', label:'Punaiset', beams:['#ff655dbd','#ff8a78b8'], wash:'#9d2a4b70', switchColor:'#ff9b94' },
  { id:'yellow', label:'Keltaiset', beams:['#fff26dbf','#ffd56abf'], wash:'#aa6d2370', switchColor:'#ffdf77' },
  { id:'green', label:'Vihreät', beams:['#9dfa86ba','#67e3a9ba'], wash:'#216d526a', switchColor:'#9ae6a4' },
] as const;
export type StageLight = typeof stageLights[number]['id'];
export const kitchenFixtures: Spawn[] = [
  ['pantry','pantry','kitchen',54,19,49],
  ['worktop','worktop','kitchen',48,78,33],
  ['kitchen-mouse','mouse','kitchen',25,58,8],
];
export const kitchenSpill: Spawn = ['kitchen-spill','spill','kitchen',79,70,10];
export const kitchenCrumbs: Spawn = ['kitchen-crumbs','crumbs','kitchen',51,75,7];
export const kitchenPaper: Spawn = ['wrapper','wrapper','kitchen',54,87];
export const kitchenToolShelf = { mop: [94.5,19.5], cloth: [85,19.5] } as const;
export const cafeFloorBowl: Spawn = ['floor-bowl','bowl','cafe',45,86];
export const spawns: Spawn[] = [
  ...cafeFixtures,
  ['door','door','cafe',22,35,15], ['tree','tree','cafe',34,44,21], ['counter','counter','cafe',70,38,33],
  ['table','table','cafe',46,62,20], ['chair','chair','cafe',34,65,13], ['chair2','chair','cafe',58,65,13],
  ['petbed','petbed','cafe',12,86,16], ['ella','ella','cafe',34,floorWalk.y,13], ['luna','luna','home',66,73,12],
  ['mango','mango','cafe',81,83,12], ['noki','noki','cafe',22,61,11],
  cafeFloorBowl, ['yarn','yarn','cafe',72,86], ['apron','apron','kitchen',31,66],
  ['fridge','fridge','kitchen',13,39,19], ['oven','oven','kitchen',37,45,21], ['blender','blender','kitchen',56,47,16],
  ['brewer','brewer','kitchen',72,45,16], ['sink','sink','kitchen',88,45,17], ['bin','bin','kitchen',90,75,13],
  ['milk','milk','kitchen',10,70], ['berry','berry','kitchen',23,72], ['dough','dough','kitchen',35,72],
  ['cocoa','cocoa','kitchen',49,72],
  ['mop','mop','kitchen',...kitchenToolShelf.mop], ['cloth','cloth','kitchen',...kitchenToolShelf.cloth],
  kitchenPaper, ['lumi','lumi','kitchen',19,87,11], ['glass','glass','kitchen',59,64],
  ...kitchenFixtures,
  kitchenSpill, kitchenCrumbs,
  ['platform','platform','stage',50,44,52], ['rack','rack','stage',87,46,19],
  ...stageProps,
  ...stageWardrobe,
  ['bench','bench','stage',29,71,16], ['bench2','bench','stage',71,71,16],
  ['water','water','stage',12,60], ['mic','mic','stage',64,45],
  ['disco','disco','stage',59,67,12], ['tahti','tahti','stage',82,84,11], ['sumi','sumi','stage',39,83,13],
  homeBed, ['cabinet','cabinet','home',53,38,19], ['bath','bath','home',83,44,22],
  ...homeClothes.map((def): Spawn => [def,def,'home',53,38]), ['brush','brush','home',80,60],
  ['toothpaste','toothpaste','home',toothpasteHome.x,toothpasteHome.y,7],
  ['secret','secret','home',17,23,11], homeGift,
  ['petbed2','petbed','home',17,79,16], ['mochi','mochi','home',28,86,11],
  ['pippuri','pippuri','kitchen',31,88,11], ['helmi','helmi','stage',67,83,11], ['mouse','mouse','home',8,88],
  ['crumbs','crumbs','home',51,86],
  aavaHome, novaHome,
  ...homeFixtures,
];
export const cafeFloor = { left: 6, right: 94, top: 290 / 5.6, bottom: 94 };
// Kannattelupisteet kalustekuvan SVG-koordinaateissa.
export const cafeSlots = {
  table: [[17, 47], [39, 43], [61, 43], [83, 47]],
  tree: [[22, 56], [75, 63], [61, 32]],
  counter: [...[26, 43, 60].flatMap(y => [16, 33, 50, 67, 84].map(x => [x,y] as const)), [84,13] as const],
} as const;
export const cafeDisplay = ['cake', 'muffin', 'catfood', 'pot', 'cup', 'plate', 'bowl'] as const;
export const kitchenFridgeStock = ['milk', 'berry', 'dough'] as const;
export const kitchenDisplay = ['cocoa', 'glass', 'cup', 'plate'] as const;
export const kitchenShelfSlots = kitchenDisplay.map((_, index) => [8 + index * 14, 28] as const);
export const fridgePickup = { x: 16, y: 62 };
export const cafeWcReturn = { x: 22, y: 72 };
export type KitchenMeal = 'smoothie' | 'cookies' | 'chocolate';
export const recipes: { device: Def; ingredients: Def[]; vessel: Def; output: KitchenMeal; action: string }[] = [
  { device: 'blender', ingredients: ['milk', 'berry'], vessel: 'glass', output: 'smoothie', action: 'Sekoita smoothie' },
  { device: 'oven', ingredients: ['dough'], vessel: 'plate', output: 'cookies', action: 'Paista keksit' },
  { device: 'brewer', ingredients: ['milk', 'cocoa'], vessel: 'cup', output: 'chocolate', action: 'Tee kaakao' },
];
