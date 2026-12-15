// Pro Szene: Schauplatz, Text und Aktionen. Bildziele in Prozent der Illustration.
function medallion(label, drawing){
  return `<svg class="siegel" viewBox="0 0 100 100" role="img" aria-label="${label}">
    <circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="41" stroke-dasharray="1 5"/>
    ${drawing}</svg>`;
}
const seal=medallion('Kirche mit zwei Türmen und einem Ochsen',`
  <path d="M22 60V35l8-16 8 16v8l12-10 12 10v-8l8-16 8 16v24M22 35h16m24 0h16M30 43v6m40-6v6M46 54v-5q4-8 8 0v5"/>
  <path fill="currentColor" d="M32 79V65q0-6 7-6h20l5 4-6 8H39l-2 8m6-10 3 10m8-10 1 10m2-10 5 9M36 60q-7-4-10 8M62 61q7-5 14 0l-4 10h-7z"/>
  <path d="M65 61q-9-3-7-9m16 9q9-2 8-9"/>`);
const horses=medallion('Drei Pferdeköpfe',[[20,24],[49,24],[35,52]].map(([x,y])=>
  `<path transform="translate(${x} ${y})" fill="currentColor" d="M4 23Q14 15 11 11L2 15 0 11 10 3V0l5 3 4-3-1 5q8 6 8 18Z"/>`).join(''));
const cross=medallion('Kreuz','<path fill="currentColor" d="M43 18h14v19h19v13H57v31H43V50H24V37h19z"/>');

