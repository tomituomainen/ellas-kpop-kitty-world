import { definition, floorWalk, rooms } from './content.js';
import type { Def, Room } from './content.js';

const ink = '#62446f';
const star = '50 10 60 36 88 37 66 54 74 82 50 66 26 82 34 54 12 37 40 36';
const heart = 'M50 72C36 61 19 50 22 36c3-14 21-16 28-3 7-13 25-11 28 3 3 14-14 25-28 36Z';
const wrap = (body: string, view = '0 0 100 100', alignment = 'xMidYMid') => '<svg aria-hidden="true" focusable="false" viewBox="' + view + '" preserveAspectRatio="'+alignment+'" xmlns="http://www.w3.org/2000/svg"><g stroke="' + ink + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>';
const rect = (x: number,y: number,w: number,h: number,fill: string,r = 8) =>
  '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
const ellipse = (x: number,y: number,rx: number,ry: number,fill: string, stroke = '') =>
  '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+stroke+'/>';
const path = (d: string, fill = 'none') => '<path d="'+d+'" fill="'+fill+'"/>';
const badge = (x: number,y: number,sz: number,fill: string,shape = star) =>
  '<g transform="translate('+x+' '+y+') scale('+sz+')">'+(shape === star ? '<polygon points="'+star+'" fill="'+fill+'"/>' : path(shape,fill))+'</g>';

