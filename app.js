// SPDX-License-Identifier: MIT
'use strict';
const byId = id => document.getElementById(id);
const copy = {
  pl: {
    brand:'Karty pracy', setup:'Przygotuj wydruk', type:'Rodzaj ćwiczeń', all:'Cały zestaw',
    math:'Dodawanie i odejmowanie', logic:'Porównania i ciągi', pen:'Pisanie po śladzie',
    range:'Zakres liczb od 0 do', seed:'Numer zestawu', next:'Nowy zestaw',
    answers:'Dodaj klucz odpowiedzi', words:'Wyrazy do pisania', hint:'Wpisz do 8 wyrazów. Oddziel je spacją lub przecinkiem. Krótsza lista się powtórzy.',
    mono:'Wydruk czarno-biały', print:'Drukuj lub zapisz PDF', tip:'Wybierz A4, skalę 100% i wyłącz nagłówki oraz stopki przeglądarki.',
    credits:'Autorzy i licencje', preview:'Podgląd wydruku', count:'Liczba stron',
    name:'Imię', date:'Data', set:'Zestaw', key:'Klucz odpowiedzi', parent:'DLA DOROSŁYCH',
    sums:'Oblicz i wpisz wyniki.', gaps:'Wpisz brakujące liczby.',
    compare:'Wstaw odpowiedni znak <, > lub =.', series:'Uzupełnij ciągi liczb.',
    trace:'Napisz po śladzie, a potem samodzielnie.', subject:'MATEMATYKA', letters:'PISANIE',
    examples:'góry  łąka  świerk  żaba  jeleń  łódź  ćma  gęś', check:'Sprawdź swoje odpowiedzi.',
    done:'Gotowe!', numberError:'Wpisz numer zestawu od 1 do 9999.',
    wordError:'Wpisz od 1 do 8 wyrazów, do 12 liter każdy.', fontError:'Brak kroju Playwrite PL. Otwórz plik po rozpakowaniu całego folderu.'
  },
  en: {
    brand:'Worksheets', setup:'Set up your printout', type:'Practice', all:'Full set',
    math:'Addition and subtraction', logic:'Comparisons and sequences', pen:'Handwriting',
    range:'Number range from 0 to', seed:'Set number', next:'New set',
    answers:'Include answer key', words:'Practice words', hint:'Enter up to 8 words separated by spaces or commas. Short lists repeat.',
    mono:'Black and white', print:'Print or save PDF', tip:'Select A4 at 100% scale and turn off browser headers and footers.',
    credits:'Credits and licences', preview:'Print preview', count:'Pages',
    name:'Name', date:'Date', set:'Set', key:'Answer key', parent:'FOR ADULTS',
    sums:'Work out the answers.', gaps:'Fill in the missing numbers.',
    compare:'Write the correct sign <, > or =.', series:'Complete the number sequences.',
    trace:'Trace each word, then write it on your own.', subject:'MATHS', letters:'WRITING',
    examples:'hill  meadow  pine  frog  deer  boat  moth  goose', check:'Check your answers.',
    done:'Done!', numberError:'Enter a set number from 1 to 9999.',
    wordError:'Enter 1 to 8 words, up to 12 letters each.', fontError:'Playwrite PL is missing. Extract the full folder before opening the file.'
  }
};
let t = copy.pl;
const ink = '#163d37', pine = '#226456';
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function text(x,y,value,size=26,bold=false,anchor='start',fill=ink) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${bold?700:400}" fill="${fill}">${escapeText(value)}</text>`;
}
const rule = (x,y,w) => `<path d="M${x} ${y}h${w}" stroke="#8da49d" stroke-width="1.5"/>`;
const mountain = `<g transform="translate(550 44)" stroke-linejoin="round">
 <circle cx="153" cy="32" r="26" fill="#ffc657"/>
 <path d="M10 92 77 13 114 54 135 37 203 94Z" fill="#daeae5" stroke="#286358" stroke-width="3"/>
 <path d="M50 45 77 13 103 42 86 37 79 48 68 36Z" fill="white" stroke="#286358" stroke-width="2.5"/>
 <path d="M0 94Q58 67 114 87Q170 64 238 95" fill="#a2c9b3" stroke="#286358" stroke-width="3"/>
 <path d="M94 94Q113 88 136 84M26 27q6 -7 12 0q6 -7 12 0M11 39q4 -5 8 0q4 -5 8 0" fill="none" stroke="#286358" stroke-width="2.6"/>
 <path d="M192 93V65M217 95V76" stroke="#164837" stroke-width="4"/>
 <path d="M192 25l-14 28h7l-14 25h42l-14 -25h7ZM217 45l-10 21h5l-10 18h30l-10 -18h5Z" fill="#216457"/>
 </g>`;

