/* Fichas de propiedad con los datos del asesor
   Liga: ?a=Nombre&w=3312345678 (también acepta ?asesor=Nombre&tel=3312345678).
   Con liga: encabezado, pie, WhatsApp y teléfono salen con los datos del asesor.
   Botón "Compartir con mis datos": el asesor genera su liga y la comparte. */
(function(){
  
  function cleanName(s){ return (s||'').replace(/[^\p{L}\p{M}\s.'-]/gu,'').replace(/\s+/g,' ').trim().slice(0,40); }
  function cleanPhone(s){
    var d=(s||'').replace(/\D/g,'');
    if(d.length===10) return '52'+d;
    if(d.length===12 && d.indexOf('52')===0) return d;
    if(d.length===13 && d.indexOf('521')===0) return '52'+d.slice(3);
    return '';
  }
  function fmt(wa){ var l=wa.slice(2); return l.slice(0,2)+' '+l.slice(2,6)+' '+l.slice(6); }
  var adv=null;
  try{
    var q=new URLSearchParams(location.search);
    var n=cleanName(q.get('a')||q.get('asesor')), w=cleanPhone(q.get('w')||q.get('tel'));
    if(n&&w) adv={name:n,wa:w};
  }catch(e){}

  var LIZ_WA='523334827892';
  function personalizar(){
    var tel=fmt(adv.wa), fn=adv.name;
    function reemplazaNombre(v){
      return v.replace(/Liz(beth)?\s+C[aá]rdenas(\s*[·–-]\s*Century\s*21\s*Continental)?/gi,fn).replace(/\s*[·–-]\s*Century\s*21\s*Continental/gi,'').replace(/\bLiz\b/g,fn);
    }
    document.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href')||'';
      if(h.indexOf('wa.me/'+LIZ_WA)>-1){
        h=h.replace('wa.me/'+LIZ_WA,'wa.me/'+adv.wa);
        var i=h.indexOf('?text=');
        if(i>-1){ try{ h=h.slice(0,i)+'?text='+encodeURIComponent(reemplazaNombre(decodeURIComponent(h.slice(i+6)))); }catch(e){} }
        a.setAttribute('href',h);
      } else if(/^tel:\+?(52)?3334827892$/.test(h)) a.setAttribute('href','tel:+'+adv.wa);
      else if(/century21continental\.com\/v\/asesor/.test(h)) a.style.display='none';
    });
    document.querySelectorAll('nav .nav-logo img, .footer-logo, footer address').forEach(function(el){ el.style.display='none'; });
    var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT), t, lista=[];
    while((t=tw.nextNode())){ if(!/SCRIPT|STYLE|NOSCRIPT/.test(t.parentNode.nodeName)) lista.push(t); }
    lista.forEach(function(x){
      var v=x.nodeValue, o=v;
      v=v.replace(/\b333\s?482\s?7892\b/g,tel); v=reemplazaNombre(v);
      if(v!==o) x.nodeValue=v;
    });
    document.querySelectorAll('nav .nav-logo a').forEach(function(a){ if(!a.querySelector('.maN')){ var sp=document.createElement('span'); sp.className='maN'; sp.textContent=fn; sp.style.cssText='font-weight:700;font-size:18px;color:inherit'; a.appendChild(sp); } });
    document.querySelectorAll('[alt]').forEach(function(el){ el.setAttribute('alt',reemplazaNombre(el.getAttribute('alt'))); });
    document.querySelectorAll('footer').forEach(function(f){
      f.querySelectorAll('a[href*="century21continental-liz.com.mx"]').forEach(function(l){ l.style.display='none'; });
      var w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT), n, l2=[]; while((n=w.nextNode())) l2.push(n);
      l2.forEach(function(x){ var v=x.nodeValue.replace(/\s*·?\s*Av\. Paseo de la Arboleda[^·<]*/i,'').replace(/\s*·\s*$/,''); if(v!==x.nodeValue) x.nodeValue=v; });
    });
    document.title=reemplazaNombre(document.title);
  }
  if(adv){
    personalizar();
    // WhatsApp que la propia página arma al momento del clic
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href*="'+LIZ_WA+'"]');
      if(a) a.setAttribute('href',a.getAttribute('href').replace('wa.me/'+LIZ_WA,'wa.me/'+adv.wa));
    },true);
  }

  /* Botón y ventana para compartir con los datos del asesor */
  var prev;
  function abrir(){
    prev=document.activeElement;
    var g={n:'',w:''}; try{ var s=JSON.parse(localStorage.getItem('c21liz_asesor')||'null'); if(s) g={n:cleanName(s.n),w:s.w||''}; }catch(e){}
    if(adv){ g={n:adv.name,w:fmt(adv.wa)}; }
    var ov=document.createElement('div');
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Compartir con tus datos');
    ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(12,31,61,.78);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    var st='width:100%;box-sizing:border-box;padding:12px;font-size:16px;border:1.5px solid #9aa5b5;border-radius:8px;margin:4px 0 12px;color:#1e242e;background:#fff';
    var bt='width:100%;margin-top:10px;padding:13px;font-size:16px;border-radius:10px;cursor:pointer;box-sizing:border-box;text-align:center;text-decoration:none;display:block;';
    ov.innerHTML='<div style="background:#fff;color:#1e242e;max-width:400px;width:100%;border-radius:14px;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,.4);max-height:92vh;overflow:auto">'+
      '<h2 style="margin:0 0 6px;font-size:20px;color:#1C1C1A">Compartir con tus datos</h2>'+
      '<p style="margin:0 0 14px;font-size:15px;line-height:1.45;color:#2b3442">Escribe tu nombre y tu WhatsApp. Tu cliente verá esta propiedad con tus datos de contacto.</p>'+
      '<label style="font-size:14px;font-weight:600;color:#1C1C1A">Tu nombre</label><input id="maN" type="text" autocomplete="name" maxlength="40" style="'+st+'">'+
      '<label style="font-size:14px;font-weight:600;color:#1C1C1A">Tu WhatsApp (10 dígitos)</label><input id="maW" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" placeholder="33 1234 5678" style="'+st+'">'+
      '<p id="maE" hidden style="margin:-4px 0 10px;font-size:14px;color:#b3261e;font-weight:600"></p>'+
      '<button type="button" id="maGen" style="'+bt+'border:0;background:#B89230;color:#1C1C1A;font-weight:700">Crear mi liga</button>'+
      '<div id="maOut" hidden><input id="maL" type="text" readonly style="'+st+';margin-top:14px">'+
      '<a id="maWa" target="_blank" rel="noopener" style="'+bt+'background:#1f8f4e;color:#fff;font-weight:700">Compartir por WhatsApp</a>'+
      '<button type="button" id="maCp" style="'+bt+'border:1.5px solid #1C1C1A;background:#fff;color:#1C1C1A">Copiar liga</button>'+
      '<p id="maOk" hidden style="margin:8px 0 0;font-size:14px;color:#1f6f3d;font-weight:600">Liga copiada.</p></div>'+
      '<button type="button" id="maX" style="'+bt+'border:0;background:none;color:#4a5565;font-size:14px;text-decoration:underline">Cerrar</button></div>';
    document.body.appendChild(ov); document.body.style.overflow='hidden';
    var n=ov.querySelector('#maN'), w=ov.querySelector('#maW'), e=ov.querySelector('#maE');
    n.value=g.n; w.value=g.w; (g.n?w:n).focus();
    function cerrar(){ document.removeEventListener('keydown',key); ov.remove(); document.body.style.overflow=''; if(prev&&prev.focus) prev.focus(); }
    function key(ev){ if(ev.key==='Escape') cerrar(); }
    document.addEventListener('keydown',key);
    ov.querySelector('#maX').onclick=cerrar; ov.addEventListener('click',function(ev){ if(ev.target===ov) cerrar(); });
    function gen(){
      var nn=cleanName(n.value), ww=cleanPhone(w.value); e.hidden=true;
      if(!nn){ e.textContent='Escribe tu nombre.'; e.hidden=false; n.focus(); return; }
      if(!ww){ e.textContent='Escribe tu WhatsApp con 10 dígitos, por ejemplo 33 1234 5678.'; e.hidden=false; w.focus(); return; }
      try{ localStorage.setItem('c21liz_asesor',JSON.stringify({n:nn,w:w.value})); }catch(x){}
      var link=location.origin+location.pathname+'?a='+encodeURIComponent(nn)+'&w='+ww.slice(2);
      ov.querySelector('#maL').value=link;
      var titulo=(document.querySelector('h1')||{}).textContent||document.title;
      ov.querySelector('#maWa').href='https://wa.me/?text='+encodeURIComponent('Te comparto esta propiedad: '+titulo.replace(/\s+/g,' ').trim()+'. '+link);
      ov.querySelector('#maOut').hidden=false;
      try{ if(window.gtag) gtag('event','share_tool',{page:location.pathname}); }catch(x){}
    }
    ov.querySelector('#maGen').onclick=gen;
    [n,w].forEach(function(i){ i.addEventListener('keydown',function(ev){ if(ev.key==='Enter'){ ev.preventDefault(); gen(); } }); });
    ov.querySelector('#maCp').onclick=function(){
      var L=ov.querySelector('#maL'), ok=ov.querySelector('#maOk');
      function done(){ ok.hidden=false; }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(L.value).then(done,function(){ L.select(); try{document.execCommand('copy');}catch(x){} done(); });
      else{ L.select(); try{document.execCommand('copy');}catch(x){} done(); }
    };
  }
  function boton(){
    if(document.querySelector('#maFab')) return; // la página ya trae su propio botón de compartir
    var b=document.createElement('button'); b.type='button'; b.id='maFab';
    b.textContent='📤 Compartir con mis datos';
    b.style.cssText='position:fixed;left:16px;bottom:84px;z-index:9990;padding:11px 16px;font-size:15px;font-weight:700;border-radius:999px;border:2px solid #B89230;background:#1C1C1A;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    b.addEventListener('click',abrir);
    var st=document.createElement('style'); st.textContent='@media print{#maFab{display:none!important}}'; document.head.appendChild(st);
    document.body.appendChild(b);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boton); else boton();
})();