export function art(key: string, c = '#dbb1ec', filled = false) {
  switch(key) {
    case 'home-book': return wrap(rect(18,16,63,69,c,7)+rect(23,20,53,60,'#fbebff',5)+
      path('M17 25h11v55H17Z',c)+path('M39 54V38l10 8 11-8v16q-10 14-21 0Z','#f4bd86')+path('M43 52h1m11 0h1'));
    case 'phone': return wrap(rect(25,7,50,86,c,10)+rect(31,15,38,61,'#fff5fb',6)+
      path('M40 37q-8 9 2 19t19 3l-8-7-6 2-6-6 2-5Z','#8bdcbd')+ellipse(50,84,5,3,'#fff1f9'));
    case 'fullscreen': return wrap(path('M18 40V18h22M60 18h22v22M82 60v22H60M40 82H18V60')+path('M18 18l25 25m39-25L57 43m25 39L57 57M18 82l25-25','#fffafd'));
    case 'fullscreen-exit': return wrap(path('M40 18v22H18M60 40h22V18M82 60H60v22M40 82V60H18'));
    case 'reset': return wrap(path('M20 40a31 31 0 1 1-2 23M20 40V18m0 22h22'));
    case 'note-off': return wrap(path('M38 66V21l39-7v41l-9 3V31l-21 4v36q-5 15-21 13-12-3-7-12 6-9 19-6Z')+path('M18 18l64 64','#fffafd'));
    case 'home-mat': return wrap(path('M17 33h66l13 39H4Z',c)+
      path('M10 73h79v6H10Z','#69b9ae')+path('M16 64h68M20 53h60M24 43h53')+badge(43,39,.14,'#fff1ab'));
    case 'home-tic': return wrap(rect(8,9,84,82,'#9774bc',12)+rect(12,9,76,73,c,10)+
      rect(20,16,60,59,'#fff5fb',6)+path('M40 17v57M60 17v57M21 36h58M21 55h58')+
      '<path d="m25 21 10 10m0-10-10 10m21 10 9 10m0-10-9 10" stroke="#984577" stroke-width="4"/>'+
      '<circle cx="69" cy="27" r="6" fill="none" stroke="#387c86" stroke-width="4"/><circle cx="70" cy="65" r="6" fill="none" stroke="#387c86" stroke-width="4"/>');
    case 'toothpaste': return wrap(path('M29 15h40l-8 59H38Z',c)+path('M29 15h40v8H29Z','#fff2ef')+
      rect(36,72,28,17,'#f1bcda',4)+path('M37 50q11-10 24-1-11 10-24 1Z','#fff4ec'));
    case 'home-rings': return homeRings(c,'');
    case 'cup': return wrap(path('M67 36h12c18 0 15 27-4 28h-9','#fff1ed')+path('M23 27h50l-5 43q-1 13-16 13H43q-15 0-16-13Z',c)+ellipse(48,27,25,7,filled?'#8f5043':'#fff0e4')+badge(37,44,.23,'#fff0a8',heart));
    case 'pot': return wrap(path('M71 37q24-9 22 17-2 17-20 14l-2-9q10 3 12-9 1-9-10-5Z','#fff1ed')+
      path('M17 39h13l6-12h29l8 13 6 24q0 17-16 19H38q-17-1-17-16l3-15Z',c)+
      ellipse(50,29,17,5,'#fff0e4')+ellipse(49,22,6,5,'#efafcc')+badge(38,42,.25,'#fff0a8',heart));
    case 'glass': return wrap((filled ? path('M53 37l10-25 16-3') : '')+path('M25 29h50l-8 54q-1 6-7 6H40q-6 0-7-6Z','#fff2fa')+
      (filled ? path('M29 49q22 8 42-1l-6 34H35Z',c)+ellipse(44,61,3,4,'#fffbea','stroke="none"')
        : '<path d="M32 40l5 37" fill="none" stroke="#d6bcd2" stroke-width="2"/>'));
    case 'bowl': return wrap(ellipse(50,74,38,10,'#ecd3e7','stroke="none"')+path('M13 44q1 32 19 34h36q18-2 19-34Z',c)+ellipse(50,45,37,12,'#fff2e3')+
      (filled ? ellipse(49,46,24,7,'#af786e','stroke="none"')+path('M36 44h1m11 5h1m10-5h1') : '')+badge(38,51,.24,'#fff1c8',heart));
    case 'kibble': return wrap(path('M29 15h42l-3 15 10 47q0 8-8 8H30q-8 0-8-8l10-47Z',c)+
      path('M32 29h36M29 20h42')+ellipse(50,57,18,16,'#fff5df')+
      ellipse(50,62,7,5,'#985645')+ellipse(42,53,3,3,'#985645')+ellipse(50,50,3,3,'#985645')+ellipse(58,53,3,3,'#985645'));
    case 'plate': return wrap(ellipse(50,56,41,21,c)+ellipse(50,53,28,12,'#efdaed'));
    case 'berry': return wrap(path('M20 39q6-19 30-10 24-9 30 10 8 19-24 47-6 6-12 0Q12 58 20 39Z',c)+path('M49 32 30 16l18 1 7-9 8 19 14-9-5 14Z','#a9dd9a')+path('M33 51l2 4m15-12v5m15 3-2 4m-13 8v5'));
    case 'carton': return wrap(path('M29 37V24l10-12h25l12 15v55l-16 9-31-9Z',c)+path('M29 37 60 44l16-17M60 44v47M60 44V29l4-17')+badge(32,48,.25,'#fff5ed'));
    case 'jar': return wrap(rect(24,22,52,65,c,12)+rect(20,18,60,15,'#fcedd9',5)+rect(23,47,54,24,'#ffe9d7',0)+badge(40,47,.2,'#d5927d',heart));
    case 'cookie': return wrap(ellipse(50,52,35,34,c)+badge(22,25,.56,'#ffecb7')+ellipse(31,35,3,3,'#a96262','stroke="none"')+ellipse(68,64,3,3,'#a96262','stroke="none"'));
    case 'muffin': return wrap(path('M24 49h52l-9 35H33Z','#bd9be0')+path('M16 49q-2-12 11-16 0-13 14-12 5-15 21-7 6 3 7 11 14 2 17 15 6 14-12 15H27q-11 0-11-6Z',c)+ellipse(56,14,7,7,'#ef779d')+path('M40 60l3 15m17-15-3 15'));
    case 'cake': return wrap(path('M17 40 67 19 87 49v30L17 84Z',c)+path('M17 40 67 19 87 49l-70 5Z','#fff4e1')+path('M17 67 87 62')+ellipse(62,23,10,7,'#f282ad'));
    case 'yarn': return wrap(ellipse(46,51,30,30,c)+path('M23 33q27 3 45 34M34 24q27 6 43 29M17 48q29 8 38 32M23 67q13-8 22-25M53 78q10 10 21 4 7-5 14 0'));
    case 'mouse': return wrap(path('M65 70q20 16 26 1')+ellipse(44,61,30,19,c)+ellipse(27,45,11,12,'#f7b4ca')+ellipse(12,65,5,4,'#b67fa4')+ellipse(22,61,2.5,2.5,ink,'stroke="none"'));
    case 'shirt': case 'heart-shirt': case 'star-shirt': case 'pop-shirt': case 'moon-shirt': case 'weight-shirt':
      return wrap(path('M36 21q14 15 28 0l23 13-9 22-12-5v31H34V51l-12 5-9-22Z',c)+shirtDetail(key,38,39,.24));
    case 'flower-dress': return wrap(path('M35 17q15 19 30 0l12 15-12 11 19 38q-34 16-68 0l19-38-12-11Z',c)+
      shirtDetail(key,36,55,.29));
    case 'lace-mask': return wrap('<g transform="translate(-32 -39) scale(1.65)">'+faceMask(c)+'</g>');
    case 'dark-glasses': return wrap('<g transform="translate(-23 -17) scale(1.45)">'+darkGlasses(c)+'</g>');
    case 'mop': return wrap(path('M48 72 68 13q1-4-4-6-4-1-6 4L39 69Z','#f4be9e')+path('M36 64h16q15 9 21 21-11 5-24-1-8 8-24 3-8-1-10-5Z',c)+path('M30 80l10-11m9 12-1-11m15 12-9-10'));
    case 'cloth': return wrap(path('M15 49 59 22l26 29-8 25-47 8Z',c)+path('M15 49 48 59 85 51M48 59l-5 20'));
    case 'paper-ball': return wrap(
      path('M17 39 25 24 41 22 51 13 65 21 80 25 86 41 82 56 88 68 75 82 58 79 46 88 32 80 20 80 13 65 18 52Z',c)+
      path('M25 25 36 42 21 55 38 59 32 77M51 15 48 34 61 43 79 26M38 59 52 50 63 63 58 78M63 63 77 56 86 68','#e6d3e6')+
      path('M36 42 48 34M21 55 34 50M52 50 61 43M45 87 49 71 38 59'));
    case 'spill': return wrap(path('M10 61q1-7 20-9 4-12 20-7 8-1 16 7 23-5 22 8 2 10-19 11-27 4-49 0-9-2-10-10Z',c)+ellipse(81,43,5,3,c));
    case 'cookie-crumbs': return wrap(ellipse(24,61,8,6,c)+ellipse(45,48,6,5,'#ffde9e')+
      ellipse(58,62,7,4,c)+ellipse(78,52,5,4,'#ffde9e')+ellipse(42,72,4,3,c));
    case 'chair': return wrap(rect(26,54,7,30,'#d095ab',3)+rect(67,54,7,30,'#d095ab',3)+rect(26,19,48,41,c,11)+rect(20,56,60,13,'#f5d2df',6)+badge(40,27,.2,'#fff0db',heart));
    case 'petbed': return wrap(ellipse(50,66,45,23,c)+ellipse(50,59,32,12,'#fce4f1')+path('M13 68q37 17 74 0')+badge(42,65,.16,'#fff4d8',heart));
    case 'tree': return wrap(rect(13,83,74,10,c)+rect(45,34,11,52,'#d9b795',4)+rect(22,60,11,25,'#d9b795',4)+
      rect(70,62,10,23,'#d9b795',4)+rect(7,55,39,9,c)+rect(57,62,35,9,c)+rect(40,31,43,10,c)+
      path('M53 31V14l9 5 8-5 9 5 7-5v17Z','#f9d1df')+path('M45 45h11m-11 7h11m-11 20h11'));
    case 'table': return wrap(rect(26,55,9,36,'#bd8aa9',3)+rect(65,55,9,36,'#bd8aa9',3)+ellipse(50,49,46,17,c)+
      '<ellipse data-surface cx="50" cy="44" rx="46" ry="14" fill="#fff0e9"/>'+badge(43,34,.14,'#f6b6cb',heart));
    case 'counter': return wrap(rect(4,75,92,18,c,6)+rect(8,9,84,67,'#f7eafa',9)+path('M10 26h80M10 43h80M10 60h80M10 74h80')+
      '<g aria-hidden="true" stroke="#805875" stroke-width=".7" stroke-linejoin="round">'+
      [72,70,68].map(y => '<ellipse cx="25" cy="'+y+'" rx="8" ry="2.3" fill="#fff6e8"/>').join('')+
      '<path d="M42 63h10l-1 6h-8Z M52 64q5-1 2 3h-2" fill="#f3bfd9"/>'+
      '<path d="M40 67h10l-1 6h-8Z M50 68q5-1 2 3h-2" fill="#fff6e8"/></g>'+
      rect(2,76,96,8,'#fff1dc',4)+badge(44,81,.12,'#fff5dc',heart),'0 -5 100 110');
    case 'dishwasher': return wrap(rect(13,15,74,70,c,7)+rect(19,35,62,43,'#e9fbff',6)+rect(29,40,42,6,'#7899ad',3)+
      ellipse(69,25,4,4,'#7fc59b')+ellipse(76,25,3,3,'#ecacc3')+path('M30 62h40m-33 6h26'));
    case 'pantry': return wrap('<rect x="1" y="12" width="98" height="22" rx="3" fill="#fff5ea" stroke="'+c+'" stroke-width=".8"/>'+
      '<path d="M2 28h96v4H2Z" fill="'+c+'"/>'+
      [15,29,43,57,71,85].map(x => '<path d="M'+x+' 15v11" stroke="#e8d1d9" stroke-width=".5"/>').join(''),'0 12 100 22');
    case 'fridge': return wrap(rect(20,83,9,9,ink,3)+rect(71,83,9,9,ink,3)+rect(17,9,66,77,c,11)+path('M18 37h64M29 22v8m0 17v12')+badge(57,48,.16,'#fff3cb')+badge(57,24,.13,'#fff1ed',heart));
    case 'fridge-open': return wrap(rect(20,83,9,9,ink,3)+rect(71,83,9,9,ink,3)+rect(17,9,66,77,c,11)+
      rect(22,16,56,65,'#edf8ee',5)+path('M23 39h54M23 62h54')+path('M17 11 3 19v70l14-4Z',c));
    case 'fridge-open-landscape': return wrap(rect(20,90,9,7,ink,3)+rect(78,90,9,7,ink,3)+rect(14,3,77,91,c,8)+
      rect(17,6,71,84,'#edf8ee',4)+path('M18 34h69M18 62h69')+path('M14 4 3 12v79l11-3Z',c));
    case 'rack': return wrap(path('M20 85V16h60v69M11 86h18m42 0h18')+path('M43 40q-4-10 5-10 9 1 4 8l-1 5 21 12H30l21-12')+path('M43 48q7 6 14 0l15 7-6 13-7-1v15H41V67l-7 1-6-13Z',c));
    case 'oven': return wrap(rect(15,86,8,7,'#a881a6',3)+rect(76,86,8,7,'#a881a6',3)+rect(11,19,78,69,c,9)+rect(20,44,60,33,'#674f81',6)+path('M28 52h44','#fff2e1')+ellipse(24,32,4,4,'#fff2e1')+ellipse(39,32,4,4,'#fff2e1')+ellipse(73,32,4,4,'#ffb4a1')+badge(43,55,.15,'#fbe28f'));
    case 'blender': return wrap(rect(30,67,40,22,c)+path('M28 20h42l-7 49H39Z','#edf9ff')+path('M31 38q18 5 36 0l-4 28H39Z','#f3c8ea')+path('M70 27h10q10 0 6 11l-9 16H66')+rect(24,13,51,9,c,5)+ellipse(50,78,4,4,'#fff4c4'));
    case 'brewer': return wrap(rect(18,18,66,67,c)+rect(26,28,48,40,'#765579',6)+path('M42 35h17m-9 0v9m-12 5h24l-4 12H42Z','#fcebd8')+rect(13,74,76,13,'#fcebd8',5));
    case 'sink': return wrap(rect(20,52,60,37,c,7)+path('M49 54v34M30 66h9m22 0h9')+ellipse(50,51,40,12,'#fff6ea')+ellipse(50,49,26,6,'#a9dce2')+path('M50 46V30q2-12 12-10 5 1 8 7'));
    case 'bin': return wrap(path('M24 34h52l-7 52H31Z',c)+rect(17,25,66,11,'#e1ddfa',5)+path('M43 23v-5h14v5M41 47l3 25m13-25-3 25'));
    case 'bed': return wrap(rect(8,55,8,28,'#b67ba3',3)+rect(84,58,8,25,'#b67ba3',3)+rect(7,22,86,43,c,12)+rect(8,52,85,23,'#edabc8',9)+rect(15,39,31,19,'#fff2e8',8)+path('M64 39h21q8 0 8 9v20H50V50q0-11 14-11Z','#ceabe9')+badge(60,43,.23,'#fff1b1'));
    case 'stage': return wrap(ellipse(50,62,47,22,'#7457a9')+ellipse(50,54,47,21,c)+ellipse(50,51,41,14,'#c7a6fa')+badge(41,41,.19,'#fff0a7')+path('M13 67q36 17 74 0'),'0 17 100 75');
    case 'mic': return wrap(path('M35 84 20 71l31-31 13 13Z',c)+ellipse(65,34,20,18,'#ad83ce')+path('M53 23 75 44M50 31l19 18m-8-30 17 17')+badge(10,19,.18,'#fff0ac'));
    case 'brush': return wrap(path('M22 75 64 29l8 7-42 47q-5 5-10 0Z',c)+rect(61,14,22,19,'#a8e3cc',3)+
      path('M68 14v10m8-10v10')+(filled ? path('M60 16q-2-8 7-9l7-4q8-1 10 4l-2 9Z','#fff9ec') : ''));
    case 'gift': return wrap(rect(17,39,66,46,c)+rect(12,29,76,17,'#fac7df',5)+path('M44 29h12v56H44Z','#fff0ad')+path('M50 29Q22 28 27 16q5-10 23 13 19-23 23-13 5 12-23 13Z','#fff0ad')+badge(57,49,.20,'#fff2a1'));
    case 'moon': return wrap(path('M65 12a38 38 0 1 0 22 55C60 75 38 41 65 12Z',c)+ellipse(33,59,3,4,ink,'stroke="none"')+path('M42 65q3 5 7 1')+badge(68,27,.23,'#fff2b0'));
    case 'cafe-entrance': return wrap(rect(21,5,58,87,c,7)+rect(29,13,42,71,'#fff0d6',4)+
      rect(34,20,32,28,'#bde7f5',4)+path('M50 20v28M34 34h32')+ellipse(65,61,3,3,'#80518b')+
      rect(35,68,31,9,'#f3bfd9',3));
    case 'cafe-entrance-open': return wrap(rect(21,5,58,87,c,7)+rect(29,13,42,71,'#634669',4)+
      path('M33 84V16L61 9v82Z','#fff0d6')+path('M38 23l17-4v24l-17 1Z','#bde7f5')+ellipse(55,59,2,3,'#80518b'));
    case 'stage-bar': return wrap(rect(11,45,78,43,c,5)+rect(6,37,88,12,'#efcdea',5)+
      rect(19,54,62,24,'#ae88dc',4)+path('M31 66h38','#fff0ff'));
    case 'door': return wrap(path('M22 88V36a28 28 0 0 1 56 0v52Z',c)+path('M32 79V37a18 18 0 0 1 36 0v42Z','#80518b')+
      '<g class="wc-panel">'+path('M32 79V37a18 18 0 0 1 36 0v42Z','#fbe4f3')+ellipse(61,68,4,4,'#efad72')+
      '<text x="50" y="52" text-anchor="middle" fill="#62446f" stroke="none" font-family="system-ui" font-weight="900" font-size="16">WC</text></g>');
    case 'light-switch': return wrap(rect(21,8,58,84,'#fff4fb',11)+rect(32,23,36,52,c,7)+
      path('M33 53h34v15a5 5 0 0 1-5 5H38a5 5 0 0 1-5-5Z','#fff2dd')+ellipse(49,37,5,5,'#fff4b4'));
    case 'starhat': case 'bowhat': return wrap('<g transform="translate(-14 23) scale(1.28)">'+hatShape(key,c)+'</g>');
    case 'paw': return wrap(ellipse(50,62,23,18,c)+ellipse(24,40,9,12,c)+ellipse(42,31,8,12,c)+ellipse(59,31,8,12,c)+ellipse(77,42,8,11,c));
    case 'star': return wrap(badge(1,1,.98,c));
    case 'heart': return wrap(path(heart,c));
    case 'sun': return wrap(ellipse(50,50,21,21,c)+path('M50 10v12m0 56v12M10 50h12m56 0h12M22 22l8 8m40 40 8 8m0-56-8 8M30 70l-8 8'));
    case 'note': return wrap(path('M38 66V21l39-7v41l-9 3V31l-21 4v36q-5 15-21 13-12-3-7-12 6-9 19-6Z',c));
    case 'gear': return wrap(path('M46 15h8l5 10 9 3 11-4 6 7-4 11 3 9 10 5-2 8-11 3-5 8 1 12-8 4-10-7H48l-8 7-9-4 1-12-6-8-11-3-2-8 10-5 3-10-4-10 7-7 10 4 9-3Z',c)+ellipse(53,53,14,14,'#fff5fc'));
    default: return wrap(badge(5,5,.9,c));
  }
}

