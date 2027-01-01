import os
from playwright.sync_api import sync_playwright
U='http://localhost:8123/'; O=os.path.dirname(os.path.abspath(__file__))+'/'
with sync_playwright() as p:
    b=p.chromium.launch(); errs=[]
    def tel(w=390,h=780,tv=False):
        c=b.new_context(viewport={'width':w,'height':h},locale='it-IT'); c.add_init_script("window.SCARA_RETE={funzione:'/f',avvisi:'ws://localhost:1/'}"); g=c.new_page()
        g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'WebSocket' not in m.text else None); return g
    def shot(g,n): g.wait_for_timeout(250); g.screenshot(path=O+n+'.png')
    T=[tel() for _ in range(4)]; a=T[0]; a.goto(U); shot(a,'01casa'); a.click('[data-fa=apri]'); a.fill('#nome','Anna'); shot(a,'02pers'); a.click('text=Entro'); a.wait_for_selector('.codice'); cod=a.inner_text('.codice'); print(cod)
    for g,n in zip(T[1:],['Bea','Carlo','Dino']): g.goto(U+'#t='+cod); g.wait_for_selector('#nome'); g.fill('#nome',n); g.click('text=Entro'); g.wait_for_selector('.squadre')
    tv=tel(1280,720); tv.goto(U+'#tv='+cod); tv.wait_for_selector('.codice'); a.wait_for_timeout(4500); shot(a,'03attesa'); shot(tv,'04tv')
    a.click('[data-fa=avvia]')
    def st(g): return g.evaluate('S')
    def sync(pos): 
        for g in T+[tv]: g.wait_for_function('q=>S&&S.pos!==q',arg=pos,timeout=15000)
    sync(st(T[1])['pos'] if st(T[1])['fase']=='attesa' else ''); k=0
    for giro in range(1,4):
        pos=st(a)['pos']
        for g in T:
            if st(g)['camp_io']:
                if giro==1: 
                    g.fill('#ind0',st(g)['parole'][0]);g.fill('#ind1','x');g.fill('#ind2','y');g.click('text=Suona le campane');shot(g,'05scrivi')
                for i in range(3): k+=1; g.fill('#ind%d'%i,['nebbia fitta','metallo','notte fonda','re','salita','fuoco'][k%6]+' '+str(k))
                g.click('text=Suona le campane')
        if giro==1: shot(tv,'06tv')
        sync(pos)
        for m in range(2):
            pos=st(a)['pos']; q=st(a)['quale']; c=[g for g in T if st(g)['camp_io'] and st(g)['sq']==q][0]; code=st(c)['cod']
            if giro==1 and m==0: shot(tv,'07tv'); shot(c,'08camp')
            for s in ([1-q] if giro>1 else [])+[q]:
                g=[g for g in T if st(g)['sq']==s and g is not c][0]; v=code if (s==q and not(giro==2 and q==1)) or (s==1-q and q==1) else [code[1],code[0],code[2]]
                for i,n in enumerate(v):
                    if st(g)['prop'][i]!=n: g.click(f'[data-fa="metti:{i}:{n}"]'); g.wait_for_function('([i,n])=>S.prop[i]===n',arg=[i,n])
                if giro==2 and m==0: shot(g,'09ascolta%d'%(s==q))
                g.click('[data-fa=conferma]')
            sync(pos); 
            if giro==2: shot(T[1],'10svela%d'%m); shot(tv,'11tv%d'%m)
            pos=st(a)['pos']; a.click('[data-fa=avanti]'); sync(pos)
            if st(a)['fase']=='finale': break
        print(giro,st(a)['fase'],st(a)['eco'],st(a)['sto'])
        if st(a)['fase']=='finale': break
        if giro==1:
            T[2].fill('#nota1','corona?') if T[2].query_selector('#nota1') else (T[2].click('[data-fa="scheda:%d"]'%(1-st(T[2])['sq'])),T[2].fill('#nota1','corona?'))
            T[2].wait_for_timeout(1200); T[2].reload(); T[2].wait_for_selector('.testa'); print('rientro',st(T[2])['tu'],st(T[2])['note'])
            g=[g for g in T if not st(g)['zitto']][0]; g.click('[data-fa=chat]'); g.fill('#dico','secondo me la 2 è il mare'); g.press('#dico','Enter'); g.wait_for_timeout(600); shot(g,'12chat'); g.click('.lenzuolo >> text=Chiudi')
    shot(a,'13fine'); shot(tv,'14tv'); a.click('[data-fa=menu]'); shot(a,'15menu'); print('errori',errs); b.close()
