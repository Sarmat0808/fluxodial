var $=function(i){return document.getElementById(i)},root=document.documentElement;
var each=function(q,f){[].forEach.call(document.querySelectorAll(q),f)};

// Фразы верха: [заголовок, аптека, врач, отель, кафе]
var SAY={
 ru:['Переводчик\nбез границ.','Где ближайшая аптека?','У меня болит спина.','Во сколько завтрак?','Можно счёт, пожалуйста?'],
 uk:['Перекладач\nбез кордонів.','Де найближча аптека?','У мене болить спина.','О котрій сніданок?','Можна рахунок, будь ласка?'],
 en:['Talk without\nborders.','Where is the nearest pharmacy?','My back hurts.','What time is breakfast?','Could I have the bill, please?'],
 es:['Hable\nsin fronteras.','¿Dónde está la farmacia más cercana?','Me duele la espalda.','¿A qué hora es el desayuno?','¿Me trae la cuenta, por favor?'],
 de:['Sprechen\nohne Grenzen.','Wo ist die nächste Apotheke?','Ich habe Rückenschmerzen.','Wann gibt es Frühstück?','Könnte ich bitte die Rechnung bekommen?'],
 fr:['Parlez\nsans frontières.','Où est la pharmacie la plus proche ?','J’ai mal au dos.','À quelle heure est le petit-déjeuner ?','L’addition, s’il vous plaît.'],
 tr:['Sınır tanımadan\nkonuşun.','En yakın eczane nerede?','Sırtım ağrıyor.','Kahvaltı saat kaçta?','Hesabı alabilir miyim, lütfen?'],
 fi:['Puhu yli\nkielirajojen.','Missä on lähin apteekki?','Selkäni on kipeä.','Mihin aikaan on aamiainen?','Saisinko laskun, kiitos?']
};
var NAME={en:'English',es:'Español',de:'Deutsch',fr:'Français',tr:'Türkçe',fi:'Suomi',uk:'Українська',ru:'Русский'};
var CHIP={ru:['Аптека','Врач','Отель','Кафе'],uk:['Аптека','Лікар','Готель','Кафе'],en:['Pharmacy','Doctor','Hotel','Café']};

var FAQ={ru:[
 ['Страница открыта внутри Facebook','Нажмите ⋮ вверху справа, выберите «Открыть в Chrome» и делайте все шаги там.'],
 ['В браузере один аккаунт, а в Play Маркете другой','Откройте шаги 1 и 2 тем аккаунтом, что в Play Маркете: значок профиля, потом «Сменить аккаунт».'],
 ['На втором шаге написано «недоступно»','Сначала группа, потом страница теста. После вступления в группу подождите 10–15 минут. Не помогло: выйдите из группы и вступите снова.'],
 ['На третьем шаге «приложение не найдено»','Второй шаг ещё не сработал. Вернитесь к нему: там должно быть написано «Вы стали тестировщиком».'],
 ['У меня iPhone','Переводчик пока только для Android и часов Wear OS.']
],uk:[
 ['Сторінка відкрита всередині Facebook','Натисніть ⋮ угорі праворуч, виберіть «Відкрити в Chrome» і робіть усі кроки там.'],
 ['У браузері один акаунт, а в Play Маркеті інший','Відкрийте кроки 1 і 2 тим акаунтом, що в Play Маркеті: значок профілю, потім «Змінити акаунт».'],
 ['На другому кроці написано «недоступно»','Спочатку група, потім сторінка тесту. Після вступу в групу зачекайте 10–15 хвилин. Не допомогло: вийдіть із групи й вступіть знову.'],
 ['На третьому кроці «застосунок не знайдено»','Другий крок ще не спрацював. Поверніться до нього: там має бути написано «Ви стали тестувальником».'],
 ['У мене iPhone','Перекладач поки лише для Android і годинників Wear OS.']
],en:[
 ['The page is open inside Facebook','Tap ⋮ at the top right, choose “Open in Chrome” and do all the steps there.'],
 ['The browser and the Play Store use different accounts','Open steps 1 and 2 with your Play Store account: tap the profile icon, then switch account.'],
 ['Step 2 says “not available”','Join the group first, then open the test page. Wait 10–15 minutes after joining. If that does not help, leave the group and join again.'],
 ['Step 3 says “item not found”','Step 2 has not gone through yet. Go back to it: it should say “You are a tester”.'],
 ['I have an iPhone','For now the translator works only on Android phones and Wear OS watches.']
]};