function hatShape(icon: string, color: string) {
  const crown = icon === 'starhat' ? path('M30 34 35 5q15-9 30 0l5 29Z',color)
    : path('M26 33q-1-26 24-26t24 26Z',color);
  return crown+ellipse(50,34,32,5,color)+
    (icon === 'starhat' ? badge(41,10,.18,'#fff1a4') : path('M50 24Q34 10 35 24t15 3q15 11 15-3t-15 0Z','#fcea9e'));
}

function shirtDetail(icon: string, x: number, y: number, size: number) {
  const symbol = icon === 'moon-shirt' ? path('M64 8q-8 32 22 49Q57 93 26 70 0 42 27 18 42 5 64 8Z','#fff0a8')
    : icon === 'weight-shirt' ? rect(8,42,84,15,'#654c87',5)+rect(12,25,21,49,'#fff4bd',4)+rect(67,25,21,49,'#fff4bd',4)
    : icon === 'flower-dress' ? ellipse(50,24,14,20,'#fff3fb')+ellipse(76,50,20,14,'#fff3fb')+
      ellipse(50,76,14,20,'#fff3fb')+ellipse(24,50,20,14,'#fff3fb')+ellipse(50,50,15,15,'#ffe694') : '';
  if (symbol) return '<g transform="translate('+x+' '+y+') scale('+size+')">'+symbol+'</g>';
  if (icon === 'pop-shirt') {
    return '<g transform="translate('+x+' '+y+') scale('+size+')">'+
      path('M7 64 43 26 52 41 83 9 91 19 51 65 40 49 17 75Z','#af81e7')+
      path('M23 90h58m-42 9h43','none')+'</g>';
  }
  return badge(x,y,size,icon === 'heart-shirt' ? '#fff0f8' : '#fff3d4',icon === 'star-shirt' ? star : heart);
}

