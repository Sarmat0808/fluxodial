var OPEN=false; // вышли для всех: true, вместо трёх шагов останется одна кнопка «Установить»
var $=function(i){return document.getElementById(i)},R=document.documentElement,l;
// вопрос, перевод, «скажите», верный порядок, лишнее слово
var Q={
 fi:['fi-FI','Terveysasema, kuinka voin auttaa?',['Haluaisin','varata','ajan'],'ostaa'],
 de:['de-DE','Guten Tag! Was kann ich für Sie tun?',['Ich','möchte','einen','Termin','vereinbaren'],'kaufen'],
 es:['es-ES','Centro de salud, ¿en qué puedo ayudarle?',['Quisiera','pedir','una','cita'],'comprar'],
 fr:['fr-FR','Cabinet médical, bonjour ! Que puis-je faire pour vous ?',['Je','voudrais','prendre','rendez-vous'],'acheter'],
 bg:['bg-BG','Здравейте! С какво мога да Ви помогна?',['Искам','да','си','запиша','час'],'купя'],
 en:['en-GB','Health centre, how can I help you?',['I','would','like','to','make','an','appointment'],'buy']};
var T={ru:{},en:{h1:'You understood the question.<br>What do you say back?',
 sub:'VivaTalk teaches you to speak and write on your own, not just to recognize words. Try booking a doctor’s appointment in five languages: these are the phrases real life asks for.',
 cta:'Become a tester',ctaSub:'Three steps. You need a phone with Android 8 or newer.',
 inT:'This is how it looks in the app',s1:'Real conversations',s1p:'The clinic, work, neighbors, a job interview. In Finnish you see the textbook phrase and what people actually say.',
 s2:'Mistakes explained',s2p:'Write a text yourself. The app finds common mistakes and explains them in English.',
 s3:'Today’s session',s3p:'One button a day. A phrase comes back just before you forget it, and the bamboo grows with your memory.',
 s4:'A robot to challenge',s4p:'A quick round with phrases you have already studied. Plus 74 medals and an avatar of your own.',
 cT:'Calm and honest',c1:'No ads',c1p:'No lives or energy either: a mistake leads to an explanation, not a ban.',c2:'No sign-up',c2p:'Open it and start. Your progress stays on your phone.',
 c3:'Lessons work offline',c3p:'The course, dictionary and reviews work on the road too. Checking your pronunciation may need internet.',
 c4:'From first words to B2',c4p:'28 topics: cafés, the doctor, work, travel, phone calls. Reading, grammar and a dictionary are inside too.',
 c5:'Exam practice',c5p:'Listening, reading, speaking and writing in the style of language exams, such as the Finnish YKI.',
 c6:'Explained in your language',c6p:'In English or Russian. You can change it in the settings.',
 stT:'Try it before everyone else',opT:'Install VivaTalk',opP:'The app is on Google Play for phones with Android 8 or newer.',opB:'Install from Google Play',
 stP:'The app is still in closed testing on Google Play. Follow the steps in order on your Android phone.',
 inP:'<b>You opened this page inside Facebook or a messenger.</b> You are not signed in to Google there, so the steps will not work.',inB:'Open in Chrome',inN:'Does not open? Tap ⋮ at the top right and choose “Open in Chrome”.',
 t1:'Join the group',t1p:'The testers’ Google Group opens. Tap <b>“Join group”</b>. Use the same Google account as in the Play Store on your phone.',t1b:'Join the group',
 t2:'Become a tester',t2p:'On the test page, tap <b>“Become a tester”</b>. No button? Wait 10–15 minutes after step one and open the page again.',t2b:'Become a tester',
 t3:'Install VivaTalk',t3p:'Google Play opens. Tap <b>“Install”</b>. Use this button: the app does not show up in Play search yet.',t3b:'Install from Google Play',
 dT:'Done. One request',dP:'<b>Please keep VivaTalk for 14 days</b> and study now and then: Google only counts testers who stay to the end. Found a mistake? Write to us from the app: <b>Profile → “Contact the developer”</b>.',
 fT:'If something does not work',bye:'Thank you for helping! FluxoDial',fb:'News on Facebook',pp:'Privacy policy',
 leg:'VivaTalk is not affiliated with any government body or exam provider; the exercises were written for this app. The dictionary is based on FreeDict and WikDict, licensed under CC BY-SA 4.0.'}};
