// Pro Szene: Schauplatz, Text und Aktionen. Bildziele in Prozent der Illustration.
const ort = {
  hof:['Klosterhof','Herbstlaub vor der gelb-weißen Klosterkirche'],
  hofgang:['Der Seitenhof','Vor der gelben Kirchenfassade führen zwei Treppen hinauf. Links hängt ein kleines Schild.'],
  museum:['Klostermuseum','Ochsenbild links, drei Medaillons in der Mitte, Kartentisch rechts'],
  tuer:['Kellerzugang','Eine Tür mit einem geschnitzten Rad führt zu einer Treppe'],
  gang:['Unter der Straße','Seitentreppe links neben dem langen Ziegelgang'],
  gabel:['Weggabelung','Links Holz, rechts heller Stein. Zwei dunkle Gänge.'],
  keller:['Vorratskeller','Zwischen Fässern steht eine Wanne mit Wasser'],
  wand:['Das letzte Gewölbe','Drei vermauerte Bögen. Links und mittig breite Steine, rechts schmale Ziegel.'],
  truhe:['Schatzkammer','Auf der eisenbeschlagenen Holztruhe glänzt ein kleiner Ochse.'],
  fund:['Der Fund','Silberkelch und vergoldetes Kreuz liegen auf rotem Samt.'],
  ende:['Im Klostermuseum','Der alte Mann zeigt lächelnd auf die geöffnete Truhe in der Vitrine.']
};
const tips = {
  karte:['Folge der gewellten Linie auf dem Plan.','Tippe auf das Rad. Hier verläuft der Krummbach direkt am Keller.'],
  gabel:['Was hat der Maurer die ganze Zeit gehört?','Wähle rechts und gehe hinein. Dort rauscht das Wasser ohne Pause.'],
  wand:['Worauf achtet ein Maurer? Vergleiche die Fugen am Rand der Bögen.','Klopfe am rechten Bogen. Dort sind die Fugen versetzt.']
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
  spur:['museum','Es gab also Verstecke. Vielleicht verrät der Plan mehr.',[['Kartentisch','karte',[81,56,35,27,'Plan']],['Zur Ausstellung','museum']]],
  karte:['museum','An welchem Keller hätte der Maurer fließendes Wasser hören können?',[
    ['Fass',abseits],['Rad','team'],['Ähre',abseits]]],
  team:['museum','Hier würde ich anfangen. Ich zeige die Skizze dem Museumsteam. Gemeinsam dürfen wir hinunter.',[['Zum Keller','tuer']]],
  tuer:['tuer','Die schwere Tür schwingt auf. Das Stimmengewirr aus dem Museum verklingt.',[
    ['Rad',()=>detail('Das Rad','Das Zeichen aus seinem Heft!'),[20,31,31,23]],['Treppe','stufen',[65,62,54,30]]]],
  stufen:['tuer','Die letzten Stufen glänzen feucht. Unten verliert sich der Gang im Dunkeln.',[['Taschenlampe einschalten','gang']]],
  gang:['gang','Über mir rumpelt ein Auto. Ich bin unter der Straße.',[
    ['Seitentreppe',()=>detail('Licht von oben','Durch ein Kellerfenster fällt Licht. Das muss schon das nächste Gebäude sein.'),[19,47,37,42,'Treppe']],
    ['Geradeaus','gabel',[70,48,42,38,'Gang']]]],
  gabel:['gabel','Hier hört seine Zeichnung auf. Ich halte inne und lausche.',[
    ['Links','links',[24,47,40,36]],['Rechts','rechts',[76,47,40,36]]]],
  links:['gabel','Plitsch. Dann ist es still. Erst nach einer Weile fällt der nächste Tropfen.',[['Zurück','gabel'],['Hineingehen','keller']]],
  rechts:['gabel','Ein leises Rauschen. Es fließt und fließt, ohne Pause.',[['Zurück','gabel'],['Hineingehen','wand']]],
  keller:['keller','Ein Vorratskeller. Hinter den Fässern endet der Gang.',[
    ['Wanne',()=>{drop();detail('Die Holzwanne','Da ist der Tropfen. Hier fließt kein Bach.');},[50,60,65,28]],['Zurück zur Gabelung','gabel']]],
  wand:['wand','Hier ist das Wasser am lautesten. Aber wo soll es weitergehen?',[
    ['Links',()=>knock(17,'Ein kurzer, dumpfer Schlag. Die Fugen laufen bis zum Rand durch.'),[17,47,28,42]],
    ['Mitte',()=>knock(50,'Massiv. Auch hier liegen die Steine Reihe an Reihe.'),[50,47,28,42]],
    ['Rechts','hohl',[83,47,28,42]]]],
  hohl:['wand','Das klingt hohl! Unter dem Bogen enden die alten Fugen. Die nächsten beginnen eine Handbreit höher.',[['Dem Team zeigen','wochen']]],
  wochen:['wand','Einige Wochen später. Fachleute haben den Durchgang untersucht und vorsichtig geöffnet. Heute darf ich wieder mit hinunter.',[['Durch den Bogen','truhe']]],
  truhe:['truhe','Im Licht tanzt Staub. Auf der Truhe glänzt der Ochse.',[['Truhe öffnen','fund',[50,60,76,30,'Truhe']]]],
  fund:['fund','Er hatte recht. Hinter der Mauer stand wirklich eine Truhe.',[
    ['Kelch',()=>detail('Der Silberkelch','Unter dem Fuß ist ein kleiner Ochse eingraviert.',27),[26,53,39,34]],
    ['Kreuz',()=>detail('Das Kreuz','Im Licht glänzen noch Reste der Vergoldung.',74),[72,53,46,36]],
    ['Fund übergeben','bergung']]],
  bergung:['fund','Das Team dokumentiert und sichert den Fund. Die Truhe und ihr Inhalt werden dem Klostermuseum übergeben.',[['Weiter','monate']]],
  monate:['ende','Einige Monate später. In der Vitrine liegt die Truhe. Daneben seine Skizze.',[['Weiter','staunen']]],
  staunen:['ende','„Ja, schau dir des an. Da bin ich als junger Kerl womöglich direkt dran vorbeigelaufen.“',[['Und dein Meterstab?','meterstab']]],
  meterstab:['ende','„Den such ich immer noch.“',[['Weiter','laecheln']]],
  laecheln:['ende','Er schmunzelt. Einen Augenblick ist wieder das Wasser zu hören.',[['Weiter','krummbach']]],
  krummbach:['ende','„Aber ich hab dir doch gleich gesagt, dass des der Krummbach war.“',[['Weiter','ende']]],
  ende:['ende','Der Schatzfund ist erfunden. Die Geschichte vom Maurer wird in der Familie erzählt.',[['Was ist wirklich passiert?',historyPanel],['Zum Titel','start']]]
};
function detail(title,text,zoom){
  show(title);
  if(zoom){
    const img=add(content,'img','');
    img.src='fund.webp';
    img.className='detail';
    img.alt=title;
    img.style.objectPosition=zoom<50?'left center':'right center';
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
    ['Spielfiktion','Die Karte und Wege sind frei gestaltet. Die zweite Truhe, ihr Inhalt und die Ausstellung sind erfunden. Die Illustrationen wurden mit KI gestaltet.']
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