function faceMask(color: string) {
  return path('M30 50 24 46m46 4 6-4M30 50q10 3 20-3 10 6 20 3l-2 12q-5 7-18 8-13-1-18-8Z',color)+
    '<g fill="none" stroke="#ad9ab0" stroke-width="1.15">'+
    path('M34 54q4 8 8 0 4 10 8 0 4 10 8 0 4 8 8 0M36 61q7-6 14 4 7-10 14-4')+
    '</g>'+[39,46,54,61].map(x => ellipse(x,59,1.1,1.1,'#e1cddb','stroke="none"')).join('');
}

function darkGlasses(color: string) {
  return path('M23 39q15-4 26 3 1 1 2 0 11-7 26-3-1 16-9 19-12 3-16-9h-4q-4 12-16 9-8-3-9-19Z',color)+
    '<g stroke="#c1aec9" stroke-width="1.5">'+path('M28 43l9-1m18 2 11-2')+'</g>';
}

export function stageEffectsArt() {
  const confetti = Array.from({length: 105},(_,i) =>
    '<i style="--column:'+((i*37)%105 / 104 * 100)+'%;--delay:-'+((i*23)%101 / 17)+'s;--fall:'+(2.6+(i%11)*.19)+'s;--hue:'+((i*71)%360)+';--sway:'+(i%2 ? 31 : -34)+'px"></i>').join('');
  const smoke = '<svg class="stage-smoke" viewBox="0 0 300 110" preserveAspectRatio="none"><defs><radialGradient id="smoke-cloud"><stop stop-color="#fffafd"/><stop offset=".7" stop-color="#e9ddf7" stop-opacity=".85"/><stop offset="1" stop-color="#d5c5ec" stop-opacity="0"/></radialGradient></defs>'+
    [[44,76,44,29],[90,57,62,43],[150,70,72,37],[216,49,60,44],[263,72,37,29]].map(([x,y,rx,ry]) =>
      ellipse(x,y,rx,ry,'url(#smoke-cloud)','stroke="none"')).join('')+'</svg>';
  const fire = stageFireArt();
  return '<div class="stage-confetti">'+confetti+'</div>'+smoke+fire;
}