var T={ru:{again:'Послушать ещё раз',to:'Язык собеседника',turn:'Повернуть к собеседнику',pause:'Остановить или продолжить запись'},
uk:{again:'Послухати ще раз',to:'Мова співрозмовника',turn:'Повернути до співрозмовника',pause:'Зупинити або продовжити запис',
 title:'Перекласти офлайн: перекладач без кордонів і без інтернету',name:'Перекласти офлайн',
 h1:'Тепер офлайн по-справжньому: мікрофон, переклад і голос працюють без інтернету.',cta:'Стати тестувальником',ctaSub:'Три кроки, дві хвилини. Потрібен телефон Android.',
 flT:'Подивіться, як це працює',flP:'Ролик англійською, менш ніж дві хвилини, зі звуком. Голоси в ньому озвучені ШІ.',flB:'Дивитися ролик',
 scT:'Ось як він допомагає',scP:'Це справжні записи застосунку. Натисніть на телефон, щоб зупинити або продовжити.',
 s1:'Запитайте',s1p:'Скажіть або напишіть фразу. Переклад прозвучить уголос і стане великими літерами на весь екран.',
 s2:'Почуйте відповідь',s2p:'Співрозмовник говорить своєю мовою, а ви чуєте переклад: уголос або в навушнику.',
 s3:'Розберіться в листі',s3p:'Наведіть камеру: переклад стане на місце тексту. Термін, сума та IBAN копіюються одним дотиком.',
 s4:'Прочитайте чужий сайт',s4p:'Увімкніть переклад екрана, і він ляже просто поверх сторінки чи листування.',
 ofT:'Вимкніть інтернет. Він однаково відповість',ofP:'Телефон сам чує, сам перекладає і сам говорить. Завантажте свої мови один раз, і зв’язок більше не потрібен: у літаку, в метро, у горах, за кордоном.',
 hint:'Натисніть і послухайте',c1:'Мікрофон',c2:'Переклад',c3:'Голос',
 m1:'Не потрібен новий телефон',m1p:'Перевірили на телефоні 2019 року з 3 ГБ пам’яті: мовлення, фото й екран перекладаються без мережі.',
 m2:'Не лише з англійською',m2p:'Українська й німецька, польська й фінська, іспанська й турецька: вибирайте будь-яку пару.',
 m3:'Телефон у кишені',m3p:'«Без рук» перекладає мовлення співрозмовника, навіть коли екран заблоковано.',
 m4:'Чуєте тільки ви',m4p:'Переклад іде у звичайний Bluetooth-навушник або слуховий апарат.',
 m5:'Розмова лишається у вас',m5p:'Без інтернету словам нікуди йти: усе відбувається всередині телефона.',
 m6:'Нічого зайвого',m6p:'Без реклами і без реєстрації. Застосунок говорить 14 мовами, є версія для годинників Wear OS.',
 honest:'Розумний перекладач завантажується один раз (кілька гігабайтів) і працює на телефонах із пам’яттю від 8 ГБ, на інших працює швидкий. Фрази в прикладі вимовив голос застосунку. Важливі документи звіряйте з офіційним перекладом.',
 stT:'Спробуйте раніше за всіх',stP:'Застосунок ще на закритому тесті в Google Play. Потрібен телефон Android, на iPhone поки не працює. Робіть кроки по черзі.',
 inP:'<b>Ви відкрили сторінку всередині Facebook або месенджера.</b> Там немає входу у ваш Google-акаунт, і кроки не спрацюють.',inB:'Відкрити в Chrome',inN:'Не відкривається? Натисніть ⋮ угорі праворуч і виберіть «Відкрити в Chrome».',
 t1:'Вступіть у групу тестувальників',t1p:'Відкриється сторінка Google Груп, натисніть <b>«Приєднатися до групи»</b>. Беріть той самий Google-акаунт, що й у Play Маркеті на телефоні: його видно за значком профілю вгорі праворуч.',t1b:'Вступити в групу',
 t2:'Станьте тестувальником',t2p:'На сторінці тесту натисніть <b>«Стати тестувальником»</b>. Пише «недоступно» або немає кнопки? Зачекайте 10–15 хвилин після першого кроку і відкрийте знову тим самим акаунтом.',t2b:'Стати тестувальником',
 t3:'Установіть перекладач',t3p:'Відкриється Google Play, натисніть <b>«Установити»</b>. Ставте тільки за цією кнопкою: у пошуку Play знайдуться чужі перекладачі.',t3b:'Установити з Google Play',
 dT:'Готово. І останнє',dP:'Будь ласка, <b>не видаляйте перекладач 14 днів</b> і часом відкривайте його: Google зараховує лише тих, хто лишається до кінця. Знайшли помилку чи маєте ідею? У застосунку відкрийте <b>Налаштування → «Повідомити про проблему»</b>.',
 fT:'Якщо не виходить',bye:'Дякую, що допомагаєте! Сергій, FluxoDial',fb:'Новини у Facebook',pp:'Політика конфіденційності'},
en:{again:'Listen again',to:'The other person’s language',turn:'Turn towards the other person',pause:'Stop or resume the recording',
 title:'Translate offline: talk without borders and without internet',name:'Translate offline',
 h1:'Now truly offline: the microphone, the translation and the voice all work without internet.',cta:'Become a tester',ctaSub:'Three steps, two minutes. You need an Android phone.',
 flT:'See how it works',flP:'A film of under two minutes, with sound. The voices in it are AI-generated.',flB:'Watch the film',
 scT:'Here is how it helps',scP:'These are real recordings of the app. Tap a phone to stop or resume it.',
 s1:'Ask',s1p:'Say or type a phrase. The translation is spoken aloud and shown in large letters across the screen.',
 s2:'Hear the answer',s2p:'The other person speaks their language and you hear the translation, aloud or in your earbud.',
 s3:'Make sense of a letter',s3p:'Point the camera and the translation takes the place of the text. Copy the due date, amount and IBAN with one tap.',
 s4:'Read a foreign website',s4p:'Turn on screen translation and it appears right over the page or chat.',
 ofT:'Turn off the internet. It still answers',ofP:'The phone itself listens, translates and speaks. Download your languages once and you no longer need a connection: on a plane, on the subway, in the mountains, abroad.',
 hint:'Tap and listen',c1:'Microphone',c2:'Translation',c3:'Voice',
 m1:'No new phone needed',m1p:'We tested it on a 2019 phone with 3 GB of memory: speech, photos and the screen are translated with no network.',
 m2:'Not only with English',m2p:'Spanish and German, Turkish and Swedish, Polish and Italian: pick any pair.',
 m3:'Phone in your pocket',m3p:'Hands-free mode translates the other person’s speech even with the screen locked.',
 m4:'Only you hear it',m4p:'The translation plays in any Bluetooth earbud or a hearing aid.',
 m5:'The talk stays with you',m5p:'With no internet, your words have nowhere to go: everything happens inside the phone.',
 m6:'Nothing extra',m6p:'No ads and no sign-up. The app itself speaks 14 languages and has a version for Wear OS watches.',
 honest:'The smart translator is downloaded once (several gigabytes) and runs on phones with 8 GB of memory or more; other phones use the fast one. The phrases in the example are spoken by the app’s own voice. Check important documents against an official translation.',
 stT:'Try it before everyone else',stP:'The app is still in a closed test on Google Play. You need an Android phone; it does not run on iPhone yet. Do the steps in order.',
 inP:'<b>You opened this page inside Facebook or a messenger.</b> It is not signed in to your Google account, so the steps will not work.',inB:'Open in Chrome',inN:'Not opening? Tap ⋮ at the top right and choose “Open in Chrome”.',
 t1:'Join the testers group',t1p:'A Google Groups page opens. Tap <b>“Join group”</b>. Use the same Google account as in the Play Store on your phone: you can see it under the profile icon at the top right.',t1b:'Join the group',
 t2:'Become a tester',t2p:'On the test page tap <b>“Become a tester”</b>. It says “not available” or there is no button? Wait 10–15 minutes after the first step and open it again with the same account.',t2b:'Become a tester',
 t3:'Install the translator',t3p:'Google Play opens. Tap <b>“Install”</b>. Use only this button: Play search finds other translators.',t3b:'Install from Google Play',
 dT:'Done. One last thing',dP:'Please <b>keep the translator for 14 days</b> and open it now and then: Google only counts testers who stay until the end. Found a bug or have an idea? In the app open <b>Settings → “Report a problem”</b>.',
 fT:'If something does not work',bye:'Thank you for helping! Sergei, FluxoDial',fb:'News on Facebook',pp:'Privacy policy'}};

