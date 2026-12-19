'use strict';
const $ = id => document.getElementById(id);
const modal = document.querySelector('dialog');
const key = 'ochsenhausen.v1.';
const lines = {
  einstieg: ['Schau, des Bild hab ich heut Morgen beim Aufräumen gefunden. Damals haben sie mich öfter ins Kloster gerufen, wenn’s was zum Reparieren gab.', 'meter'],
  meter: ['Eigentlich hab ich ja meinen Meterstab gesucht. Jetzt weiß ich wieder, wo der lag. Auf der Werkbank neben dem Fotografen!', 'foto'],
  hof: ['Da unten, unter dem Hof, da sind wir als junge Kerle rumgestiegen. Einmal sind wir auf der anderen Straßenseite wieder rausgekommen.', 'familie'],
  familie: ['Und jetzt fällt mir ein, was ich dir schon lang erzählen wollt. Die Geschichte, die bei uns in der Familie immer erzählt worden ist.', 'schatz'],
  schatz: ['Da hat einer den Klosterschatz versteckt. Und zum Zumauern haben sie einen aus dem Ort geholt.', 'binde'],
  binde: ['Dem haben sie die Augen verbunden und ihn da runtergeführt.', 'frage'],
  wohin: ['Ja, wenn ich des wüsst! Ein Maurer war’s. Erst als er vor dem Durchgang stand, durfte er die Binde abnehmen.', 'wasser'],
  wer: ['Ein Maurer von hier. Erst unten haben sie ihm die Binde abgenommen. Wo genau er da war, hat er selber nie gewusst.', 'wasser'],
  wasser: ['Aber eins hat er nachher immer wieder erzählt. Wie er da Stein auf Stein gesetzt hat, hat er Wasser rauschen hören. Die ganze Zeit.', 'bach'],
  bach: ['Ich sag dir, des war der Krummbach. Schau, hier hab ich damals die Keller eingezeichnet.', 'skizze'],
  fugen: ['Und falls du mal vor so einer Mauer stehst, schau auf die Fugen. Wo einer später zugemauert hat, laufen die oft anders.', 'gabe'],
  gabe: ['Nimm’s ruhig mit. Vielleicht hast du mehr Glück als ich.', 'heft']
};
const steps = new Set([...Object.keys(scenes),...Object.keys(lines),'foto','frage','skizze','heft','aufbruch','platz']);
let temporary = false;
function read(k){
  try { return localStorage.getItem(key+k); }
  catch { temporary = true; }
}
function write(k,v){
  try { localStorage.setItem(key+k,v); }
  catch { temporary = true; }
}
let saved = read('stand');
const seen = new Set((read('besucht') || '').split(',').filter(id=>steps.has(id)));
$('buch').onclick=notes;
$('hilfe').onclick=()=>{
  const [hint,solution]=tips[step];
  show('Hinweis');
  add(content,'p',hint);
  button(content,'Lösung anzeigen',()=>detail('Lösung',solution));
};
let sound = read('ton') !== 'aus';
let large = read('gross') === 'ja';
let step = 'start', clock, revealTimer, audio;
function tone(frequency, duration, volume){
  if (!sound || !window.AudioContext || document.hidden) return;
  try {
    audio ??= new AudioContext();
    if(audio.state === 'suspended') audio.resume().catch(()=>{});
    const wave = audio.createOscillator(), level = audio.createGain();
    wave.frequency.value = frequency;
    level.gain.setValueAtTime(volume,audio.currentTime);
    level.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+duration);
    wave.connect(level).connect(audio.destination);
    wave.start();
    wave.stop(audio.currentTime+duration);
  } catch { /* Das Spiel bleibt stumm bedienbar. */ }
}
function ring(){
  for(const f of [392,784,1160]) tone(f,2.4,.045);
}
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden && sound) audio?.resume().catch(()=>{});
  if(document.hidden) audio?.suspend().catch(()=>{});
});
function add(parent,tag,label){
  const node=document.createElement(tag);
  node.textContent=label;
  parent.append(node);
  return node;
}
function button(parent,label,action,primary=false){
  const b=add(parent,'button',label);
  if(primary) b.className='primary';
  b.onclick=e=>{
    if(e.detail>1) return;
    tone(510,.07,.018);
    action();
  };
  return b;
}
const panel=$('text'), content=$('inhalt');
function choice(label,next,primary=false){
  return button(panel,label,()=>go(next),primary);
}
function show(title){
  $('name').textContent=title;
  content.replaceChildren();
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('zu').focus();
}
$('zu').onclick=()=>modal.close();
function photo(){
  show('Das alte Foto');
  const img=add(content,'img','');
  img.src='hof.webp';
  img.alt='Die Klosterkirche mit dem Uhrturm rechts';
  img.className='foto';
  add(content,'p',step==='platz'?'Die Uhr am Turm, der geschwungene Giebel … genau hier hat er damals gestanden.':'Auf der Rückseite steht mit Bleistift „Nach einem Auftrag im Kloster“.');
  if(step==='foto') button(content,'Weiter',()=>go('hof'),true);
}
const plan=`<svg class="plan" viewBox="0 0 300 146" role="img" aria-label="Skizze mit drei Kellerbögen. Von links nach rechts Fass, Rad und Ähre.">
    <path d="M4 109h292M14 109V54a34 35 0 0 1 68 0v55m34 0V52a34 36 0 0 1 68 0v57m34 0V55a34 36 0 0 1 68 0v54"/>
    <path d="M33 44q-7 25 0 48h29q7-24 0-48zM30 54h35M30 81h35M42 44v48m11 0V44"/>
    <circle cx="150" cy="68" r="24"/><path d="M150 44v48m-24-24h48m-41-17 34 34m0-34-34 34M250 94l3-56m-1 27q-17-4-15-17zM251 79q-18-6-15-17zM252 70q17-6 15-17zM251 84q17-6 15-17z"/>
    <g stroke="none" fill="#62472f" font-style="italic" text-anchor="middle"><text x="48" y="133">Fass</text><text x="150" y="133">Rad</text><text x="252" y="133">Ähre</text></g></svg>`;