function stageFireArt() {
  const gradients = '<defs><linearGradient id="fire-edge" x2="0" y2="1"><stop stop-color="#f42b35" stop-opacity=".24"/><stop offset=".34" stop-color="#ea3831"/><stop offset="1" stop-color="#ff861b"/></linearGradient>'+
    '<linearGradient id="fire-core" x2="0" y2="1"><stop stop-color="#ff5c1f"/><stop offset=".44" stop-color="#ffbe28"/><stop offset="1" stop-color="#fff5a2"/></linearGradient>'+
    '<radialGradient id="fire-halo"><stop stop-color="#ffbc27" stop-opacity=".77"/><stop offset=".52" stop-color="#ff6426" stop-opacity=".32"/><stop offset="1" stop-color="#fc412d" stop-opacity="0"/></radialGradient>'+
    '<filter id="fire-soft" x="-35%" y="-25%" width="170%" height="150%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
  const flame = '<g class="fire-plume">'+
    ellipse(0,-95,61,126,'url(#fire-halo)')+
    '<path d="M-42 0C-76-41-33-83-37-141c18 15 21 23 21 43C6-134-12-196 12-244 8-183 61-162 36-92 59-112 52-125 61-150 91-78 64-24 34 0Z" fill="url(#fire-edge)" filter="url(#fire-soft)"/>'+
    '<path d="M-37 0c-32-37 13-65 9-109 13 10 13 21 10 36 29-20 1-75 31-121-4 44 31 66 15 115 18-10 16-25 24-37 23 50-7 99-26 116Z" fill="url(#fire-core)"/>'+
    '<path d="M-17 0c-21-26 10-43 5-72 11 14 11 20 9 31 15-12 8-33 22-53 2 38 26 65-1 94Z" fill="#fff3a1" opacity=".92"/></g>';
  const plumes = [.76,.95,1,.85,.96,.72].map((scale,index) =>
    '<g transform="translate('+(71+index*94)+' 255)" style="--flame-height:'+scale+';--flame-delay:'+(index%3*.065)+'s;--flame-lean:'+(index%2 ? 10 : -11)+'deg">'+
      flame+ellipse(index%2 ? 20 : -21,-54,5,8,index%2 ? '#ff7a30' : '#ffe271','class="fire-ember"')+'</g>').join('');
  return '<svg class="stage-fire" viewBox="0 0 640 270" preserveAspectRatio="none">'+gradients+
    ellipse(316,253,305,16,'url(#fire-halo)')+plumes+'</svg>';
}

