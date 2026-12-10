(function(){
'use strict';
const key='crewdocs_analytics_choice_v1';
let choice=null, loaded=false;
try{choice=localStorage.getItem(key);}catch(e){}
window.dataLayer=window.dataLayer||[];
window.gtag=function(){if(choice==='yes')window.dataLayer.push(arguments);};
function start(){
 if(loaded)return;loaded=true;
 window.gtag('js',new Date());
 window.gtag('config','G-4GWEBTKYRP',{allow_google_signals:false,allow_ad_personalization_signals:false});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id=G-4GWEBTKYRP';document.head.appendChild(tag);
}
if(choice==='yes')start();
function setChoice(value){
 const wasLoaded=loaded;choice=value;
 try{localStorage.setItem(key,value);}catch(e){}
 window['ga-disable-G-4GWEBTKYRP']=value!=='yes';
 if(value==='yes')start();
 document.getElementById('crew-consent')?.remove();
 if(value==='no'&&wasLoaded)location.reload();
}
function open(){
 if(!document.body){document.addEventListener('DOMContentLoaded',open,{once:true});return;}
 if(document.getElementById('crew-consent'))return;
 const box=document.createElement('section');box.id='crew-consent';box.setAttribute('aria-label','Настройки аналитики');
 box.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;max-width:720px;margin:auto;z-index:9999;background:#22050b;color:#fcfaf7;border:1px solid #8da388;border-radius:14px;padding:16px;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 28px #0008';
 box.innerHTML='<p style="margin:0 0 12px">Мы используем необязательную Google Analytics, чтобы понимать, какие страницы и способы связи полезны посетителям. Сайт и заявки доступны без аналитики. <a href="./privacy.html" style="color:#c9e2be;text-decoration:underline">Подробнее</a>.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" data-choice="no" style="padding:9px 14px;background:#310c14;color:white;border:1px solid #8da388;border-radius:8px;cursor:pointer">Отклонить</button><button type="button" data-choice="yes" style="padding:9px 14px;background:#4d614a;color:white;border:1px solid #8da388;border-radius:8px;cursor:pointer">Разрешить аналитику</button></div>';
 box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setChoice(b.dataset.choice)));
 document.body.appendChild(box);
}
window.crewConsentOpen=open;
if(choice!=='yes'&&choice!=='no')document.addEventListener('DOMContentLoaded',open,{once:true});
})();