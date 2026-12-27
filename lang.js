/* EN / ES switch. Google Translate loads only when Spanish is chosen. */
(function(){
  var host=location.hostname;
  function setCookie(v){
    var exp=v?"":"; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie="googtrans="+v+"; path=/"+exp;
    if(host.indexOf(".")>-1){
      var root=host.split(".").slice(-2).join(".");
      document.cookie="googtrans="+v+"; path=/; domain=."+root+exp;
      document.cookie="googtrans="+v+"; path=/; domain="+host+exp;
    }
  }
  var lang=/googtrans=\/en\/es/.test(document.cookie)?"es":"en";
  document.querySelectorAll(".lang button").forEach(function(b){
    b.setAttribute("aria-pressed",b.dataset.lang===lang?"true":"false");
    b.addEventListener("click",function(){
      if(b.dataset.lang===lang)return;
      setCookie("");
      if(b.dataset.lang==="es")setCookie("/en/es");
      location.reload();
    });
  });
  if(lang==="es"){
    document.documentElement.lang="es";
    window.googleTranslateElementInit=function(){
      new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"es",autoDisplay:false},"google_translate_element");
    };
    var s=document.createElement("script");
    s.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async=true;document.body.appendChild(s);
  }
})();
