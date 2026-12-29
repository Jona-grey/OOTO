/* ---------------------------------------------------------------
   Look mode.

   Jona can walk her whole app - approve, earn the artwork, read the
   notes, set off the fireworks - without one thing being written to
   her library, and without her counters or her daily note moving on
   the device either.

   On:  add ?look=1 to the address. Off: ?look=0, or tap the band.
   It turns itself off after a few hours so it can never sit on
   quietly in the background.

   Two things are deliberately left alone, because holding them back
   breaks the app rather than protecting her:
     - signing in and out. The first of those trades a sign-in that
       lasts an hour for one that lasts months, so swallowing it
       means the app loses its grip an hour later and every screen
       says she is signed out.
     - the record of who is signed in. Shadow that and a sign-in
       cannot be saved at all.
   --------------------------------------------------------------- */
(function(){
  var KEY = "ooto_look_mode", STAMP = "ooto_look_since";
  var HOURS = 4;
  var store;
  try{ store = window.localStorage; }catch(e){ return; }

  var on = false;
  try{
    var m = /[?&]look=([01])/.exec(location.search);
    if(m){
      store.setItem(KEY, m[1]);
      if(m[1] === "1") store.setItem(STAMP, String(Date.now()));
    }
    on = store.getItem(KEY) === "1";
    /* an old one has lapsed: turn it off rather than leave it lurking */
    if(on){
      var since = Number(store.getItem(STAMP) || 0);
      if(!since){ store.setItem(STAMP, String(Date.now())); }
      else if(Date.now() - since > HOURS * 3600000){
        store.setItem(KEY, "0"); on = false;
      }
    }
  }catch(e){ return; }
  if(!on) return;
  window.OOTO_LOOK = true;

  /* 1. Nothing is written to the library. The screen is told the save
        worked, so it behaves exactly as it would for her. */
  var realFetch = window.fetch;
  window.fetch = function(input, init){
    var url = "", method = "GET", kind = "";
    try{
      url = typeof input === "string" ? input : (input && input.url) || "";
      method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
      kind = String(JSON.parse((init && init.body) || "{}").kind || "");
    }catch(e){}
    var mustGoThrough = (kind === "signin" || kind === "signout");
    if(method === "POST" && !mustGoThrough && url.indexOf("script.google.com") > -1){
      var said = '{"ok":true,"look":true}';
      if(window.Response)
        return Promise.resolve(new Response(said, {status:200, headers:{"Content-Type":"application/json"}}));
      return Promise.resolve({ok:true, status:200, json:function(){ return Promise.resolve({ok:true, look:true}); }});
    }
    return realFetch.apply(this, arguments);
  };

  /* 2. Nothing is remembered on the device, apart from who is signed in. */
  try{
    var get = store.getItem.bind(store), set = store.setItem.bind(store), del = store.removeItem.bind(store);
    var shadow = {}, ours = /^ooto[-_]/i;
    var keepReal = {"ooto_leta_who_v1":1, "ooto-me":1, "ooto-auth":1, "ooto-switch":1,
                    "ooto_look_mode":1, "ooto_look_since":1};
    Object.defineProperty(window, "localStorage", {configurable:true, value:{
      getItem: function(k){
        if(!ours.test(k) || keepReal[k]) return get(k);
        return Object.prototype.hasOwnProperty.call(shadow, k) ? shadow[k] : get(k);
      },
      setItem: function(k, v){ if(ours.test(k) && !keepReal[k]) shadow[k] = String(v); else set(k, v); },
      removeItem: function(k){ if(ours.test(k) && !keepReal[k]) shadow[k] = null; else del(k); },
      clear: function(){ shadow = {}; },
      key: function(i){ return store.key(i); },
      get length(){ return store.length; }
    }});
  }catch(e){}

  /* 3. He can always see that he is in it. The app sits in a frame on
        Squarespace, so "only the very top page" meant no band at all where
        he actually uses it. The rule is simpler: show it unless our parent
        is one of our own pages, which will be showing it already. */
  var parentIsOurs = false;
  try{ parentIsOurs = window.parent !== window.self && !!window.parent.location.href; }
  catch(e){ parentIsOurs = false; }

  function band(){
    if(parentIsOurs) return;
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
      try{ store.setItem(KEY, "0"); store.removeItem(STAMP); }catch(e){}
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