export function character(def: Def, outfit?: Def, pose?: string, accessories?: {hat?: Def; mask?: Def; glasses?: Def}) {
  const d = definition(def);
  const closed = pose === 'sleep';
  if(d.kind === 'cat') {
    const light = ['fluff','calico','moon'].includes(d.pattern ?? '') && def !== 'luna' ? '#fff7ed' : '#f5bcdd';
    const markings = d.pattern === 'stripes'
      ? path('M39 29l3 10m8-12v11m10-9-3 10M32 53l6 2m25 0 6-2')
      : ['patch','calico','spot'].includes(d.pattern ?? '')
        ? ellipse(33,41,13,12,d.pattern === 'calico' ? '#d88364' : '#f9e9ef','stroke="none"') + (d.pattern === 'calico' ? ellipse(66,39,9,10,'#795b89','stroke="none"') : '')
        : '';
    const eyes = closed ? path('M34 49q5 5 10 0m12 0q5 5 10 0') : ellipse(40,49,2.8,4,ink,'stroke="none"')+ellipse(61,49,2.8,4,ink,'stroke="none"');
    return wrap(ellipse(51,87,37,7,'#8e63a6','stroke="none" opacity=".22"')+
      path('M72 75q18 2 17-13-1-9-7-6-5 3-1 7 2 3-7 3Z',d.color)+
      ellipse(50,68,28,20,d.color)+ellipse(50,72,17,13,light,'stroke="none"')+
      path('M23 44l-2-24q0-4 5-2l14 11q10-4 21 0l14-11q5-2 5 2l-2 24q7 14-4 22-9 7-24 7-16 0-25-7-11-8-2-22Z',d.color)+
      path('M26 25l9 7-8 6Zm48 0-9 7 8 6Z','#efb0c9')+markings+eyes+
      ellipse(31,57,5,2.6,'#ed9fbc','stroke="none"')+ellipse(69,57,5,2.6,'#ed9fbc','stroke="none"')+
      path('M47 54h6l-3 4Z','#e7a3bc')+path('M43 60q4 4 7-2 3 6 7 2')+
      ellipse(36,81,9,5,d.color)+ellipse(64,81,9,5,d.color)+
      (['moon','star'].includes(d.pattern ?? '') ? badge(45,66,.13,'#ffe3a1') : ''));
  }
  const skin = ({ella:'#ffdcbd',aava:'#b77862',sumi:'#e6ab8c',nova:'#f4c8ad'} as Record<string,string>)[def] ?? '#ffdcbd';
  const clothes = outfit ? definition(outfit).color : '#f3a3b8';
  const eyes = closed ? path('M33 46q5 5 10 0m14 0q5 5 10 0') : ellipse(39,48,3,4.2,ink,'stroke="none"')+ellipse(61,48,3,4.2,ink,'stroke="none"');
  const raised = pose === 'swing' || pose === 'handstand';
  return wrap((raised ? '' : ellipse(50,93,33,6,'#8e63a6','stroke="none" opacity=".22"'))+
    (def === 'ella' ? ellipse(23,58,13,21,d.color)+ellipse(77,58,13,21,d.color)
      : def === 'nova' ? path('M69 25q20-18 25-1 2 10-7 23L72 42Z',d.color) : '')+
    (pose === 'read' ? ellipse(33,85,11,7,skin)+ellipse(67,85,11,7,skin) : rect(35,79,12,14,skin,6)+rect(53,79,12,14,skin,6))+
    (raised ? path('M37 70Q17 56 13 26q0-8 6-7 5 0 6 8 4 25 17 36Zm26 0q20-14 24-44 0-8-6-7-5 0-6 8-4 25-17 36Z',skin)
      : path('M33 72q-11-1-12 10 0 5 7 4l10-7m29-7q11-1 12 10 0 5-7 4l-10-7',skin))+
    path('M36 65h28l9 19q-22 8-46 0Z',clothes)+shirtDetail(outfit ? definition(outfit).art : 'shirt',43,69,.15)+
    ellipse(50,36,33,29,d.color)+ellipse(25,49,6,8,skin)+ellipse(75,49,6,8,skin)+
    path('M24 39q4-11 16-14 6 13 34 12l1 13q-2 17-25 18-21-1-25-17Z',skin)+
    path('M22 40q-2-19 20-27 20-5 32 10 7 7 4 15-24 3-36-14-4 11-20 16Z',d.color)+eyes+
    ellipse(31,55,5,2.5,'#e88ca9','stroke="none"')+ellipse(69,55,5,2.5,'#e88ca9','stroke="none"')+
    path('M45 56q5 6 10 0')+
    (def === 'ella' ? badge(61,24,.22,'#f7b6dc',heart) : badge(64,24,.17,'#ffeda1'))+
    (accessories?.mask ? faceMask(definition(accessories.mask).color) : '')+
    (accessories?.glasses ? darkGlasses(definition(accessories.glasses).color) : '')+
    (accessories?.hat ? '<g transform="translate(9 -1) scale(.82)">'+hatShape(definition(accessories.hat).art,definition(accessories.hat).color)+'</g>' : ''));
}