function heading(y,n,label) {
  return `<circle cx="74" cy="${y-8}" r="22" fill="#ffe1a0"/>` +
    text(74,y,n,23,true,'middle') + text(114,y,label,25,true);
}
function slot(x,y,value,key) {
  return `<rect x="${x-32}" y="${y-34}" width="64" height="49" fill="none" stroke="#78968f" stroke-width="2" rx="8"/>` +
    (key ? text(x,y+1,value,28,true,'middle',pine) : '');
}
function grid(items,cols,y,dy,cell) {
  const width = 732 / cols;
  return items.map((item,i) => cell(item,54+width*(i%cols+0.5),y+Math.floor(i/cols)*dy)).join('');
}
function arithmetic(data,key) {
  const equation = gap => ({a,op,b,res},x,y) => {
    const num = (at,value) => text(x+at,y,value,30,false,'middle');
    return num(-112,a) + num(-62,op) +
      (gap ? slot(x-5,y,b,key) : num(-5,b)) + num(51,'=') +
      (gap ? num(111,res) : slot(x+111,y,res,key));
  };
  return heading(262,1,t.sums) + grid(data.sums,2,330,70,equation(false)) +
    rule(54,730,732) + heading(786,2,t.gaps) + grid(data.gaps,2,862,78,equation(true));
}
function logic(data,key) {
  return heading(262,1,t.compare) +
    grid(data.comparisons,3,342,83,({a,b,sign},x,y) =>
      text(x-54,y,a,30,false,'end')+slot(x,y,sign,key)+text(x+54,y,b,30)) +
    rule(54,562,732) + heading(620,2,t.series) + '<path d="M420 657v390" stroke="#b2c5bd" stroke-width="1.5" stroke-dasharray="4 7"/>' +
    grid(data.series,2,708,104,({terms,blank},x,y) => terms.map((num,i) => {
      const px = x-120+i*80;
      return (i===blank ? slot(px,y,num,key) : text(px,y,num,28,false,'middle')) +
        (i<3 ? text(px+40,y+3,',',23,false,'middle','#52665d') : '');
    }).join(''));
}

