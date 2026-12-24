/* 데코인홈 상담 챗봇: 단추를 누를 때만 bot.js를 불러온다. 대화 내용은 서버로 보내지 않는다. */
(function(){'use strict';
if(window.__dihq||/^\/(en|zh|ja|vi|ru|th|uz)(\/|$)/.test(location.pathname)||/\/admin/.test(location.pathname)||window.top!==window.self)return;window.__dihq=1;
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,''),VER='99fd5e11',KA='http://pf.kakao.com/_HJYxkb/chat';
var ICON=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.500v8a2.500 2.500 0 0 1-2.500 2.500H12l-4.500 3.800V17h-2A2.500 2.500 0 0 1 3 14.500v-8A2.500 2.500 0 0 1 5.500 4z"/><path d="M9.900 8.600a2.150 2.150 0 1 1 3.100 1.950c-.7.35-1 .75-1 1.450"/><circle cx="12" cy="14.200" r=".55" fill="currentColor"/></svg>`,X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var bot=null,timer=0,tipT=0,loading=null,root,host,btns=[],bads=[],tipEl,last=null,hist=[],from='';
function $(i){return root.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function ev(n,p){try{if(typeof window.gtag==='function')window.gtag('event',n,Object.assign({chat_page:location.pathname},p||{}))}catch(e){}}
var mem={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function keep(){try{sessionStorage.setItem('dihq_h',JSON.stringify(hist.slice(-20)))}catch(e){}}
try{hist=JSON.parse(sessionStorage.getItem('dihq_h')||'[]')}catch(e){}
function on(){var d=new Date(),m=((d.getUTCHours()+9)%24)*60+d.getUTCMinutes();return m<600||m>=1140?0:m>=750&&m<810?2:1}
/* 질문 주제만 센다. 손님이 쓴 글은 보내지 않는다 */
var TOP=[['unknown',/^(unknown|confused)$/],['complaint',/^(c_|motor_fix|other_fix|order_status)/],['price',/^(price|budget|discount|small|fee|visitfee|cheapest|office_price|quote|biz|remove_cost)/],['as',/^as_/],['pay',/^(pay|receipt|contract)/],['case',/^(danji|gal|trust|same|see_real)/],['visit',/^(measure|meas_|home_time|hsched|visit|book|store|where_me|near_ask|park|area|hours|arrive|lead|movein|due|install|showroom|holiday|resched)/],['work',/^(drill|nohole|no_box|rail|length|len|remove|relocate|repair|high|box|hole|pipe|gyp|furn|dust_job)/],['care',/^(wash|dry|steam|wipe|clean|cycle|spin|bleach)/],['person',/^(person|callback|bot|privacy)/],['talk',/^(hi|thanks|bye|ack|chat|offtopic|wrong|ask|hold)/]];
function topic(id){for(var i=0;i<TOP.length;i++)if(TOP[i][1].test(id||''))return TOP[i][0];return 'product'}
function load(){if(window.DecoBot)return Promise.resolve();if(loading)return loading;return loading=new Promise(function(ok,no){var s=document.createElement('script');s.src=BASE+'bot.js?v='+VER;s.onload=function(){window.DecoBot?ok():no()};s.onerror=no;document.head.appendChild(s)}).catch(function(e){loading=null;throw e})}
var START=[['가격 알아보기','커튼 가격이 궁금해요'],['추천받기','뭐가 좋은지 추천해 주세요'],['우리 아파트 후기','우리 아파트도 해 보셨어요?'],['고장·불편','블라인드가 고장났어요']];
function chips(L){var c=el('div','c');L.forEach(function(z){var b=el('button','',z[0]);b.type='button';b.onclick=function(){send(z[0],z[1],z[2])};c.append(b)});$('log').append(c)}
function summary(){return '[홈페이지 챗봇에서 이어서 문의드려요]\n'+hist.slice(-8).map(function(h){return '- '+(h.x||h.t)}).join('\n')}
function copy(t){var ok=function(){return 1},old=function(){var a=el('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(a);a.select();a.setSelectionRange(0,t.length);var r=0;try{r=document.execCommand('copy')}catch(e){}a.remove();return r};if(old())return;try{navigator.clipboard.writeText(t).then(ok,function(){})}catch(e){}}
function kakao(e){if(!hist.length){ev('chatbot_to_kakao');return}e.preventDefault();var o=root.querySelector('.cp');if(o)o.remove();
 var d=el('div','cp');d.append(el('b','','물어보신 내용을 카카오톡으로 가져가세요'),el('div','','아래 단추를 누르면 내용이 복사되고 카카오톡이 열려요. 채팅창을 길게 눌러 ‘붙여넣기’ 하시면 처음부터 다시 설명하지 않으셔도 돼요.'),el('pre','',summary()));
 var a=el('a','k','복사하고 카카오톡 열기');a.href=KA;a.target='_blank';a.rel='noopener';a.onclick=function(){copy(summary());ev('chatbot_to_kakao');a.textContent='복사했어요. 카카오톡에서 붙여 넣어 주세요'};d.append(a);$('log').append(d);d.scrollIntoView({block:'end'});a.focus({preventScroll:true})}
function show(r,quiet){var log=$('log'),m=el('div','m b',r.text);log.append(m);
 if(r.links){var l=el('div','l');r.links.forEach(function(x){var a=el('a','');a.href=x.url;a.target='_blank';a.rel='noopener';a.append(el('small','','데코인홈 블로그'),x.label);a.onclick=function(){ev('chatbot_blog_click')};l.append(a)});log.append(l)}
 if(r.human){var w=el('div','two'),t=el('a','t','전화 1566-2143'),k=el('a','k','카카오채널');t.href='tel:1566-2143';t.onclick=function(){ev('chatbot_to_phone')};k.href=KA;k.target='_blank';k.rel='noopener';k.onclick=kakao;w.append.apply(w,r.first==='tel'?[t,k]:[k,t]);log.append(w)}
 if(quiet)return;if(r.chips&&r.chips.length)chips(r.chips.map(function(x){return[x.label,x.say,x.id]}));
 log.scrollTop=m.offsetTop-log.offsetTop-60;if($('app').hidden){bads.forEach(function(b){b.hidden=false});tip('답이 도착했어요',1)}}
function ask(h){var r;try{r=h.id?bot.answer(h.id):bot.say(h.x||h.t)}catch(e){}return r||{id:'unknown',text:'질문을 조금 더 적어 주세요.',chips:[]}}
function send(text,say,id){if(timer||!bot)return;var log=$('log');log.querySelectorAll('.c button').forEach(function(b){b.disabled=true});var o=root.querySelector('.cp');if(o)o.remove();log.append(el('div','m u',text));var w=el('div','m b w','답을 찾고 있어요');log.append(w);log.scrollTop=1e6;
 var h={t:text,x:say&&say!==text?say:'',id:id||''};timer=setTimeout(function(){timer=0;w.remove();var r=ask(h);hist.push(h);keep();var t=topic(r.id);ev('chatbot_question',{chat_topic:t});ev('chat_q_'+t);show(r)},350)}
function start(fresh){clearTimeout(timer);timer=0;bot=new window.DecoBot.Bot();if(fresh){hist=[];keep()}var log=$('log');log.replaceChildren(el('div','m b','안녕하세요, 데코인홈이에요. 저는 자동으로 답하는 상담 도우미예요. 가격, 제품, 시공 무엇이든 물어보세요. 아파트 이름을 적으시면 시공 글도 찾아 드려요.'));
 if(hist.length){hist.forEach(function(h){log.append(el('div','m u',h.t));show(ask(h),1)});log.scrollTop=1e6}else chips(START)}
function fit(){var v=window.visualViewport,a=root&&$('app');if(!a||a.hidden)return;if(!v||innerWidth>=768){a.style.height=a.style.bottom='';return}var k=innerHeight-v.height-v.offsetTop;if(k>80){a.style.bottom=k+'px';a.style.height=(v.height-8)+'px'}else a.style.height=a.style.bottom=''}
function build(){host=el('div');host.id='dihq-host';root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+`:host{all:initial;color-scheme:light}*{box-sizing:border-box;min-width:0}.r{--ink:#231815;--blue:#1B5F75;--cream:#F5EEDD;--beige:#CAAA78;color:var(--ink);font:16px/1.6 "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:anywhere;text-align:left;letter-spacing:0}button,input{font:inherit;color:inherit;margin:0}[hidden]{display:none!important}:focus-visible{outline:3px solid var(--beige);outline-offset:2px}.dq-x{background:none;border:0;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;color:inherit;flex:none;padding:0}.dq-x svg{width:20px;height:20px}
.dq-dim{position:fixed;inset:0;background:#0006;z-index:2147483000}
#app{position:fixed;left:0;right:0;bottom:0;height:86vh;height:86dvh;display:flex;flex-direction:column;background:#fff;border-radius:18px 18px 0 0;overflow:hidden;z-index:2147483001}
header{background:var(--blue);color:#fff;padding:8px 6px 8px 16px;display:flex;align-items:center;gap:4px}header div{flex:1}
header b{font-size:18px;line-height:1.3;display:block}header p{margin:0;font-size:13.5px}#re{background:none;border:0;color:#fff;min-height:44px;padding:0 10px;font-size:14px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
#log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;background:#FBF8F1;overscroll-behavior:contain}
.m{max-width:90%;padding:11px 15px;border-radius:16px;white-space:pre-line}
.b{align-self:flex-start;background:#fff;border:1px solid #E7DDC8;border-bottom-left-radius:4px}.u{align-self:flex-end;background:var(--blue);color:#fff;border-bottom-right-radius:4px}
.w{color:#6d655b}.c{display:flex;flex-wrap:wrap;gap:8px}
.c button{background:#fff;border:1px solid var(--blue);color:var(--blue);border-radius:22px;min-height:44px;padding:0 16px;font-size:15px;font-weight:500;cursor:pointer}.c button:disabled{border-color:#CFC7B6;color:#6d655b;cursor:default}
.l{display:flex;flex-direction:column;gap:8px}.l a{background:#fff;border:1px solid var(--beige);border-radius:12px;padding:11px 14px;color:var(--ink);text-decoration:none;font-size:15px;line-height:1.45}.l a small{display:block;color:var(--blue);font-weight:700;font-size:13px}
.two{display:flex;gap:8px}.two a{flex:1;display:grid;place-items:center;min-height:48px;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px}
.t{background:var(--blue);color:#fff}.k{background:#FEE500;color:#191600}
form{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid #E7DDC8;background:#fff}
form input{flex:1;min-height:48px;border:1px solid #A99F8D;border-radius:12px;padding:0 14px;font-size:16px;background:#fff}form button{background:var(--blue);color:#fff;border:0;border-radius:12px;min-height:48px;padding:0 18px;font-weight:700;cursor:pointer}
.cp{background:#fff;border:1px solid var(--beige);border-radius:14px;padding:14px 15px;font-size:15px}.cp pre{font:inherit;font-size:14px;white-space:pre-wrap;margin:8px 0 12px;padding:10px 12px;background:#F5EEDD;border-radius:8px;max-height:150px;overflow:auto}.cp a{display:grid;place-items:center;min-height:48px;border-radius:10px;text-decoration:none;font-weight:700}
@media(min-width:768px){.dq-dim{display:none}#app{left:auto;right:28px;bottom:28px;width:400px;height:min(660px,calc(100vh - 56px));border-radius:18px;box-shadow:0 12px 40px #0004}}
`+'</style><div class="r"><div class="dq-dim" id="dim" hidden></div><section id="app" role="dialog" aria-label="데코인홈 상담 도우미" hidden><header><div><b>데코인홈 상담 도우미</b><p id="st"></p></div><button id="re" type="button">처음으로</button><button class="dq-x" id="cl" type="button" aria-label="닫기">'+X+'</button></header><div id="log" role="log" aria-live="polite"></div><form id="f"><input id="q" autocomplete="off" maxlength="200" placeholder="예: 34평 거실 커튼 얼마예요?" aria-label="질문 쓰기"><button>보내기</button></form></section></div>';document.body.append(host);
 $('cl').onclick=$('dim').onclick=close;$('re').onclick=function(){if(window.DecoBot)start(1)};
 root.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')close()});
 $('f').onsubmit=function(e){e.preventDefault();var q=$('q'),t=q.value.trim();if(!t||timer||!bot)return;q.value='';send(t)};
 if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}}
function clock(){$('st').textContent=['상담 시간 매일 10시~19시','지금 상담 시간이에요','점심시간이에요 (1시 30분까지)'][on()]}
function open(e){if(!root)build();from=e&&e.currentTarget&&btns.indexOf(e.currentTarget)>=0?e.currentTarget:btns[0];clock();$('app').hidden=false;$('dim').hidden=false;if(innerWidth<768)document.documentElement.style.overflow='hidden';bads.forEach(function(b){b.hidden=true});hideTip();btns.forEach(function(b){b.setAttribute('aria-expanded','true')});mem.set('dihq_seen',Date.now());ev('chatbot_open');fit();
 if(bot){if(innerWidth>=768)$('q').focus();return}$('log').replaceChildren(el('div','m b w','상담 도우미를 불러오고 있어요. 잠시만요.'));
 load().then(function(){if(!bot)start();if(innerWidth>=768)$('q').focus()},function(){$('log').replaceChildren();show({text:'지금은 불러오지 못했어요. 전화나 카카오채널로 물어보시면 바로 도와드려요.',human:true})})}
function close(){$('app').hidden=true;$('dim').hidden=true;document.documentElement.style.overflow='';btns.forEach(function(b){b.setAttribute('aria-expanded','false')});if(from&&from.focus)from.focus({preventScroll:true})}
function hideTip(){clearTimeout(tipT);if(tipEl)tipEl.hidden=true}
function tip(t,stay){if(!tipEl){tipEl=el('div','dihq-t');var a=el('button'),b=el('button');a.type=b.type='button';b.innerHTML=X;b.setAttribute('aria-label','안내 끄기');a.onclick=open;b.onclick=function(){hideTip();mem.set('dihq_seen',Date.now())};tipEl.append(a,b);document.body.append(tipEl)}
 tipEl.firstChild.textContent=t;tipEl.hidden=false;var p=btns.filter(function(b){return b.offsetParent!==null||b.getClientRects().length})[0];if(innerWidth>=768&&p){tipEl.style.bottom=(innerHeight-p.getBoundingClientRect().top+10)+'px'}else tipEl.style.bottom='';clearTimeout(tipT);if(!stay)tipT=setTimeout(hideTip,8000)}
function mk(c){var b=el('button',c);b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.innerHTML='<span class="dihq-i">'+ICON+'<span class="dihq-n" hidden>1</span></span><span>바로 질문</span>';b.onclick=open;b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')load().catch(function(){})});btns.push(b);bads.push(b.querySelector('.dihq-n'));return b}
function place(){var m=document.querySelector('.dihx-mb'),f=document.querySelector('.dihx-fb');if(m&&!m.querySelector('.dihq-m')){var b=mk('dihq-m'),a=m.querySelector('a[href^="tel:"]');a?a.after(b):m.prepend(b);m.classList.add('dihq-on')}if(f&&!f.querySelector('.dihq-p'))f.prepend(mk('dihq-p'));return m&&f}
function init(){var s=el('style');s.id='dihq-css';s.textContent=`.dihq-m,.dihq-p{all:unset;box-sizing:border-box;cursor:pointer;font-family:"Noto Sans KR",sans-serif;background:#F5EEDD!important;color:#231815!important;position:relative}
.dihq-m{flex:1 1 0;min-height:52px;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:12.5px;font-weight:700;line-height:1.2;white-space:nowrap}
.dihq-p{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border:1px solid #1B5F75;font-size:16px;font-weight:700;box-shadow:0 8px 20px rgba(0,0,0,.12);white-space:nowrap}
.dihq-p:hover{background:#fff!important}.dihq-m:focus-visible,.dihq-p:focus-visible{outline:3px solid #CAAA78;outline-offset:-3px}
.dihq-i{position:relative;color:#1B5F75;height:23px;display:block}.dihq-i svg{width:23px;height:23px;display:block}.dihq-n{position:absolute;top:-6px;right:-10px;background:#C8351F;color:#fff;font-size:11px;font-weight:700;min-width:17px;height:17px;line-height:17px;border-radius:9px;text-align:center}.dihq-n[hidden]{display:none!important}
.dihx-mb.dihq-on a{flex:1 1 0!important;white-space:nowrap}.dihx-mb.dihq-on a.m{flex:1.55 1 0!important}
.dihq-t{position:fixed;z-index:10000;left:12px;bottom:calc(66px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;background:#fff;color:#231815;border:1px solid #1B5F75;border-radius:12px;box-shadow:0 5px 18px #0003;font:14px/1.35 "Noto Sans KR",sans-serif;max-width:calc(100vw - 24px)}.dihq-t[hidden]{display:none!important}
.dihq-t button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;display:flex;align-items:center}.dihq-t button:first-child{padding:6px 0 6px 14px}.dihq-t button:last-child{width:44px;justify-content:center}.dihq-t svg{width:18px;height:18px}.dihq-t button:focus-visible{outline:3px solid #CAAA78}
html.dihu-typing .dihq-t{display:none!important}
@media(min-width:992px){body:has(.dih-cu) .dihq-p{display:none}}
@media(min-width:768px){.dihq-t{left:auto;right:28px;bottom:auto;top:auto;font-size:15px}}
@media print{.dihq-m,.dihq-p,.dihq-t{display:none!important}}`;document.head.append(s);var n=0,iv=setInterval(function(){if(place()&&n>3||++n>40)clearInterval(iv)},250);place();
 setTimeout(function(){if((!root||$('app').hidden)&&btns.length&&!(Date.now()-(+mem.get('dihq_seen')||0)<30*864e5)&&!document.documentElement.classList.contains('dihu-typing')){tip('가격이 궁금하세요? 바로 물어보세요');mem.set('dihq_seen',Date.now())}},10000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