export function homeBookPage(page: number) {
  const cat = (['luna','mochi','pippuri'] as const)[page];
  return wrap(path('M4 23q24-9 46 3 22-12 46-3v53q-24-9-46 3-22-12-46-3Z','#fff8e6')+
    path('M50 26v53M58 39h25m-25 9h30m-30 9h22m-22 9h26')+
    '<g transform="translate(9 29) scale(.36)">'+character(cat)+'</g>'+badge(10,22,.12,'#ffc384'));
}

export function homeRings(color: string, rider: string) {
  return wrap('<g class="ring-pendulum'+(rider ? ' with-rider' : '')+'">'+path('M27 5v58M73 5v58')+
    ellipse(27,69,10,12,color)+ellipse(73,69,10,12,color)+
    ellipse(27,69,5,7,'#fff4e8')+ellipse(73,69,5,7,'#fff4e8')+
    (rider ? '<g transform="translate(14 65) scale(.72)">'+rider+'</g>' : '')+
    '</g>'+rect(15,1,70,7,'#bc91c0',3),'0 0 100 140','xMidYMin');
}

const archedWindow = '<g transform="translate(347 59)"><path d="M0 153V64a73 73 0 0 1 146 0v89Z" fill="#fff3ef" stroke="#ad80b2" stroke-width="5"/><path d="M12 142V65a61 61 0 0 1 122 0v77Z" fill="#c6e8f7"/><path d="M12 117q29-21 58 0 37-30 64-5v30H12Z" fill="#aedcc6"/><path d="M26 66q8-11 17-2 10-7 14 3H26m62 14q10-13 19-1 11-8 16 3H88" fill="#fff7ed"/><path d="M73 9v134M13 90h120" stroke="#fff4ee" stroke-width="5"/><rect x="-7" y="146" width="160" height="10" rx="5" fill="#f3c5da"/></g>';
const garland = '<path d="M0 30Q100 135 205 35m590 0Q895 135 1000 30" fill="none" stroke="#b090b6" stroke-width="4"/><g fill="#e69fc3"><path d="m27 55 27 17-21 14Z"/><path d="m106 83 30-5-8 26Z"/><path d="m826 61 29 13-14 20Z"/><path d="m920 73 25-11-3 25Z"/></g><g fill="#c2ace7"><path d="m66 76 27 6-15 22Z"/><path d="m153 73 29-15-2 27Z"/><path d="m868 79 31 1-16 22Z"/><path d="m954 58 27-16-2 25Z"/></g>';

function floorExit(direction: 'left' | 'right') {
  const y = 560 * floorWalk.y / 100;
  const transform = direction === 'left' ? 'translate(0 '+y+')' : 'translate(1000 '+y+') scale(-1 1)';
  return '<g data-floor-exit="'+direction+'" transform="'+transform+'" stroke-linecap="round" stroke-linejoin="round">'+
    '<path d="M163.4 0H58.4" stroke="#fff4e8" stroke-width="6" vector-effect="non-scaling-stroke"/>'+
    '<path d="M163.4 0H58.4" stroke="#704b97" stroke-width="2.5" vector-effect="non-scaling-stroke"/>'+
    '<path d="M36 0L66.1-15.4V15.4Z" fill="#704b97" stroke="#fff4e8" stroke-width="1.5" vector-effect="non-scaling-stroke"/></g>';
}

