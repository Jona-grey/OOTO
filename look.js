/* ---------------------------------------------------------------
   Look mode.

   Jona can open her app and walk the whole thing - approve, earn the
   artwork, read the notes, set off the fireworks - without one thing
   being written to her library. Nothing he does here reaches the
   backend, and nothing he does is remembered on the device either, so
   her counters, her note bag and her daily note are exactly where she
   left them when he closes it.

   On:  add ?look=1 to the address. It stays on until turned off.
   Off: add ?look=0.

   Reads are left alone on purpose. He has to see her real library,
   or he is not testing anything.
   --------------------------------------------------------------- */
(function(){
  var KEY = "ooto_look_mode";
  var on = false;
  try{
    var m = /[?&]look=([01])/.exec(location.search);
    if(m){ localStorage.setItem(KEY, m[1]); }
    on = localStorage.getItem(KEY) === "1";
  }catch(e){ return; }
  if(!on) return;
  window.OOTO_LOOK = true;

  /* 1. Nothing is written to the library. The screen is told the save
        worked, so it carries on exactly as it would for her. */
  var realFetch = window.fetch;
  window.fetch = function(input, init){
    var url = "", method = "GET";
    try{
      url = typeof input === "string" ? input : (input && input.url) || "";
      method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
    }catch(e){}
    if(method === "POST" && url.indexOf("script.google.com") > -1){
      var body = '{"ok":true,"look":true}';
      if(window.Response)
        return Promise.resolve(new Response(body, {status:200, headers:{"Content-Type":"application/json"}}));
      return Promise.resolve({ok:true, status:200, json:function(){ return Promise.resolve({ok:true, look:true}); }});
    }
    return realFetch.apply(this, arguments);
  };

  /* 2. Nothing is remembered on the device. Her stored state is read
        once as it stands, then his changes live in memory and die with
        the tab. */
  try{
    var store = window.localStorage;
    var get = store.getItem.bind(store), set = store.setItem.bind(store), del = store.removeItem.bind(store);
    var shadow = {}, ours = /^ooto[-_]/i;
    Object.defineProperty(window, "localStorage", {configurable:true, value:{
      getItem: function(k){
        if(!ours.test(k)) return get(k);
        return Object.prototype.hasOwnProperty.call(shadow, k) ? shadow[k] : get(k);
      },
      setItem: function(k, v){ if(ours.test(k)) shadow[k] = String(v); else set(k, v); },
      removeItem: function(k){ if(ours.test(k)) shadow[k] = null; else del(k); },
      clear: function(){ shadow = {}; },
      key: function(i){ return store.key(i); },
      get length(){ return store.length; }
    }});
    /* the switch itself has to survive, or it cannot be turned off */
    set(KEY, "1");
  }catch(e){}

  /* 3. He can see at a glance that he is in it. One band, on the outermost
        page: a panel sits inside the dashboard, so a band in every panel
        would stack up and push her layout around. */
  var outermost = true;
  try{ outermost = window.top === window.self; }catch(e){ outermost = false; }
  function band(){
    if(!outermost) return;
    if(!document.body || document.getElementById("ootoLookBand")) return;
    var b = document.createElement("div");
    b.id = "ootoLookBand";
    b.setAttribute("role", "status");
    b.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:2147483000;" +
      "background:#E81820;color:#fff;font:600 12.5px/1.25 system-ui,-apple-system,sans-serif;" +
      "letter-spacing:.04em;text-align:center;padding:7px 12px;cursor:pointer;" +
      "box-shadow:0 2px 10px rgba(0,0,0,.3)";
    b.textContent = "LOOK MODE \u00b7 nothing here is saved \u00b7 tap to leave";
    b.onclick = function(){
      try{ store.setItem(KEY, "0"); }catch(e){}
      location.href = location.pathname + "?look=0";
    };
    document.body.appendChild(b);
    var pad = document.createElement("style");
    pad.textContent = "body{padding-top:32px !important}";
    document.head.appendChild(pad);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", band);
  else band();
})();