function notes(){
  show('Die Kellerskizze');
  content.innerHTML=plan+seal;
  add(content,'p','„Des hab ich mir damals von einer Tür abgemalt. Ein Kirchle und davor so ein kleiner Ochs.“');
  if(scenes[step]||['skizze','fugen','gabe','heft','aufbruch','platz'].includes(step)) add(content,'p','Der Maurer hörte ununterbrochen fließendes Wasser. War es der Krummbach?');
  if(step==='skizze') button(content,'Weiter',()=>go('fugen'),true);
  else if(scenes[step]||step==='aufbruch'){
    if(seen.has('spur')) add(content,'p','Die drei Reliquien sind erhalten. Die Geschichte vom Maurer bleibt offen.');
    if(seen.has('gang')) add(content,'p','Mein Weg · Keller am Rad → Gewölbegang'+(seen.has('gabel')?' → Weggabelung':'')+(seen.has('keller')?' · links zum leeren Saal':'')+(seen.has('wand')?' · rechts zum Gewölbe':''));

    add(content,'p','Wo ein Durchgang zugemauert wurde, können die Fugen versetzt sein.');
    button(content,'Altes Foto',photo);
  }
}
function settings(){
  show('Menü');
  button(content,'Zurück',()=>modal.close(),true);
  button(content,'Ton · '+(sound?'An':'Aus'),()=>{
    sound=!sound;
    sceneSound();
    if(sound) ring(); else audio?.suspend().catch(()=>{});
    write('ton',sound?'an':'aus');
    settings();
  });
  button(content,'Schrift · '+(large?'Groß':'Normal'),()=>{
    large=!large;
    write('gross',large?'ja':'nein');
    size();
    settings();
  });
  button(content,'Geschichte & Quellen',historyPanel);
  if(saved) button(content,'Neu beginnen',()=>{
    show('Neu beginnen?');
    add(content,'p','Der bisherige Spielstand wird ersetzt.');
    button(content,'Abbrechen',settings);
    button(content,'Ja, neu beginnen',()=>go('einstieg'),true);
  });
}
function size(){
  document.documentElement.style.setProperty('--schrift',large?1.26:1);
}
$('menu').onclick=settings;
function reveal(on){
  clearTimeout(revealTimer);
  $('ziele').classList.toggle('an',on);
  $('auge').setAttribute('aria-pressed',String(on));
  if(on) revealTimer=setTimeout(()=>reveal(false),4500);
}
$('auge').onclick=()=>reveal(!$('ziele').classList.contains('an'));
function target(name,x,y,width,height,action){
  const b=button($('ziele'),'',action);
  add(b,'span',name);
  Object.assign(b.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'});
  $('auge').hidden=false;
}
function go(next){
  modal.close();
  step=next;
  if(step!=='start'){
    if(step==='einstieg') seen.clear();
    seen.add(step);
    write('besucht',[...seen].join(','));
    saved=step;
    write('stand',step);
  }
  if(step==='einstieg'||step==='platz') ring();
  render();
  window.scrollTo(0,0);
  panel.tabIndex=-1;
  panel.focus({preventScroll:true});
  if(temporary && !warned){
    warned=true;
    show('Nur für diese Sitzung');
    add(content,'p','Der Browser erlaubt kein Speichern. Du kannst bis zum Schließen der Seite weiterspielen.');
  }
}
let warned=false;
function render(){
  const start=step==='start', outside=start||step==='platz';
  clearInterval(clock);
  if(!outside && !scenes[step]) clock=setInterval(()=>tone(900,.045,.009),1000);
  $('effekt').className='';
  $('buch').hidden=$('hilfe').hidden=true;
  sceneSound();
  $('titel').hidden=!start;
  if(!scenes[step]||step==='platz') $('szene').src=outside?'hof.webp':'stube.webp';
  $('szene').alt=outside?'Herbst im Klosterhof':'Ein alter Verwandter zeigt dir am Tisch sein Notizbuch. Rechts liegt ein Foto.';
  $('effekt').innerHTML=outside?'<i class="blatt"></i><i class="blatt"></i>':scenes[step]?'':'<i class="dampf"></i>';
  panel.replaceChildren();
  panel.className=start?'start':'';
  reveal(false);
  $('ziele').replaceChildren();
  $('auge').hidden=true;
  if(start){
    if(saved==="ende") choice("Neu spielen  ›","einstieg",true);
    else if(steps.has(saved)) choice('Fortsetzen  ›',saved,true);
    else choice('Spiel starten  ›','einstieg',true);
    if(saved&&!steps.has(saved)) add(panel,'p','Der alte Spielstand ist nicht lesbar.');
    return;
  }
  if(scenes[step]) return adventure();
  if(step==='foto'||step==='skizze'){
    target('Foto',85,70,26,15,photo);
    target('Heft',45,68,46,16,notes);
  }
  if(lines[step]){
    const [line,next]=lines[step];
    add(panel,'p','„'+line+'“');
    choice('Weiter  ›',next,true);
  } else switch(step){
    case 'foto': add(panel,'p','Tippe auf das alte Foto im Bild. Das Auge oben rechts zeigt dir, was du antippen kannst.'); break;
    case 'frage':
      choice('Wohin denn?','wohin');
      choice('Wer war der Mann?','wer');
      break;
    case 'skizze': add(panel,'p','Schau dir seine Skizze auf dem Tisch genauer an.'); break;
    case 'heft': choice('Heft und Foto mitnehmen','aufbruch',true); break;
    case 'aufbruch':
      add(panel,'p','Heft und Foto sind eingepackt. Bei Rätseln gibt das Fragezeichen auf Wunsch einen Tipp.');
      choice('Zum Kloster  ›','platz',true);
  }
}
document.querySelector('.ornament').innerHTML=seal;
size();
render();

// Keep the illustrated targets above the card, including on short screens.
function fit(){
  const main=document.querySelector('main');
  if(step==='start') main.style.removeProperty('--width');
  else {
    const available=(main.clientWidth);
    const height=window.innerHeight-panel.offsetHeight-8-document.querySelector('#bild').offsetTop;
    main.style.setProperty('--width',Math.min(available,Math.max(step==='karte'?232:260,height/(16/9-.36)))+'px');
  }
}
new ResizeObserver(fit).observe(panel);
window.addEventListener('resize',fit);
fit();