var X={ru:{title:'VivaTalk: учим языки вживую',lang:'Язык',names:{fi:'по-фински',de:'по-немецки',es:'по-испански',fr:'по-французски',bg:'по-болгарски',en:'по-английски'},
  who:function(n){return'Вам отвечают <span>'+n+':</span>'},mean:{fi:'Поликлиника, чем могу помочь?',de:'Добрый день! Чем могу помочь?',es:'Поликлиника, чем могу вам помочь?',fr:'Врачебный кабинет, здравствуйте! Чем могу помочь?',bg:'Здравствуйте! Чем могу вам помочь?',en:'Поликлиника, чем могу помочь?'},
  task:'Ответьте: «Я хочу записаться на приём»',hint:'Нажимайте на слова по порядку. Одно лишнее.',ok:'Верно! Бамбук подрос.',all:'Вы ответили на всех языках!',no:'Почти. Правильно так: ',next:'Следующий язык',again:'Ещё раз',go:'Стать тестировщиком',inst:'Установить',ear:'Послушать'},
 en:{title:'VivaTalk: speak new languages',lang:'Language',names:{fi:'Finnish',de:'German',es:'Spanish',fr:'French',bg:'Bulgarian'},
  who:function(n){return'They answer in <span>'+n+':</span>'},mean:{fi:'Health center, how can I help you?',de:'Hello! What can I do for you?',es:'Health center, how can I help you?',fr:'Doctor’s office, hello! What can I do for you?',bg:'Hello! How can I help you?'},
  task:'Answer: “I would like to make an appointment”',hint:'Tap the words in order. One is extra.',ok:'Correct! The bamboo has grown.',all:'You answered in every language!',no:'Almost. It should be: ',next:'Next language',again:'Try again',go:'Become a tester',inst:'Install',ear:'Listen'}};
var FAQ={ru:[['Пишет «Приложение недоступно»','Чаще всего открыт другой Google-аккаунт. Проверьте значок профиля вверху справа: он должен быть тем же, с которым вы вступили в группу. После вступления иногда нужно подождать 10–15 минут.'],
  ['Не могу найти VivaTalk в поиске Play','До выхода для всех приложение в поиске не показывается. Откройте его кнопкой из третьего шага.'],
  ['Есть ли версия для iPhone?','Пока нет, только для Android 8 и новее.'],
  ['Фразы не звучат или звучат странно','Их озвучивает синтезатор речи вашего телефона. Для нового языка система может предложить загрузить голос: согласитесь, и звук появится.'],
  ['Как выйти из теста?','Откройте страницу из второго шага и выберите выход из программы тестирования, потом удалите приложение.']],
 en:[['It says “App not available”','Usually a different Google account is open. Check the profile icon at the top right: it must be the account you joined the group with. After joining, you may need to wait 10–15 minutes.'],
  ['I cannot find VivaTalk in Play search','The app is hidden from search until it is released to everyone. Open it with the button in step three.'],
  ['Is there an iPhone version?','Not yet, only for Android 8 and newer.'],
  ['Phrases are silent or sound strange','They are spoken by your phone’s text-to-speech engine. For a new language, the system may offer to download a voice: accept it and the sound will work.'],
  ['How do I leave the test?','Open the page from step two and choose to leave the testing program, then uninstall the app.']]};
var els=[].slice.call(document.querySelectorAll('[data-t]'));els.forEach(function(e){T.ru[e.dataset.t]=e.innerHTML});
var cur='fi',got=[],won={},done=false,order;
function keys(){return Object.keys(X[l].names)}
function mix(k){var a=Q[k][2].concat(Q[k][3]),s=[];// порядок постоянный, но не подсказывает ответ
 for(var i=a.length-1;i>=0;i-=2)s.push(i);for(i=a.length-2;i>=0;i-=2)s.push(i);return s.map(function(i){return a[i]})}