// Языки, на которых без интернета работает всё: микрофон, перевод и голос приложения
var FULL='ar bg cs da de el en es et fi fr hi hr hu id it ja ko lt lv nl pl pt ro ru sk sl sv tr uk vi'.split(' ');
var FULLT={ru:'31 язык от микрофона до голоса без интернета',uk:'31 мова від мікрофона до голосу без інтернету',en:'31 languages from microphone to voice without internet'};
function tongues(l){
 var d=new Intl.DisplayNames([l],{type:'language'}),a=FULL.map(function(k){return d.of(k)}).sort(function(x,y){return x.localeCompare(y,l)}).join(', ');
 return'<span>'+FULLT[l]+'</span>'+a.charAt(0).toUpperCase()+a.slice(1);
}

// Живой пример: кто говорит, что услышал телефон, что ответил голос приложения
var DEMO={ru:['en','ru-a','Good morning! How can I help you?','ru-b','Доброе утро! Чем я могу вам помочь?'],uk:['en','ru-a','Good morning! How can I help you?','uk-b','Доброго ранку! Чим я можу вам допомогти?'],
 en:['es','en-a','¡Buenos días! ¿En qué puedo ayudarle?','en-b','Good morning! How can I help you?']};
var NET={ru:['Интернет включён','Интернет выключен'],uk:['Інтернет увімкнено','Інтернет вимкнено'],en:['Internet is on','Internet is off']};

