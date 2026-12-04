/* Capa Uno · Aviso de cookies y carga de Google Analytics solo con consentimiento */
(function(){
  var GA_ID='G-S9D0Q30752', KEY='capa-uno-cookies';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function loadGA(){
    if(window.__gaLoaded)return; window.__gaLoaded=true;
    window['ga-disable-'+GA_ID]=false;
    var s=document.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',GA_ID);
  }
  function clearGA(){
    window['ga-disable-'+GA_ID]=true;
    ['_ga','_ga_'+GA_ID.replace('G-','')].forEach(function(n){
      document.cookie=n+'=; Max-Age=0; path=/';
      document.cookie=n+'=; Max-Age=0; path=/; domain='+location.hostname;
    });
  }
  var POL=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/cookies\.js.*$/,'politica-cookies.html'):'politica-cookies.html';
  function close(){var b=document.getElementById('cc-banner');if(b)b.remove()}
  function set(v){put(v);if(v==='si')loadGA();else clearGA();close()}
  function banner(){
    var st=document.createElement('style');
    st.textContent='#cc-banner{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#14202B;color:#fff;padding:1rem 1.25rem calc(1rem + env(safe-area-inset-bottom,0px));display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap;font:400 .95rem/1.5 "IBM Plex Sans",Arial,sans-serif;box-shadow:0 -4px 20px rgba(0,0,0,.25)}'
    +'#cc-banner p{margin:0;max-width:44rem}#cc-banner a{color:#F5C518}#cc-banner div{display:flex;gap:.6rem}'
    +'#cc-banner button{font:500 .95rem "IBM Plex Sans",Arial,sans-serif;padding:.6rem 1.3rem;border-radius:999px;cursor:pointer;min-width:7rem}'
    +'#cc-si{background:#F5C518;color:#14202B;border:1.5px solid #F5C518}#cc-no{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.7)}'
    +'#cc-banner button:focus-visible,#cc-banner a:focus-visible{outline:3px solid #F5C518;outline-offset:3px}';
    document.head.appendChild(st);
    var d=document.createElement('div');d.id='cc-banner';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML='<p>Uso cookies de Google Analytics para saber cuántas personas visitan la web y qué páginas leen. Solo se activan si las aceptas. <a href="'+POL+'">Más información</a></p><div><button id="cc-no" type="button">Rechazar</button><button id="cc-si" type="button">Aceptar</button></div>';
    document.body.appendChild(d);
    document.getElementById('cc-si').onclick=function(){set('si')};
    document.getElementById('cc-no').onclick=function(){set('no')};
  }
  window.capaCookies={set:set,get:get};
  var st=get();
  if(st==='si')loadGA();
  else if(st!=='no')banner();
})();