export function roomArt(id: Room) {
  const index = rooms.findIndex(room => room.id === id);
  const r = rooms[index];
  const exits = (index > 0 ? floorExit('left') : '') + (index < rooms.length - 1 ? floorExit('right') : '');
  const wallPattern = id === 'kitchen'
    ? '<path d="M0 0h60v60H0Z" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="2"/>'
    : '<circle cx="7" cy="12" r="2" fill="#fff" opacity=".55"/><circle cx="37" cy="43" r="2" fill="#fff" opacity=".47"/><path d="M28 15v10m-5-5h10" stroke="#fff" stroke-width="2" opacity=".52"/>';
  const decor = id === 'cafe' ? garland+archedWindow+
      '<g class="cafe-sign" transform="translate(631 9)"><rect width="171" height="58" rx="18" fill="#fff4f5" stroke="#bd8cb7" stroke-width="3"/><text x="85" y="36" text-anchor="middle" fill="#805588" font-family="system-ui" font-weight="800" font-size="21">KISSAKAHVILA</text></g>'
    : id === 'kitchen' ? '<g transform="translate(55 -13)">'+archedWindow+'</g><g fill="#f8fff8" stroke="#8ab7a9" stroke-width="4"><rect x="654" y="62" width="131" height="103" rx="12"/><path d="M672 138h95"/><rect x="802" y="18" width="181" height="103" rx="12"/><path d="M892 22v85" stroke="#b6dbcc"/><rect x="802" y="109" width="181" height="14" rx="5" fill="#b9dccb"/></g><circle cx="716" cy="111" r="12" fill="#f1bbcb"/>'
    : id === 'stage' ? '<path d="M0 0h205l-13 171-192 42ZM1000 0H795l13 171 192 42Z" fill="#9674c4"/><path d="M10 0v194m54-194v180m54-180v171m54-171v160M990 0v194M936 0v180M882 0v171M828 0v160" stroke="#a78ad0" stroke-width="16"/><rect x="274" y="21" width="452" height="77" rx="27" fill="#8162b4" stroke="#f4c7ee" stroke-width="5"/><text x="500" y="70" text-anchor="middle" fill="#fff1cd" font-family="system-ui" font-weight="900" font-size="35">KUUNVALON POP</text>'
    : '<g transform="translate(-124 0)">'+archedWindow+'</g><g fill="#fffbeb" stroke="#d7a2bb" stroke-width="4"><rect x="678" y="57" width="94" height="105" rx="44"/><rect x="810" y="65" width="87" height="83" rx="10"/></g><g transform="translate(824 77) scale(.6)" opacity=".8"><polygon points="'+star+'" fill="#ffdc97"/></g>';
  return '<svg class="room-art" aria-hidden="true" viewBox="0 0 1000 560" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="wall" width="60" height="60" patternUnits="userSpaceOnUse">'+wallPattern+'</pattern><linearGradient id="depth" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".48"/></linearGradient></defs><path fill="'+r.wall+'" d="M0 0h1000v310H0Z"/><path fill="url(#wall)" d="M0 0h1000v310H0Z"/><path fill="'+r.floor+'" d="M0 290h1000v270H0Z"/><path fill="url(#depth)" d="M0 290h1000v270H0Z"/><path d="M0 290h1000M0 370h1000M0 449h1000M0 526h1000M130 290 0 546M310 290 226 560M481 290v270m175-270 70 270m116-270 158 250" fill="none" stroke="'+r.trim+'" stroke-opacity=".28" stroke-width="3"/><path d="M0 277h1000v12H0Z" fill="#fff8f1" opacity=".75"/>'+decor+
    '<ellipse cx="505" cy="438" rx="310" ry="76" fill="'+(id==='kitchen'?'#d9f2d9':id==='stage'?'#bd9be3':id==='home'?'#ffe5d4':'#f6cde8')+'" stroke="#fff4ef" stroke-width="4"/><ellipse cx="505" cy="438" rx="288" ry="64" fill="none" stroke="#fff4ef" stroke-width="2" stroke-dasharray="4 8"/><g fill="#fff8db" opacity=".8"><circle cx="280" cy="442" r="4"/><circle cx="740" cy="437" r="5"/><circle cx="767" cy="424" r="3"/><circle cx="301" cy="426" r="3"/></g>'+exits+'</svg>';
}

export function birthdayCake() {
  const candles = Array.from({length: 9}, (_, i) => {
    const x = 28 + i * 18;
    return '<g class="candle">'+rect(x,54,8,28,i%2 ? '#f194c8' : '#b99aea',3)+path('M'+(x+4)+' 49q-8-7 0-18 8 11 0 18Z','#ffe296')+'</g>';
  }).join('');
  return wrap(ellipse(104,168,91,16,'#d1b3e8')+rect(22,122,164,45,'#f4afcf',12)+rect(25,76,158,50,'#ffe6c6',13)+path('M25 90q13 28 27 5 12 23 25 0 13 23 27 0 13 23 27 0 13 23 26 0 17 23 26-4V79H25Z','#f7a8d1')+candles+badge(87,122,.34,'#fff2b8',heart),'0 14 208 175');
}