const ort = {
  hof:['Klosterhof','Herbstlaub vor der gelb-weißen Klosterkirche'],
  hofgang:['Der Seitenhof','Vor der gelben Kirchenfassade führen zwei Treppen hinauf. Links hängt ein kleines Schild.'],
  museum:['Klostermuseum','Ochsenbild links, drei Medaillons in der Mitte, Kartentisch rechts'],
  tuer:['Kellerzugang','Eine Tür mit einem geschnitzten Rad führt zu einer Treppe'],
  gang:['Gewölbegang','Ein heller Gang mit Kreuzrippen, links eine Seitentür, rechts Fenster und geradeaus eine Holztür.'],
  zeichen:['Die drei Türen','Links drei Pferde, in der Mitte Kirche und Ochse, rechts ein Kreuz.'],
  gabel:['Weggabelung','Links eine Holztür, rechts biegt ein schmaler Gang ab.'],
  keller:['Der leere Saal','Von der Decke tropft Wasser in eine Pfütze.'],
  wand:['Das letzte Gewölbe','Links feuchter Putz, mittig ein vermauertes Fenster, rechts ein schwacher Bogen mit versetzten Fugen.'],
  truhe:['Schatzkammer','Auf einem Steinsockel glänzt Gold zwischen morschen Brettern.'],
  fund:['Der Fund','Links ein Kelch, rechts ein Kreuz, darunter ein Kästchen und Münzen.'],
  ende:['Im Klostermuseum','Der alte Mann zeigt lächelnd auf die restaurierten Stücke in der Vitrine.']
};
const tips = {
  zeichen:['Vergleiche die Türen mit der Zeichnung im Notizbuch.','Wähle die mittlere Tür mit Kirche und Ochse.'],
  karte:['Folge der gewellten Linie auf dem Plan.','Tippe auf das Rad. Hier verläuft der Krummbach direkt am Keller.'],
  gabel:['Was hat der Maurer die ganze Zeit gehört?','Wähle rechts und gehe hinein. Dort rauscht das Wasser ohne Pause.'],
  wand:['Worauf achtet ein Maurer? Vergleiche die Fugen am Rand der ausgebesserten Stellen.','Klopfe am rechten Bogen. Dort sind die Fugen versetzt.']
};
const scenes = {
  platz:['hof','Die Kirche sieht noch aus wie auf dem Foto. Das Klostermuseum liegt im Seitenhof.',[
    ['Foto vergleichen',()=>photo(),[45,49,50,37,'Kirche']],['In den Seitenhof','schild']]],
  schild:['hofgang','Heute im Klostermuseum · Was in Kriegszeiten verborgen wurde. Wo ist der Eingang?',[
    ['Museum','museum',[21,63,33,19]],
    ['Tür',()=>detail('Die rechte Tür','Hier geht es nicht ins Museum. Wo hängt das kleine Schild?'),[87,63,25,19]],['Zurück','platz']]],
  museum:['museum','Zwischen den Vitrinen liegt ein alter Plan. Was wurde damals in Sicherheit gebracht?',[
    ['Ochsenbild',()=>detail('Die Gründungssage','Der Sage nach vergruben Nonnen eine Truhe auf dem Feld. Ein Bauer und sein Ochse fanden sie beim Pflügen. Dieser Schatz war also schon wieder da.'),[18,43,33,30]],
    ['Tafel','tafel',[51,44,24,32]],['Kartentisch','direkt',[81,56,35,27,'Plan']]]],
  tafel:['museum','1624 kamen die Reliquien von Innozenz, Maximus und Emerentiana nach Ochsenhausen. Im Dreißigjährigen Krieg wurden sie in unterirdischen Gewölben versteckt.',[['Weiter','erhalten']]],
  erhalten:['museum','Alle drei sind erhalten. Wo genau sie damals lagen, ist unbekannt.',[['Weiter','spur']]],
  spur:['museum','Auf dem Bibliotheksstempel in der Vitrine sehe ich Kirche und Ochs. Genau wie in seiner Skizze! Jetzt zum Plan.',[['Kartentisch','karte',[81,56,35,27,'Plan']],['Zur Ausstellung','museum']]],
  karte:['museum','An welchem Keller hätte der Maurer fließendes Wasser hören können?',[
    ['Fass',abseits],['Rad','team'],['Ähre',abseits]]],
  team:['museum','Hier würde ich anfangen. Ich zeige die Skizze dem Museumsteam. Gemeinsam dürfen wir hinunter.',[['Zum Keller','tuer']]],
  tuer:['tuer','Die schwere Tür steht offen. Von drinnen klingt leise Musik.',[
    ['Rad',()=>detail('Das Rad','Das Zeichen aus seinem Heft!'),[28,40,33,26]],['Treppe','stufen',[58,68,73,21]]]],
  stufen:['tuer','Hinter der Treppe geht es um die Ecke. Für die dunklen Gänge habe ich eine Lampe dabei.',[['Taschenlampe einschalten','gang']]],
  gang:['gang','Die Musik verstummt. Unter den hohen Bögen hallt jeder Schritt. Wo geht es weiter?',[
    ['Seitentür',()=>detail('Die verschlossene Tür','„Dahinter soll eine Grablege sein“, erzählt meine Begleitung. Wir lassen die Tür geschlossen.'),[24,49,22,25]],
    ['Fenster',()=>detail('Im Licht','„Manche erzählen von einem Fluchtgang bis weit aus dem Kloster hinaus. Ob das stimmt? Ich bin da skeptisch.“'),[78,40,28,34]],
    ['Gang','zeichen',[49,49,26,32]]]],
  zeichen:['zeichen','Drei Türen. Welches Zeichen hat er damals abgezeichnet?',[
    ['Pferde',()=>detail('Drei Pferde','Von drei Pferden auf einem Wappen hat das Museumsteam schon erzählt. Aber sah seine Zeichnung so aus?'),[16,53,29,33]],
    ['Kirche','gabel',[50,53,29,33]],
    ['Kreuz',()=>{organ();detail('Zur Kirche','Durch die Tür dringen leise Orgeltöne. Hier geht es offenbar zur Kirche.');},[84,53,29,33]]]],
  gabel:['gabel','Hinter der Tür wird es eng. Über mir rumpelt ein Auto. Wo rauscht das Wasser?',[
    ['Links','links',[17,48,31,47]],['Rechts','rechts',[72,49,50,37]]]],
  links:['gabel','Plitsch. Dann ist es still. Erst nach einer Weile fällt der nächste Tropfen.',[['Zurück','gabel'],['Hineingehen','keller']]],
  rechts:['gabel','Ein leises Rauschen. Es fließt und fließt, ohne Pause.',[['Zurück','gabel'],['Hineingehen','wand']]],
  keller:['keller','Ein leerer Saal. „Das soll einmal ein Speisesaal gewesen sein. Probier mal, wie es hier hallt!“',[
    ['Tropfen',()=>{drop();detail('Die Pfütze','Wasser tropft von der Decke. Hier fließt kein Bach.');},[46,60,44,37]],
    ['Klatschen',clap],['Zurück zur Gabelung','gabel']]],
  wand:['wand','Das Wasser rauscht direkt hinter der Wand. Wo hat der Maurer zugemauert?',[
    ['Links',()=>knock(12,'Ein dumpfer Schlag. Hier ist nur der Putz feucht.'),[12,58,23,35]],
    ['Mitte',()=>knock(40,'Das alte Fenster klingt massiv. Die Steine sitzen fest.'),[40,41,31,31]],
    ['Rechts','hohl',[84,56,31,36]]]],
  hohl:['wand','Das klingt hohl! Unter dem Bogen enden die alten Fugen. Die nächsten beginnen eine Handbreit höher.',[['Dem Team zeigen','wochen']]],
  wochen:['wand','Einige Wochen später. Fachleute haben den Durchgang untersucht und vorsichtig geöffnet. Heute darf ich wieder mit hinunter.',[['Durch den Bogen','truhe']]],
  truhe:['truhe','Am Boden steht Wasser. Auf einem Steinsockel liegen morsche Bretter und rostige Beschläge. Da glitzert etwas …',[['Truhenreste','fund',[50,56,86,30]]]],
  fund:['fund','Er hatte recht! Was liegt da zwischen den Holzresten? Ich leuchte näher heran.',[
    ['Kelch',()=>detail('Der Silberkelch','Unter der dunklen Schicht erkenne ich fein gearbeitete Figuren.',[29,39,58]),[27,38,47,33]],
    ['Kreuz',()=>detail('Das Kreuz','Zwischen den roten Steinen glänzt die Vergoldung.',[73,37,54]),[75,35,47,28]],
    ['Kästchen',()=>detail('Ein Reliquiar?','Auf der kleinen Metallkapsel erkenne ich einen Ochsen. Was sie einmal enthielt, ist ungewiss.',[52,57,38]),[52,58,29,16]],
    ['Münzen',()=>detail('Die Münzen','Zwischen den Splittern liegen goldene und silberne Münzen. Auf einer breitet ein Adler seine Flügel aus.',[50,69,87]),[50,72,80,11]],
    ['Fund übergeben','bergung']]],
  bergung:['fund','Das Team dokumentiert und birgt den Fund. Fachleute reinigen die Metallstücke und sichern die Holzreste für das Klostermuseum.',[['Weiter','monate']]],
  monate:['ende','Einige Monate später stehen wir vor der neuen Vitrine im Klostermuseum. Jetzt kann ich sogar den kleinen Ochsen genau erkennen.',[['Weiter','staunen']]],
  staunen:['ende','„Ja, schau dir des an. Da bin ich als junger Kerl womöglich direkt dran vorbeigelaufen.“',[['Und dein Meterstab?','meterstab']]],
  meterstab:['ende','„Den such ich immer noch.“',[['Weiter','laecheln']]],
  laecheln:['ende','Er schmunzelt. Einen Augenblick ist wieder das Wasser zu hören.',[['Weiter','krummbach']]],
  krummbach:['ende','„Aber ich hab dir doch gleich gesagt, dass des der Krummbach war.“',[['Weiter','ende']]],
  ende:['ende','Der Schatzfund ist erfunden. Die Geschichte vom Maurer wird in der Familie erzählt.',[['Was ist wirklich passiert?',historyPanel],['Zum Titel','start']]]
};
function detail(title,text,zoom){
  show(title);
  if(zoom){
    const frame=add(content,'div','');
    frame.className='ausschnitt';
    const img=add(frame,'img','');
    img.src='fund.webp';
    img.className='detail';
    img.alt=title;
    const [x,y,width]=zoom;
    Object.assign(img.style,{width:10000/width+'%',left:50-100*x/width+'%',top:50-100*y*940/(546*width)+'%'});

  }
  add(content,'p',text);
  button(content,'Zurück',()=>modal.close());
}
function abseits(){
  detail('Zu weit weg','Von hier ist es ein gutes Stück bis zum Wasser.');
}
function knock(pos,msg){
  $('effekt').style.setProperty('--licht',pos+'%');
  tone(93,.17,.22);
  $('bericht').textContent=msg;
}
function organ(){
  for(const f of [262,330,392]) tone(f,1.8,.026);
}
function clap(){
  $('bericht').textContent='Klatsch! Der Schall kommt von den kahlen Wänden zurück und klingt langsam aus.';
  if(!sound||!audio) return;
  const noise=audio.createBuffer(1,Math.floor(audio.sampleRate*.9),audio.sampleRate);
  const data=noise.getChannelData(0);
  for(let i=0;i<data.length;i++){
    const t=i/audio.sampleRate;
    data[i]=(Math.random()-.5)*Math.exp(-5*t)*(.06+.55*Math.exp(-42*(t%.15)));
  }
  const source=audio.createBufferSource();
  source.buffer=noise;
  source.connect(audio.destination);
  source.start();
}
function drop(){
  tone(730,.23,.05);
  tone(1090,.12,.02);
}
function historyPanel(){
  show('Geschichte & Quellen');
  for(const [label,text,url] of [
    ['Belegte Geschichte','Die drei 1624 eingetroffenen Reliquien wurden im Dreißigjährigen Krieg unterirdisch verborgen. Sie sind erhalten. Der genaue Ort ist unbekannt.','https://www.drs.de/aktuelles/heilige-leiber-seit-400-jahren-in-ochsenhausen/'],
    ['Der Krummbach','Seit dem 15. Jahrhundert versorgte der künstlich angelegte Bach das Kloster mit Wasser.','https://lgrbwissen.lgrb-bw.de/geotourismus/lehrpfade/wasser-quellen-moorlehrpfade/wasserbauhistorischer-wanderweg-krummbach-bei-ochsenhausen'],
    ['Gründungssage','Laut Sage fand ein Bauer mit seinem Ochsen eine vergrabene Truhe.','https://www.kloster-ochsenhausen.de/wissenswert-amuesant/anekdote/'],
    ['Familienerzählung','Der Maurer, die Augenbinde und das Wassergeräusch sind mündlich überliefert. Der Krummbach ist eine Vermutung.'],
    ['Kellerführung','Ein Schulbericht in der Schwäbischen vom 6. Juni 2019 beschreibt den Hall und ein Wappen mit drei Pferden. Grablege und Fluchtgang werden bei der Führung erwähnt. Bildvorlage für den Gang nach einem Foto von Jana Gropper.'],
    ['Bibliothekszeichen','Kirche und Ochse sind frei nach dem abgebildeten Bibliothekszeichen gezeichnet. Vorlage aus der Sammlung Berlepsch der Herzog August Bibliothek Wolfenbüttel.','https://diglib.hab.de/?grafik=exlib-berlepsch-18-2-00621'],
    ['Spielfiktion','Die Wege, Türzeichen und ihre Verbindung zur Skizze sind erfunden, ebenso die Schatzkammer, der Fund und die Ausstellung. Die Illustrationen wurden mit KI gestaltet.']
  ]){
    const heading=add(content,url?'a':'b',label);
    if(url) Object.assign(heading,{href:url,target:'_blank',rel:'noopener noreferrer'});
    add(content,'p',text);
  }
  add(content,'p','Spielstand und Einstellungen bleiben in diesem Browser.');
}
let stream;
function water(){
  if(!sound||!audio||document.hidden) return;
  const buffer=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
  const samples=buffer.getChannelData(0);
  let prev=0;
  for(let i=0;i<samples.length;i++){
    prev=.92*prev+.08*(Math.random()-.5);
    samples[i]=prev*.45;
  }
  stream=audio.createBufferSource();
  stream.buffer=buffer;
  stream.loop=true;
  stream.connect(audio.destination);
  stream.start();
}
function sceneSound(){
  stream?.stop();
  stream=null;
  if(['rechts','wand','hohl','laecheln'].includes(step)) water();
  if(['links','keller'].includes(step)) drop();
  if(step==='tuer') organ();
  if(step==='hohl') tone(170,.65,.22);
  if(step==='fund') tone(135,.6,.07);
  if(step==='ende') ring();
}
function adventure(){
  const [image,message,actions]=scenes[step];
  const [title,alt]=ort[image];
  $('szene').src=image+'.webp';
  $('szene').alt=alt;
  $('effekt').className=image;
  if(image==='wand') $('effekt').style.setProperty('--licht',step==='wand'?'50%':'83%');
  $('buch').hidden=false;
  $('hilfe').hidden=!tips[step];
  add(panel,'div',step==='ende'?'Ende':step==='karte'?'Der Krummbach':title).className='kapitel';
  if(step==='karte'){
    const map=add($('ziele'),'div','');
    map.className='karte';
    map.innerHTML='<small>Wasserversorgung seit dem 15. Jahrhundert</small>'+plan;
    const drawing=map.querySelector('svg');
    drawing.setAttribute('aria-label','Der Krummbach fließt direkt unter dem mittleren Gewölbe. Links Fass, Mitte Rad, rechts Ähre.');
    drawing.insertAdjacentHTML('beforeend','<path stroke="#297590" stroke-width="5" d="M75 186 Q100 189 117 155T170 143T225 185"/>');
    drawing.setAttribute('viewBox','0 0 300 192');
    add(map,'small','〰 Krummbach · Spielskizze');
  }
  if(step==='zeichen'){
    const doors=add($('ziele'),'div','');
    doors.className='tueren';
    doors.innerHTML=horses+seal+cross;
  }
  if(step==='spur'||step==='ende'){
    const stamp=add($('ziele'),'div','');
    stamp.className='stempel';
    stamp.innerHTML=seal;
  }
  add(panel,'p',message).id='bericht';
  if(step==='karte'||actions.some(([, ,rect])=>rect)){
    add(panel,'small','Das Auge oben rechts zeigt dir, wo du tippen kannst.').className='suchhilfe';
  }
  const row=add(panel,'div','');
  row.className='aktionen';
  actions.forEach(([label,next,rect],index)=>{
    const act=typeof next==='function'?next:()=>go(next==='direkt'?(seen.has('spur')?'karte':'tafel'):next);
    if(step==='karte') target(label,23+27*index,44,25,17,act);
    else if(rect) target(rect[4]||label,...rect.slice(0,4),act);
    else button(row,label,act,actions.length===1);
  });
}