// Adapted from InkTrace's four-guide layout, with intervals matched to
// Playwrite PL's 500-unit x-height and 1000-unit ascender.
const measure = document.createElement('canvas').getContext('2d');
function handwriting(words) {
  let content = heading(262,1,t.trace);
  measure.font = '44px Playwrite';
  for (let i=0; i<8; i++) {
    const word = words[i % words.length];
    const y = 357 + i*97;
    const width = measure.measureText(word).width;
    const size = Math.min(44,Math.floor(44*300/width));
    const guide = size/2;
    for (const level of [-2,-1,0,1]) {
      content += `<path d="M54 ${y+level*guide}h732" stroke="${level===0?'#608079':'#9eb1ac'}" stroke-width="${level===0?1.8:1}" ${level===-1?'stroke-dasharray="6 5"':''}/>`;
    }
    const model = (x,v,c) => `<text x="${x}" y="${y}" font-family="Playwrite" font-size="${size}" fill="${c}" xml:space="preserve">${escapeText(v)}</text>`;
    content += model(62,word,ink);
    const start = 62 + width*size/44 + 36;
    const trace = Practice.generateNamePracticeText(word,2);
    content += model(start, measure.measureText(trace).width*size/44 + start < 592 ? trace : word,'#a8b2af');
  }
  return content;
}
function sheet(kind,key,index,total,data,words,seed,max) {
  const pen = kind==='pen';
  const subject = pen ? t.letters : t.subject+'   /   0–'+max+'   /   '+t.set+' '+seed;
  const title = t[kind];
  const header = text(54,75,subject,18,true,'start',pine) + text(54,128,title,34,true) + mountain;
  const name = key ? text(54,193,t.key+'   /   '+t.parent,21,true,'start',pine) :
    text(54,193,t.name,20) + rule(126,196,347) + text(514,193,t.date,20) + rule(570,196,216);
  const content = pen ? handwriting(words) : kind==='math' ? arithmetic(data,key) : logic(data,key);
  const footer = rule(54,1080,732) + text(54,1121,key?t.key:t.brand,18,true) +
    text(786,1121,index+' / '+total,18,true,'end') +
    (key?'': `<rect x="358" y="1102" width="21" height="21" rx="4" stroke="${pine}" stroke-width="2" fill="none"/>` + text(392,1120,t.done,18,true));
  return `<svg class="sheet" viewBox="0 0 840 1188" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${key?t.key+' ':''}${title}">${header+name+content+footer}</svg>`;
}

let fontState = 'loading';
function render() {
  const type = byId('type').value;
  const kinds = type==='all' ? ['math','logic','pen'] : [type];
  const numbers = type!=='pen', writing = kinds.includes('pen');
  byId('numeric').hidden = !numbers;
  byId('writing').hidden = !writing;
  const words = Practice.parseWordListInput(byId('words').value);
  let error = '';
  if (numbers && !byId('seed').validity.valid) error = t.numberError;
  else if (writing && (!words.length || words.length>8 || words.some(w=>!/^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]{1,12}$/u.test(w)))) error = t.wordError;
  else if (writing && fontState==='missing') error = t.fontError;
  byId('warning').textContent = error;
  byId('warning').hidden = !error;
  byId('print').disabled = !!error || (writing && fontState!=='ready');
  byId('pages').classList.toggle('mono',byId('mono').checked);
  if (error) {
    byId('pages').replaceChildren();
    byId('count').textContent = '';
    return;
  }
  const seed = +byId('seed').value, max = +byId('range').value;
  const data = numbers ? Practice.build(max,seed) : null;
  const plan = kinds.map(k=>[k,false]);
  if (byId('answers').checked) kinds.filter(k=>k!=='pen').forEach(k=>plan.push([k,true]));
  byId('count').textContent = 'A4   ·   '+t.count+' · '+plan.length;
  byId('pages').innerHTML = plan.map(([k,key],i)=>sheet(k,key,i+1,plan.length,data,words,seed,max)).join('');
}
function localise() {
  const useDefault = !byId('words').value || byId('words').value===t.examples;
  t = copy[byId('lang').value];
  document.documentElement.lang = byId('lang').value;
  document.title = t.brand;
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=t[el.dataset.i];});
  if (useDefault) byId('words').value = t.examples;
  render();
}
byId('lang').addEventListener('change',localise);
document.querySelector('aside').addEventListener('input',render);
byId('next').addEventListener('click',()=>{
  byId('seed').value = byId('seed').validity.valid ? +byId('seed').value%9999+1 : 1;
  render();
});
byId('print').addEventListener('click',()=>window.print());
localise();
document.fonts.load('44px Playwrite').then(fonts=>{
  fontState = fonts.length ? 'ready' : 'missing';
},()=>{fontState='missing';}).then(render);