function word(w,i,f){var b=document.createElement('button');b.type='button';b.className='w';b.lang=cur;b.textContent=w;b.onclick=function(){f(i)};return b}
function voice(){var s=window.speechSynthesis;if(!s)return null;var c=Q[cur][0].slice(0,2);return s.getVoices().filter(function(v){return v.lang.slice(0,2)==c})[0]||null}
function speak(t){var v=voice();if(!v)return;var u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}
function start(k){cur=k;got=[];done=false;order=mix(k);draw()}
function draw(focus){var x=X[l],q=Q[cur],need=q[2];
 $('stalk').setAttribute('aria-label',x.lang);$('stalk').innerHTML='';keys().forEach(function(k){var b=document.createElement('button');b.type='button';b.innerHTML=k.toUpperCase()+'<i></i>';b.setAttribute('aria-label',x.names[k]);b.setAttribute('aria-pressed',k==cur);if(won[k])b.className='grown';b.onclick=function(){start(k)};$('stalk').appendChild(b)});
 $('who').innerHTML=x.who(x.names[cur]);$('q').textContent=q[1];$('q').lang=cur;$('mean').textContent=x.mean[cur];$('task').textContent=x.task;
 $('ear').hidden=!voice();$('ear').setAttribute('aria-label',x.ear);
 var full=got.length==need.length,ok=full&&got.every(function(i,n){return order[i]==need[n]}),L=$('line'),P=$('pool');
 $('ask').className='ask'+(ok?' ok':'');L.innerHTML='';P.innerHTML='';
 got.forEach(function(i,n){var b=word(order[i],i,function(){if(ok)return;got.splice(n,1);draw()});b.disabled=ok;L.appendChild(b)});
 if(!full)order.forEach(function(w,i){if(got.indexOf(i)<0)P.appendChild(word(w,i,function(){got.push(i);draw(1)}))});
 var s=$('say'),n=$('next');n.hidden=!full;
 if(!full){s.textContent=got.length?'':x.hint}
 else if(ok){if(!done){done=true;won[cur]=1;speak(need.join(' '));return draw(1)}
  var left=keys().filter(function(k){return!won[k]});s.textContent=left.length?x.ok:x.all;n.textContent=left.length?x.next:OPEN?x.inst:x.go;n.onclick=function(){if(left.length)start(left[0]);else $('steps').scrollIntoView()}}
 else{s.textContent=x.no+need.join(' ')+'.';n.textContent=x.again;n.onclick=function(){start(cur)}}
 if(focus){var f=full?n:P.firstChild;if(f)f.focus({preventScroll:true})}
}
$('ear').onclick=function(){speak(Q[cur][1])};
if(window.speechSynthesis&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){$('ear').hidden=!voice()});
function set(n,save){l=n;R.lang=n;document.title=X[n].title;els.forEach(function(e){e.innerHTML=T[n][e.dataset.t]});if(OPEN){$('cta').textContent=X[n].inst;els.forEach(function(e){if(e.dataset.t=='ctaSub')e.textContent=T[n].opP})}
 [].forEach.call(document.querySelectorAll('[data-lang]'),function(b){b.setAttribute('aria-pressed',b.dataset.lang==n)});
 [].forEach.call(document.querySelectorAll('[data-i]'),function(i){i.src=i.dataset.i+'-'+n+'.webp'});
 $('faq').innerHTML=(OPEN?FAQ[n].slice(2,4):FAQ[n]).map(function(q){return'<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join('');
 if(!X[n].names[cur])cur='fi';start(cur);if(save)try{localStorage.setItem('vt-lang',n)}catch(e){}}
[].forEach.call(document.querySelectorAll('[data-lang]'),function(b){b.onclick=function(){set(b.dataset.lang,1)}});
if(OPEN)R.classList.add('isopen');
var ua=navigator.userAgent;if(!OPEN&&/Android/i.test(ua)&&/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|; wv\)/i.test(ua)){R.classList.add('isapp');$('chrome').href='intent://'+location.host+location.pathname+location.search+'#Intent;scheme=https;package=com.android.chrome;end'}
var p=(location.search.match(/[?&]lang=(ru|en)/)||[])[1];if(!p)try{p=localStorage.getItem('vt-lang')}catch(e){}
if(!T[p])p=/^(ru|uk|be|kk)/i.test(navigator.language||'')?'ru':'en';set(p);