// Русский текст берём из самой страницы
each('[data-t]',function(e){T.ru[e.dataset.t]=e.textContent});
each('[data-h]',function(e){T.ru[e.dataset.h]=e.innerHTML});
['ru','uk','en'].forEach(function(l){T[l].tongues=tongues(l)});
T.ru.title=document.title;

var L='ru',to='en',n=0;
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){}}

// Крупный текст занимает свою половину, но не вылезает из неё (как в приложении)
function fit(){
 var head=document.querySelector('.top').offsetHeight,up=$('stage').classList.contains('flip')?'me':'them';
 ['them','me'].forEach(function(id){
  var p=$(id),s=p.firstElementChild,c=getComputedStyle(p);
  var h=p.clientHeight-parseFloat(c.paddingTop)-(id===up?head:parseFloat(c.paddingBottom)),w=p.clientWidth-parseFloat(c.paddingLeft)*2;
  var lo=20,hi=Math.min(132,innerWidth*.17);
  while(hi-lo>.5){var m=(lo+hi)/2;p.style.fontSize=m+'px';if(s.scrollHeight<=h&&s.scrollWidth<=w)lo=m;else hi=m}
  p.style.fontSize=lo+'px';
 });
}
function say(k,quiet){
 n=k;$('them').firstElementChild.textContent=SAY[to][n];$('them').lang=to;$('me').firstElementChild.textContent=SAY[L][n];fit();
 if(!quiet)['them','me'].forEach(function(id){var p=$(id);p.classList.remove('new');void p.offsetWidth;p.classList.add('new')});
 [].forEach.call($('chips').children,function(c,i){c.setAttribute('aria-pressed',i+1===n)});
}
function setL(l){
 L=l;root.lang=l;document.title=T[l].title;if(to===l)to=l==='en'?'es':'en';
 each('[data-t]',function(e){e.textContent=T[l][e.dataset.t]});
 each('[data-h]',function(e){e.innerHTML=T[l][e.dataset.h]});
 each('[data-a]',function(e){e.setAttribute('aria-label',T[l][e.dataset.a])});
 each('[data-lang]',function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
 $('to').innerHTML=Object.keys(NAME).filter(function(k){return k!==l}).map(function(k){return'<option value="'+k+'">'+NAME[k]+'</option>'}).join('');$('to').value=to;
 $('chips').innerHTML='';
 CHIP[l].forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){say(n===i+1?0:i+1)};$('chips').appendChild(b)});
 $('faq').innerHTML=FAQ[l].map(function(q){return'<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join('');
 if(inApp)$('cta').textContent=T[l].inB;
 clips();film();say(n,true);
 if(run)stopDemo();$('heard').textContent=DEMO[l][2];$('heard').lang=DEMO[l][0];$('told').textContent=DEMO[l][4];net(true);
}

// Выключатель интернета: выключили, и пример звучит с начала до конца
var run=0,au=null,wave=null;
each('.bars',function(b){for(var i=0;i<34;i++)b.appendChild(document.createElement('s'))});
function net(on){$('net').setAttribute('aria-checked',on);$('netT').textContent=NET[L][on?0:1]}
function bars(li,m){
 clearInterval(wave);var s=li&&li.querySelectorAll('.bars s');if(!s)return;
 wave=setInterval(function(){var t=m.currentTime,e=Math.min(1,t*5,Math.max(0,(m.duration-t)*4));
  [].forEach.call(s,function(x,i){var u=(i-16.5)/17;x.style.transform='scaleY('+(.14+.86*e*Math.exp(-u*u*2.4)*Math.abs(Math.sin(i*1.9+t*13)*Math.sin(i*.7-t*7))).toFixed(2)+')'})},80);
}
function flat(){clearInterval(wave);each('.bars s',function(x){x.style.transform=''})}
function mark(on){['c1','c2','c3'].forEach(function(c,i){var e=$(c);e.classList.toggle('on',i+1===on);e.classList.toggle('was',i+1<on)})}
function stopDemo(){run=0;if(au)au.pause();flat();mark(0);$('proof').classList.remove('run')}
function speak(f,li,next){
 au.onended=function(){flat();next()};au.src='golos-'+f+'.m4a';bars(li,au);
 var p=au.play();if(p)p.catch(function(){flat();if(run)setTimeout(next,1200)});
}
$('net').onclick=function(){$('film').pause();if(this.getAttribute('aria-checked')==='false'){stopDemo();net(true)}else demo()};
$('hint').onclick=function(){$('film').pause();demo()};
function demo(){
 stopDemo();net(false);var d=DEMO[L],id=run=Date.now();au=au||new Audio();$('proof').classList.add('run');
 function step(f){return function(){if(run===id)f()}}
 mark(1);speak(d[1],$('c1'),step(function(){mark(2);setTimeout(step(function(){mark(3);speak(d[3],$('c3'),step(function(){stopDemo();$('hint').textContent=T[L].again}))}),900)}));
}

// Ролик: широкий или вертикальный по ширине окна, грузится только по нажатию
var wide=matchMedia('(min-width:700px)');
function film(){
 var f='film-'+(L==='ru'?'ru':'en')+(wide.matches?'-w':'-v'),v=$('film');if(v.dataset.f===f)return;
 v.dataset.f=f;v.pause();v.controls=false;$('cinema').classList.remove('on');v.poster=f+'.jpg';v.src=f+'.mp4';v.setAttribute('aria-label',T[L].flT);
}
$('filmB').onclick=function(){
 var v=$('film');stopDemo();$('cinema').classList.add('on');v.controls=true;v.focus();
 var p=v.play();if(p)p.catch(function(){});
};
$('film').onplay=function(){if(run)stopDemo()};
$('film').onended=function(){if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();this.controls=false;$('cinema').classList.remove('on');this.load()};
if(wide.addEventListener)wide.addEventListener('change',function(){if(!$('cinema').classList.contains('on'))film()});

// Записи экрана: играет одна; доиграла и включает следующую из тех, что видны
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,stopped=false,cur=null,seen=[];
var phones=[].slice.call(document.querySelectorAll('[data-clip]'));
// Кнопки «пуск» видны, только когда записи сами не идут
function manual(on){$('clips').classList.toggle('manual',on)}
manual(calm||!('IntersectionObserver'in window));
function vis(){return phones.filter(function(b){return seen.indexOf(b)>=0})}
function play(b){
 phones.forEach(function(x){if(x!==b)x.firstChild.pause()});cur=b;if(!b)return;
 var m=b.firstChild;if(m.ended)m.currentTime=0;var p=m.play();if(p)p.catch(function(e){if(e.name==='NotAllowedError')manual(true)});
}
function clips(){
 var v=L==='ru'?'ru':'en';
 phones.forEach(function(b){
  var f=b.dataset.clip+'-'+v;b.setAttribute('aria-label',T[L].pause);if(b.dataset.f===f)return;b.dataset.f=f;b.classList.add('off');
  b.innerHTML='<video muted playsinline preload="none" poster="'+f+'.jpg" src="'+f+'.mp4"></video><i><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 3v14l11-7z"/></svg></i>';
  var m=b.firstChild;m.muted=true;
  m.onplay=function(){b.classList.remove('off')};m.onpause=function(){b.classList.add('off')};
  m.onended=function(){if(stopped)return;var s=vis();play(s[(s.indexOf(b)+1)%s.length]||b)};
 });
 if(cur&&!stopped&&!calm)play(cur);
}
phones.forEach(function(b){b.onclick=function(){var m=b.firstChild;if(m.paused){stopped=calm;manual(calm);play(b)}else{stopped=true;manual(true);m.pause()}}});

// Встроенный браузер Facebook, Instagram и мессенджеров на Android (WebView «; wv)»): открываем эту же страницу в Chrome
var ua=navigator.userAgent,inApp=/Android/i.test(ua)&&/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|; wv\)/i.test(ua);
if(inApp){
 root.classList.add('in-app');
 $('cta').href=$('chrome').href='intent://'+location.host+location.pathname+location.search+'#Intent;scheme=https;package=com.android.chrome;end';
}

var l=load('fdtl');
if(!T[l]){var nav=(navigator.language||'en').toLowerCase();l=/^uk/.test(nav)?'uk':/^(ru|be|kk)/.test(nav)?'ru':'en'}
setL(l);
$('to').onchange=function(){to=this.value;say(n)};
$('turn').onclick=function(){$('stage').classList.toggle('flip');fit()};
each('[data-lang]',function(b){b.onclick=function(){setL(b.dataset.lang);save('fdtl',L)}});
addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
if('IntersectionObserver'in window&&!calm){
 var io=new IntersectionObserver(function(es){
  es.forEach(function(e){var i=seen.indexOf(e.target);if(e.intersectionRatio>=.6){if(i<0)seen.push(e.target)}else if(i>=0)seen.splice(i,1)});
  if(stopped)return;var s=vis();if(!s.length)play(null);else if(!cur||s.indexOf(cur)<0)play(s[0]);
 },{threshold:[0,.6]});
 phones.forEach(function(b){io.observe(b)});
}
