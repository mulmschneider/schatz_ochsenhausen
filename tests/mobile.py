import os,sys,traceback
from playwright.sync_api import sync_playwright
engine=sys.argv[1]
with sync_playwright() as pw:
 b=getattr(pw,engine).launch(**({'executable_path':'/usr/bin/chromium'} if engine=='chromium' and os.path.exists('/usr/bin/chromium') else {}))
 print(engine,b.version,flush=True)
 ios=['iPhone SE','iPhone 13','iPhone 15 Pro Max','iPhone 8']
 android=['Galaxy S9+','Pixel 5','Pixel 7','Galaxy S9+']
 for i,d in enumerate(ios if engine=='webkit' else android):
  if i!=int(sys.argv[2]):continue
  opts=dict(pw.devices[d])
  opts.pop('default_browser_type',None)
  if engine=='firefox':opts.pop('is_mobile');opts.pop('user_agent')
  if i==3:opts['viewport']=dict(width=375,height=667) if engine=='webkit' else dict(width=360,height=740)
  w,h=opts['viewport'].values()
  print(d,w,h,flush=True)
  p=b.new_page(**opts,reduced_motion='reduce' if i==1 else 'no-preference')
  p.context.set_default_timeout(5000)
  from playwright.sync_api import Locator, Touchscreen
  if True:
   for cls in (Locator,Touchscreen):
    def delayed(self,*args,fn=cls.tap,**kw):
     p.wait_for_timeout(520)
     return fn(self,*args,**kw)
    cls.tap=delayed
  p.set_default_timeout(5000)
  def shot(name):
   p.wait_for_timeout(120)
   p.screenshot(path=f'results/{engine}{w}-{name}.png',scale='css')
  def audit():
   return p.evaluate("""()=>{let overs=[],bad=[]; for(const key of steps){
    go(key);fit();
    if(document.documentElement.scrollWidth>innerWidth)bad.push(key+' wide');
    if(document.documentElement.scrollHeight>innerHeight+6)overs.push(key);
    for(const t of document.querySelectorAll('#ziele button')){
     const r=t.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
     if(!t.contains(document.elementFromPoint(x,y)))bad.push(key+' '+t.textContent)
    }}return {overs,bad}}""")
  try:
   errors=[]
   p.on('pageerror',lambda e: errors.append(e))
   if i==2:p.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error()}})')
   p.goto(os.getenv('GAME_URL','http://127.0.0.1:3050/pr-3/'))
   assert not errors,errors
   def click(t):p.get_by_role('button',name=t).first.tap()
   if i==1:
    click('Menü')
    click('Schrift')
    click('Ton')
    click('Schließen')
   click('Spiel starten')
   if i==2:click('Schließen')
   click('Weiter')
   click('Weiter')
   def find(label):
    assert not p.locator('#text').get_by_role('button',name=label,exact=True).count()
    p.locator('#ziele').get_by_role('button',name=label,exact=True).tap()
   assert 'Auge' in p.locator('#text').inner_text()
   click('Aktive')
   assert p.locator('#ziele.an').count()
   find('Foto')
   click('Weiter')
   for _ in range(4):click('Weiter')
   click('Wohin' if i==0 else 'Wer war')
   for _ in range(3):click('Weiter')
   find('Heft')
   click('Weiter')
   click('Weiter')
   click('Weiter')
   click('Heft und')
   if i!=2:
    p.reload()
    click('Fortsetzen')
   click('Zum Kloster')
   def action(label):
    p.locator('#text').get_by_role('button',name=label,exact=True).tap()
   click('Notizbuch')
   click('Schließen')
   action('In den Seitenhof')
   find('Tür')
   click('Schließen')
   assert p.locator('#ziele button').first.bounding_box()['x'] < w * .3
   p.touchscreen.tap(*p.locator('#bild').evaluate('el=>{const r=el.getBoundingClientRect();return [r.x+r.width*.22,r.y+r.height*.66]}'))
   find('Ochsenbild')
   click('Schließen')
   if i==0:find('Tafel')
   else:find('Plan')
   action('Weiter')
   action('Weiter')
   find('Plan')
   p.locator('#szene').evaluate('img=>img.decode()')
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
   assert p.locator('#szene').get_attribute('src')=='karte.webp'
   def tap_image(x,y):
    box=p.locator('#szene').bounding_box()
    p.touchscreen.tap(box['x']+x*box['width'],box['y']+y*box['height'])
   tap_image(.38,.29)
   click('Schließen')
   tap_image(.146,.29)
   click('Schließen')
   click('Hinweis')
   click('Lösung anzeigen')
   click('Schließen')
   tap_image(.045,.70)
   shot('karte')
   action('Zum Keller')
   p.locator('#szene').evaluate('img=>img.decode()')
   tap_image(.14,.33)
   assert 'Das Zeichen' in p.locator('#inhalt').inner_text()
   click('Schließen')
   tap_image(.50,.57)
   action('Taschenlampe einschalten')
   find('Seitentür')
   click('Schließen')
   find('Fenster')
   click('Schließen')
   find('Gang')
   assert p.locator('#szene').get_attribute('src')=='zeichen.webp?v=7212e818'
   p.locator('#szene').evaluate('img=>img.decode()')
   shot('doors')
   tap_image(.16,.42)
   assert 'Drei Pferde' in p.locator('#name').inner_text()
   click('Schließen')
   tap_image(.93,.32)
   assert 'Zur Kirche' in p.locator('#name').inner_text()
   click('Schließen')
   click('Notizbuch')
   assert p.locator('#inhalt .siegel').count()
   click('Schließen')
   tap_image(.58,.55)
   if i==0:
    find('Links')
    action('Hineingehen')
    action('Klatschen')
    assert 'Klatsch' in p.locator('#bericht').inner_text()
    find('Tropfen')
    click('Schließen')
    action('Zurück zur Gabelung')
    p.reload()
    click('Fortsetzen')
   find('Rechts')
   action('Hineingehen')
   find('Links')
   find('Mitte')
   find('Rechts')
   action('Dem Team zeigen')
   action('Durch den Bogen')
   find('Truhenreste')
   for item in ['Kästchen','Münzen']:
    find(item)
    click('Schließen')
   find('Kelch')
   click('Schließen')
   find('Kreuz')
   click('Schließen')
   action('Fund übergeben')
   action('Weiter')
   action('Weiter')
   action('Und dein Meterstab?')
   for _ in range(3):action('Weiter')
   shot('end')
   action('Was ist wirklich passiert?')
   click('Schließen')
   action('Zum Titel')
   click('Neu spielen')
   assert not errors,errors
   print(w,'OK')
   print(audit(),flush=True)
  except Exception:
   traceback.print_exc()
   print(p.evaluate('step'),errors,flush=True)
   shot('error')
   raise
  p.close()
