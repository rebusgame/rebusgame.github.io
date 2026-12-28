/* REBUS resmi site - ortak dil ve alt bilgi (rebusgame.github.io) */
(function(){
  var DILLER=["tr","en","de","es","fr","pt","ar"];
  var AD={tr:"Türkçe",en:"English",de:"Deutsch",es:"Español",fr:"Français",pt:"Português",ar:"العربية"};
  var ALT={
    tr:{destek:"Destek",gizlilik:"Gizlilik",kosullar:"Kullanım Koşulları",silme:"Hesap ve veri silme"},
    en:{destek:"Support",gizlilik:"Privacy",kosullar:"Terms of Use",silme:"Account & data deletion"},
    de:{destek:"Support",gizlilik:"Datenschutz",kosullar:"Nutzungsbedingungen",silme:"Konto- & Datenlöschung"},
    es:{destek:"Soporte",gizlilik:"Privacidad",kosullar:"Condiciones de uso",silme:"Eliminar cuenta y datos"},
    fr:{destek:"Assistance",gizlilik:"Confidentialité",kosullar:"Conditions d'utilisation",silme:"Suppression du compte"},
    pt:{destek:"Suporte",gizlilik:"Privacidade",kosullar:"Termos de Uso",silme:"Exclusão de conta e dados"},
    ar:{destek:"الدعم",gizlilik:"الخصوصية",kosullar:"شروط الاستخدام",silme:"حذف الحساب والبيانات"}
  };
  function oku(){try{return localStorage.getItem("rebus_dil");}catch(e){return null;}}
  function yaz(d){try{localStorage.setItem("rebus_dil",d);}catch(e){}}
  function dilBul(){
    var q=new URLSearchParams(location.search).get("lang");
    if(q&&DILLER.indexOf(q)>=0) return q;
    if(window.REBUS_DIL) return window.REBUS_DIL;
    var s=oku(); if(s&&DILLER.indexOf(s)>=0) return s;
    var n=(navigator.language||"en").slice(0,2).toLowerCase();
    return DILLER.indexOf(n)>=0?n:"en";
  }
  var ua=navigator.userAgent||"";
  window.REBUS={
    IOS_YAYINDA:false,  // App Store onayi gelince true yap (o zamana kadar iPhone'a bos sayfa acilmaz)
    PAKET:"com.unuvargames.rebus",
    APPLE:"https://apps.apple.com/app/id6836883587",
    android:/Android/i.test(ua),
    ios:/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),
    // 25.12 arkadasini getir: /dil/?a=KOD -> kod Play kurulum bilgisine eklenir (oyun ilk acilista okur) ve sayfada gorunur
    ark:(function(){var k=(new URLSearchParams(location.search).get("a")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8); return k.length===8?k:"";})(),
    play:function(ref){ if(this.ark) ref=(ref?ref+"&":"")+"ark="+this.ark; return "https://play.google.com/store/apps/details?id="+this.PAKET+(ref?"&referrer="+encodeURIComponent(ref):"");},
    davet:function(d){
      if(!this.ark) return; var m=document.querySelector("main"); if(!m) return;
      var M={
        tr:["Arkadaşın seni REBUS'a çağırıyor!","İkinize de 250 altın + 5 elmas","10 bölüm bitir, hediyeniz gelsin.","Oyun kodu kendisi bulmazsa DÜELLO > ARKADAŞLAR'a şunu yaz:"],
        en:["Your friend saved you a spot in REBUS!","250 gold + 5 diamonds for both of you","Clear 10 levels and the gift is yours.","If the game doesn't pick up the code, enter it under DUEL > FRIENDS:"],
        de:["Dein Freund holt dich zu REBUS!","250 Gold + 5 Diamanten für euch beide","Schaff 10 Level, dann kommt das Geschenk.","Falls der Code nicht automatisch erscheint: DUELL > FREUNDE und eingeben:"],
        es:["¡Tu amigo te espera en REBUS!","250 de oro + 5 diamantes para cada uno","Pasa 10 niveles y el regalo es vuestro.","Si el juego no detecta el código, escríbelo en DUELO > AMIGOS:"],
        fr:["Ton ami t'attend dans REBUS !","250 or + 5 diamants pour chacun","Termine 10 niveaux et le cadeau est à vous.","Si le code n'est pas reconnu, saisis-le dans DUEL > AMIS :"],
        pt:["Seu amigo tá te chamando pro REBUS!","250 de ouro + 5 diamantes pra cada um","Passe 10 fases e o presente é de vocês.","Se o jogo não achar o código sozinho, digite em DUELO > AMIGOS:"],
        ar:["صديقك يناديك إلى REBUS!","250 ذهب و5 ماسات لكل منكما","أكمل 10 مراحل والهدية لكما.","إذا لم تتعرف اللعبة على الرمز فاكتبه في المبارزة ثم الأصدقاء:"]};
      var t=M[d]||M.en, y=function(e,s,x){var p=document.createElement(e); if(s) p.className=s; p.textContent=x; return p;};
      var ilk=m.querySelector("h1"), son=ilk?ilk.nextSibling:m.firstChild;
      m.insertBefore(y("p","alt",t[0]),son); m.insertBefore(y("div","hediye","\uD83C\uDF81 "+t[1]),son); m.insertBefore(y("p","",t[2]),son);
      var k=y("div","kod",this.ark); k.dir="ltr"; m.appendChild(y("p","",t[3])); m.appendChild(k);
    },
    baslat:function(M,ciz){
      var d=dilBul(); if(!M[d]) d="en"; var T=M[d]; document.documentElement.lang=d; document.documentElement.dir=d==="ar"?"rtl":"ltr";
      ciz(T,d);
      if(location.pathname.indexOf("/duel")!==0) this.davet(d);
      var f=document.getElementById("altbilgi"); if(!f) return;
      var A=ALT[d];
      f.innerHTML='<nav><a href="/support/">'+A.destek+'</a> · <a href="/privacy/">'+A.gizlilik+'</a> · <a href="/terms/">'+A.kosullar+
        '</a> · <a href="/delete-account/">'+A.silme+'</a></nav><p>© 2026 Unuvar Games · <a href="mailto:rebus.game.help@gmail.com">rebus.game.help@gmail.com</a></p><div class="diller"></div>';
      var k=f.querySelector(".diller");
      DILLER.forEach(function(x){
        var b=document.createElement("button"); b.textContent=AD[x]; if(x===d) b.className="secili";
        b.onclick=function(){ yaz(x); var u=new URL(location.href); u.searchParams.delete("lang"); u.pathname=u.pathname.replace(/\/(tr|en|de|es|fr|pt|ar)\/$/,"/"+x+"/"); location.replace(u.toString()); };
        k.appendChild(b);
      });
    }
  };
})();
