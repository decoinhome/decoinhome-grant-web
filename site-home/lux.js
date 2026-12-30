/* 대표님이 고르신 화면(2026-12-29 밤). 휴대폰은 전 색감에 맨 아래 줄만 오렌지(12/30 09:39), PC 첫 화면 시티세븐 영상, 메뉴 Price, 움직임, 전동 영상 두 개.
   homepage-mockup/final-1225/게시-1229b/build.py로 만듦. 되돌리려면 add1.js의 lux.js 줄을 지우기 */
(function(){
if(window.__lux)return;window.__lux=1;
var H=document.documentElement,I='https://decoinhome.github.io/decoinhome-grant-web/site-img/',C=".lux-rv{opacity:0!important;transform:translateY(24px)!important}.lux-rv.lux-in{opacity:1!important;transform:none!important;transition:opacity .75s ease,transform .75s ease!important}.lux-po,.lux-v{position:absolute;top:50%;left:50%;border:0;transform:translate(-50%,-50%);pointer-events:none;max-width:none!important;width:max(130.5vw,1860px)!important;height:auto;aspect-ratio:16/9}.lux-po{background:center/cover;width:max(100vw,1360px)!important}.lux-v{opacity:0;transition:opacity 1s}.dih-mv{position:relative;overflow:hidden;line-height:0;aspect-ratio:4/3}.lux-c{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity 1s}.lux-c.on{opacity:1}.dih-mv.dih-mv .lux-c>img{position:static!important;transform:none!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;object-fit:cover!important;margin:0!important}.lux-c iframe{position:absolute;border:0;left:50%;transform:translate(-50%,-50%);pointer-events:none;max-width:none!important;opacity:0;transition:opacity .8s}.dih-mv.dih-mv .lux-c>span{position:absolute;left:0;bottom:0;background:rgba(40,34,28,.62)!important;color:#fff!important;font-size:14px!important;line-height:1.4!important;padding:6px 11px!important;margin:0!important;border:0!important;width:auto!important;letter-spacing:0!important}@media(max-width:700px){.dihG .dih-mv{aspect-ratio:4/4.6;display:grid;grid-template-rows:1fr 1fr;gap:4px}.dihG .lux-c{position:relative;opacity:1;min-height:0}html:not(.dihG) .dih-mv{aspect-ratio:1}html:not(.dihG) .lux-c>span{display:none}}",G="@media(max-width:700px){html.dihG:not(#_):not(#_) .dihx-mb{background:#fff!important;border-top:1px solid #cbbba6!important;box-shadow:none!important}html.dihG:not(#_):not(#_) .dihx-mb a{background:transparent!important;color:#1f1712!important;border:0!important;font-weight:400!important;text-shadow:none!important}html.dihG:not(#_):not(#_) .dihx-mb a.m{background:#b4480f!important;color:#fff!important}html.dihG:not(#_):not(#_) .dihx-mb a.k:before{content:\"\";display:inline-block;width:8px;height:8px;border-radius:50%;background:#f5d400;margin-right:7px;vertical-align:1px}html.dihG:not(#_):not(#_) #dih-situ .dq-s8{display:flex!important;overflow-x:auto!important;gap:12px!important;margin:34px -20px 0 0!important;border:0!important;scrollbar-width:none!important;scroll-snap-type:x proximity!important}html.dihG:not(#_):not(#_) #dih-situ .dq-s8::-webkit-scrollbar{display:none}html.dihG:not(#_):not(#_) #dih-situ .dq-s8>.dq-si{display:block!important;flex:0 0 288px!important;border:0!important;padding:0!important;scroll-snap-align:start!important}html.dihG:not(#_):not(#_) #dih-situ .dq-s8 .dq-si>img{width:100%!important;height:auto!important;aspect-ratio:4/4.6!important;object-fit:cover!important;margin:0 0 20px!important}html.dihG:not(#_):not(#_) #dih-situ .dih-mv{margin:0 0 20px!important}html.dihG:not(#_):not(#_) #dih-bp .z{display:grid!important;grid-template-columns:1fr 1fr!important;gap:34px 12px!important}html.dihG:not(#_):not(#_) #dih-bp .z a,html.dihG:not(#_):not(#_) #dih-bp .z a.s{display:block!important;grid-column:auto!important;padding:0!important;border:0!important}html.dihG:not(#_):not(#_) #dih-bp .z a:nth-child(5){grid-column:1/-1!important}html.dihG:not(#_):not(#_) #dih-bp .z a img{aspect-ratio:1!important;width:100%!important}html.dihG:not(#_):not(#_) #dih-bp .z a:nth-child(5) img{aspect-ratio:4/3!important}html.dihG:not(#_):not(#_) #dih-bp .z a small{margin-top:14px!important;font-size:15px!important}html.dihG:not(#_):not(#_) #dih-bp .z a b{font-size:18px!important}html.dihG:not(#_):not(#_) #dih-bp .z a em,html.dihG:not(#_):not(#_) #dih-bp .z a i{font-size:15px!important}}";
var p=location.pathname.replace(/\/+$/,''),fo=/^\/(en|zh|ja|vi|ru|th|uz)$/.test(p),ph=matchMedia('(max-width:700px)'),pc=matchMedia('(min-width:1000px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver;
if(/^\/admin/.test(p))return;
function css(t,i){var s=document.createElement('style');s.id=i;s.textContent=t;document.head.appendChild(s)}
css(C,'dih-lux');
/* 언어별 얇은 고딕: 태국어와 중국어 간체는 프리텐다드에 글자가 없어 Noto Sans */
var L0=fo?p.slice(1):'ko',PT=({ja:'"Pretendard JP Variable",',zh:'"Noto Sans SC",',th:'"Pretendard Variable","Noto Sans Thai",'}[L0]||'"Pretendard Variable",')+'"Noto Sans KR",sans-serif',KE=L0==='th'||L0==='vi'||L0==='zh'||L0==='ja'?0:1;
H.classList.add('dihA');H.style.setProperty('--pt',PT);css("html.dihA:not(#_):not(#_) body *:not(header):not(header *):not([class*=btm]):not([class*=btl]):not([class*=bts]):not([class*=icon]):not([class*=fa-]):not(svg *){font-family:var(--ff,var(--pt))!important}html.dihA b,html.dihA strong,html.dihA h4{font-weight:500}html.dihA h1,html.dihA h2,html.dihA h3{font-weight:400}html.dihG:not(#_):not(#_) .dih-hero__title,html.dihG:not(#_):not(#_) .dih-hero__title *{--ff:\"Noto Serif KR\",serif!important;font-weight:400!important;letter-spacing:-.02em!important}html.dihA:not(#_):not(#_) .dihx-cta{background:#b4480f!important;color:#fff!important;font-family:var(--pt)!important;font-weight:500!important}html.dihG:not(#_):not(#_) :is(h2,h2 *){--ff:\"Noto Serif KR\",serif!important;font-weight:400!important;letter-spacing:-.02em!important}html.dihG:not(#_):not(#_) :is(.dih-h2,#dih-faq-title,.dih-ct__t,.dq h2,#dih-situ h2,#dih-price h2,#dih-ty h2,#dih-bp h2,#dih-bp h3){font-size:42px!important;line-height:1.4!important}html.dihG:not(#_):not(#_) #dih-situ h2+*{margin-top:18px!important}html.dihA:not(#_):not(#_) :is(.dih-ck,.lt3,.dih-aw__chip,.dih-ck__btn){border-radius:0!important}html.dihA:not(#_):not(#_) :is(.dih-sr__ph,.dih-pf__ph,.dih-nw__ph,.dih-st__ph){background-color:transparent!important}html.dihA:not(#_):not(#_) .lt3__st:not(.on) *{color:#74695f!important}html.dihA:not(#_):not(#_) .dih-hero__btn--solid{background:#b4480f!important;border-color:#b4480f!important;color:#fff!important;-webkit-text-fill-color:#fff!important}html.dihA:not(#_):not(#_) :is(.dih-eyebrow,.dq-eb,.eb,.dih-ck__eb,.dih-faq__eyebrow){font-size:13px!important;letter-spacing:.14em!important;color:#654f3d!important;font-weight:500!important}@media(max-width:700px){html.dihG:not(#_):not(#_) :is(.dih-h2,#dih-faq-title,.dih-ct__t,.dq h2,#dih-situ h2,#dih-price h2,#dih-ty h2,#dih-bp h2,#dih-bp h3){font-size:28px!important;line-height:1.45!important}html.dihG:not(#_):not(#_) :is(.dih-pf__card:last-child:nth-child(odd)){grid-column:1/-1!important}html.dihG:not(#_):not(#_) :is(.dih-h2,.dih-eyebrow,.dih-lead,#dih-faq-title,.dih-faq__eyebrow){text-align:left!important}html.dihG:not(#_):not(#_) :is(.dih-story__foot,.dih-st__head,.dih-st__info,.dih-cl__head,.dih-aw__sum,.dih-promise__s){text-align:left!important}html.dihG:not(#_):not(#_) .dih-cl__head{padding-left:20px!important;padding-right:20px!important}html.dihG:not(#_):not(#_) .dih-aw__tabs,html.dihG:not(#_):not(#_) .dih-aw__chips{justify-content:flex-start!important}}@media(max-width:700px){html.dihA:not(#_):not(#_) .dihx-mb{background:#fff!important;border-top:1px solid #cbbba6!important;box-shadow:none!important}html.dihA:not(#_):not(#_) .dihx-mb a{background:transparent!important;color:#1f1712!important;border:0!important;font-weight:400!important;text-shadow:none!important}html.dihA:not(#_):not(#_) .dihx-mb a.m{background:#b4480f!important;color:#fff!important}html.dihA:not(#_):not(#_) .dihx-mb a.k:before{content:\"\";display:inline-block;width:8px;height:8px;border-radius:50%;background:#f5d400;margin-right:7px;vertical-align:1px}}",'dih-lux-a');
if(!fo){H.classList.add('dihG');css(G,'dih-lux-g')}
function all(q,r){return [].slice.call((r||document).querySelectorAll(q))}
function yt(v,q){return 'https://www.youtube.com/embed/'+v+'?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&fs=0&iv_load_policy=3&'+q}
/* 유튜브 단추와 제목은 처음 틀거나 되감은 뒤 3초쯤 보임. 그래서 되감은 영상은 4초 동안 숨겨 두고(사진이 보임) 그 뒤에 나타냄.
   L: [{f,s,e,r}] 틀, 시작 초, 끝 초, 빠르기. alt면 하나씩 번갈아, 아니면 따로 */
function film(L,alt){
var act=-1,dead=0,W=4000;
L.forEach(function(p){p.ok=0;p.sk=0;p.c=-1;p.on=0});
function say(p,o){try{p.f.contentWindow.postMessage(JSON.stringify(o),'*')}catch(e){}}
function cmd(p,n,a){say(p,{event:'command',func:n,args:a||[]})}
function vis(p,v){if(p.on!==v){p.on=v;p.f.style.transitionDelay=v?'0s':'.6s';p.f.style.opacity=v}}
function back(p){p.sk=Date.now();p.c=-1;cmd(p,'seekTo',[p.s,true])}
function ready(p){return p.sk&&Date.now()-p.sk>W&&p.c>=0&&p.c<p.e-1.5}
var n=0,hs=setInterval(function(){if(dead)return clearInterval(hs);L.forEach(function(p,i){if(!p.ok)say(p,{event:'listening',id:'lux'+i})});if(++n>80||L.every(function(p){return p.ok}))clearInterval(hs)},500);
function msg(e){var p=L.filter(function(x){return x.f.contentWindow===e.source})[0],d;if(!p)return;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(_){return}if(!d)return;
if(!p.ok){p.ok=1;cmd(p,'unloadModule',['captions'])}
var c=d.info;if(!c)return;if(c.duration&&!p.d){p.d=c.duration;p.e=Math.min(p.e,p.d-.7)}if(c.playerState===0&&!p.on)back(p);c=c.currentTime;if(typeof c!=='number')return;
if(p.sk&&p.c<0&&c>p.s+3&&Date.now()-p.sk<2000)return;
p.c=c;if(!p.sk&&c>p.s+.1){p.sk=Date.now();if(p.r)cmd(p,'setPlaybackRate',[p.r])}
var i=L.indexOf(p),o=alt&&L[1-i];
if(p.on){if(alt&&!o.pre&&(p.e-c)/(p.r||1)<=5){o.pre=1;back(o)}
if(c>=p.e-.9){if(alt&&ready(o)){act=1-i;o.pre=0;vis(o,1);vis(p,0)}else if(c>=p.e-.3){vis(p,0);act=-1;if(alt)o.pre=0;setTimeout(function(){back(p)},900)}}}
else if(c>=p.e)back(p);
else if(ready(p)&&(!alt||act<0)){act=i;p.pre=0;vis(p,1)}}
window.addEventListener('message',msg);
return function(){dead=1;window.removeEventListener('message',msg)}}
/* PC 첫 화면: 시티세븐 21~28초 안방, 0~6초 거실을 번갈아 */
function hero(){
var h=document.querySelector('.dih-hero');if(!h||h.__lux||!pc.matches)return;h.__lux=1;
all('.dih-hero__video',h).forEach(function(f){f.remove()});
var dim=h.querySelector('.dih-hero__dim'),po=document.createElement('div');po.className='lux-po';po.style.backgroundImage='url('+I+'hero-pc.jpg)';h.insertBefore(po,dim);
if(calm)return;
film([[18,27.7,.75],[0,5.9,.65]].map(function(s){var f=document.createElement('iframe');f.className='lux-v';f.title='데코인홈 시공 영상';f.allow='autoplay; encrypted-media';f.tabIndex=-1;f.src=yt('3mYYxvycjDE','enablejsapi=1&start='+s[0]);h.insertBefore(f,dim);return {f:f,s:s[0],e:s[1],r:s[2]}}),1)}
/* 메뉴에 Price */
function menu(){all('.viewport-nav.desktop').forEach(function(v){all('li',v).forEach(function(li){
var n=li.querySelector('.plain_name');if(!n||n.textContent.trim()!=='Service'||li.querySelector('li')||li.nextElementSibling&&li.nextElementSibling.classList.contains('lux-m'))return;
var c=li.cloneNode(true);c.classList.add('lux-m');c.classList.remove('active','on','use_sub_name');c.removeAttribute('id');all('[id]',c).forEach(function(x){x.removeAttribute('id')});c.querySelector('.plain_name').textContent='Price';
all('a',c).forEach(function(a){a.setAttribute('href',fo?p+'?view=price':'/price');a.removeAttribute('onclick');a.classList.remove('active')});all('.active',c).forEach(function(x){x.classList.remove('active')});
if(p==='/price'){}li.parentNode.insertBefore(c,li.nextSibling)})})}
/* 넓은 거실, 전동: 거실 커튼과 사무실 블라인드가 소리 없이 여닫힘. 휴대폰은 위아래 두 칸, PC는 번갈아 */
var N={ko:['거실 커튼','사무실 블라인드'],en:['Living room curtains','Office blinds'],zh:['客厅窗帘','办公室百叶帘'],ja:['リビングのカーテン','オフィスのブラインド'],vi:['Rèm phòng khách','Mành văn phòng'],ru:['Шторы в гостиной','Жалюзи в офисе'],th:['ม่านห้องนั่งเล่น','มู่ลี่สำนักงาน'],uz:['Mehmonxona pardasi','Ofis jalyuzisi']}[fo?p.slice(1):'ko'];
function motor(){all('#dih-situ .dq-s8 a[href$="#motor"],#dih-g .dq-s8 a[href$="#motor"]').forEach(function(a){
var c=a.closest('.dq-s8>div'),im=c&&c.querySelector('img');if(!im||c.querySelector('.dih-mv'))return;
var b=document.createElement('div');b.className='dih-mv';im.parentNode.insertBefore(b,im);im.remove();
var V=[['mu6LrLNEsm0','motor.jpg',1.24,50],['_sPLlyw3hC4','motor-b.jpg',1.3,58]].map(function(v,i){var d=document.createElement('div');d.className='lux-c'+(i?'':' on');d.innerHTML='<img src="'+I+v[1]+'" alt="'+N[i]+'" loading="lazy" width="720" height="405"><span>'+N[i]+'</span>';b.appendChild(d);return {d:d,v:v}});
if(calm)return;var stop=null;
new IntersectionObserver(function(e){var on=e[e.length-1].isIntersecting;
if(on&&!stop){var L=V.map(function(x){var f=document.createElement('iframe'),w=Math.max(x.d.offsetWidth,x.d.offsetHeight*16/9)*x.v[2];f.title=x.d.querySelector('img').alt;f.allow='autoplay; encrypted-media';f.tabIndex=-1;f.src=yt(x.v[0],'enablejsapi=1');
f.style.cssText='top:'+x.v[3]+'%;width:'+w+'px;height:'+w*9/16+'px';x.d.insertBefore(f,x.d.lastChild);return {f:f,s:0,e:18}});
if(ph.matches&&!fo)stop=L.map(function(p){return film([p])});
else{var q=film(L,1),k=setInterval(function(){V.forEach(function(x,i){if(L[i].on)V.forEach(function(y,m){y.d.classList.toggle('on',m===i)})})},200);stop=[q,function(){clearInterval(k)}]}}
else if(!on&&stop){stop.forEach(function(q){q()});stop=null;V.forEach(function(x){var f=x.d.querySelector('iframe');if(f)f.remove()})}},{threshold:.35}).observe(b)})}
/* 움직임: 화면에 들어올 때 천천히 떠오름, 금액은 세어 올라감 */
var Q='.dq h1,.dq h2,.dq h3,.dq .dq-ld,.dq .dq-s8>div,.dq .dq-big>div,.dq .dq-rw,.dq .dq-ct,.dq .dq-tb>div,.dih-k h2,.dih-k h3,.dih-k .ld,.dih-k .g>div,#dih-bp h3,#dih-bp a,.dih-faq__item,.dih-ck2,.lt3__st,.dih-pf__card,.dih-st__card,.dih-promise__card,.dih-nw__c,.dih-aw__card,.dih-clg__t,.sv-faq__it,.dih-fx h3,.dih-fx dl,.dih-fx ul,#dih-g h2,#dih-g .card,#dih-g .st article,#dih-g dl.fq>*,#dih-rg h2,#dih-rg .card,#dih-rg .fq>div,#dih-rg .st>li,.dhp .card,.dhp .rgl li,.rf-card',io;
function cnt(e){var m=/^([^\d]*)(\d[\d,.]*)(.*)$/.exec(e.textContent);if(!m||/[.]/.test(m[2])&&!/^\d{1,3}(\.\d{3})+$/.test(m[2]))return;var o=e.textContent,to=+m[2].replace(/[^\d]/g,''),s=(/[.,]/.exec(m[2])||[''])[0],t0;if(!to)return;
function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1500),v=Math.round(to*(1-Math.pow(1-k,3)));if(to>=100000)v=Math.round(v/10000)*10000;if(k<1){e.textContent=m[1]+(s?(''+v).replace(/\B(?=(\d{3})+$)/g,s):v)+m[3];requestAnimationFrame(f)}else e.textContent=o}
e.style.display='inline-block';e.style.minWidth=e.offsetWidth+'px';e.style.textAlign='right';requestAnimationFrame(f)}
function show(e,d){e.style.transitionDelay=d+'ms';e.classList.add('lux-in');setTimeout(function(){e.classList.remove('lux-rv','lux-in');e.style.transitionDelay=''},950+d);all('.dq-big strong i',e.parentNode===null?e:e).forEach(cnt)}
function move(){if(calm)return;io=io||new IntersectionObserver(function(en){var k=0;en.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);show(x.target,Math.min(k++,4)*90)})},{rootMargin:'0px 0px -8% 0px',threshold:.01});
all(Q).forEach(function(e){if(e.__lx||e.closest('.dih-rv,.rv,.fx,.lux-rv,.dih-cu *')||/dih-rv|\brv\b|\bfx\b/.test(e.className))return;e.__lx=1;var r=e.getBoundingClientRect();if(!r.height||r.top<innerHeight)return;e.classList.add('lux-rv');io.observe(e)})}
/* 끝까지 안 보이는 칸이 없게 */
window.addEventListener('beforeprint',function(){all('.lux-rv').forEach(function(e){e.classList.remove('lux-rv')})});
function words(){if(p==='/Service')all('.sv-care__it p').forEach(function(e){if(e.textContent.indexOf('이사하실 때도 기존 커튼·블라인드를')===0)e.textContent='데코인홈에서 맞추신 커튼·블라인드를 새 집에서 쓸 수 있는지 확인해 드립니다.'})}
/* 휴대폰 한국어: 남색을 먹색으로, 작은 제목과 링크는 오렌지로 */
var INK='#2b2522',ACC='#b4480f',NV={'#1b5f75':0,'27,95,117':0,'#269ebf':0,'38,158,191':0,'22,78,96':0,'22,35,63':0,'14,22,40':0,'191,224,234':'224,214,202','143,195,211':'224,214,202','201,214,220':'220,211,200'};
var NR=/#1b5f75|#269ebf|(27, ?95, ?117|38, ?158, ?191|22, ?78, ?96|22, ?35, ?63|14, ?22, ?40|191, ?224, ?234|143, ?195, ?211|201, ?214, ?220)/gi;
function fixs(st){for(var i=0,a=[].slice.call(st),fill=/27, 95, 117|1b5f75/i.test(st.getPropertyValue('background-color'));i<a.length;i++){var k=a[i],v=st.getPropertyValue(k);if(v.search(NR)<0)continue;var c=(k==='color'||k==='--acc'||/^text-decoration/.test(k)||(k==='border-bottom-color'&&!fill));st.setProperty(k,v.replace(NR,function(m){var n=NV[m.toLowerCase().replace(/ /g,'')];return m.charAt(0)==='#'?(c?ACC:INK):(n||(c?'180,72,15':'43,37,34'))}),st.getPropertyPriority(k))}}
/* 얇은 고딕(대표님 12/30 10:26 "얇은고딕해"): 명조 제목은 프리텐다드 300, 굵은 글씨는 500까지. 되돌리기는 face() 부르는 두 곳과 g2.css.py의 글씨체 줄을 지우기 */
function face(st,inl){var f=st.getPropertyValue('font-family'),w=st.getPropertyValue('font-weight');
if(/Serif (KR|SC|JP|Thai)|Cormorant|Playfair|Myeongjo|Batang|var\(--hf/i.test(f)){st.setProperty('--ff',f,'important');st.setProperty('font-weight','400','important');if(L0==='ko')st.setProperty('letter-spacing','-.02em','important')}
else{if(f&&!/--ff|--pt|inherit|icon|btm|FontAwesome/i.test(f))st.setProperty('--ff',PT,'important');if(inl&&f&&st.getPropertyPriority('font-family')&&!/--ff|--pt|Pretendard|icon|btm|FontAwesome/i.test(f))st.setProperty('font-family',PT,'important');if(w==='bold'||+w>=600)st.setProperty('font-weight','500',st.getPropertyPriority('font-weight'))}}
function rules(l){for(var i=0;i<l.length;i++){if(l[i].style&&l[i].type===1){fixs(l[i].style);face(l[i].style)}if(l[i].cssRules&&l[i].cssRules.length)rules(l[i].cssRules)}}
/* 화면 전체를 한 가지 규칙으로: 오렌지는 상담 단추에만, 링크는 먹색 밑줄, 바탕은 흰색과 따뜻한 흰색 둘, 모서리는 각지게, 작은 글씨는 15px부터 */
var WARM={'rgb(245, 244, 242)':1,'rgb(231, 229, 225)':1,'rgb(238, 243, 245)':1,'rgb(246, 241, 231)':1},INKR='rgb(43, 37, 34)',ACCR='rgb(180, 72, 15)';
function lum(c){var m=/(\d+), (\d+), (\d+)/.exec(c);return m?(m[1]*.3+m[2]*.59+m[3]*.11):255}
function tone(){all('body *').forEach(function(e){if(e.closest('header,.dihx-mb,.dihx-fb,svg,iframe,script,style'))return;
var c=getComputedStyle(e),t=e.style,own=0;for(var n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.data.trim()){own=1;break}
var bg=c.backgroundColor,z=parseFloat(c.fontSize),set=function(k,v){t.setProperty(k,v,'important')},btn=/^(A|BUTTON)$/.test(e.tagName);
if(WARM[bg])set('background-color','#f7f4ee');
if(bg===INKR&&btn&&/ContactUs/i.test(e.getAttribute('href')||'')&&!/3분/.test(e.textContent)){set('background-color',ACC);set('border-color',ACC);set('color','#fff');set('-webkit-text-fill-color','#fff');bg=ACCR}
if(btn&&bg===INKR){set('border-color',INK);if(lum(c.color)<140){set('color','#fff');all('*',e).forEach(function(x){x.style.setProperty('color','#fff','important')})}}
if(btn&&bg===ACCR&&lum(c.color)<200){set('color','#fff');all('*',e).forEach(function(x){x.style.setProperty('color','#fff','important')})}
if(btn&&bg!==INKR&&bg!==ACCR&&parseFloat(c.borderTopWidth)&&(c.borderBottomColor===ACCR||c.borderTopColor===INKR))set('border-color',INK);
else if(c.borderBottomColor===ACCR&&parseFloat(c.borderBottomWidth)&&bg!==ACCR)set('border-bottom-color',INK);
if(btn&&parseFloat(c.borderTopLeftRadius)>2&&parseFloat(c.borderTopLeftRadius)<900&&e.offsetWidth>70)set('border-radius','0');
if(!own)return;
if(c.color===ACCR&&bg!==ACCR)set('color',e.closest('a,button,summary')&&!/^[A-Z .&·\d]+$/.test(e.textContent.trim())&&!/meta|tg\b|tag/.test(e.className)?INK:'#654f3d');
if(z<23.5&&!/^H[12]$/.test(e.tagName)&&/Serif|Cormorant/.test(c.fontFamily.split(',')[0]))set('--ff',PT);
if(z<15&&!e.closest('footer,.footer,.footer-section,.lt3__st')&&/[^\x00-\x7f·–→]/.test(e.textContent)&&getComputedStyle(e).display!=='none')set('font-size','15px')})}
function ink(){if(!document.getElementById('dih-pt'))(L0==='zh'?['https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500&display=swap']:['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable'+(L0==='ja'?'-jp':'')+'-dynamic-subset.min.css'].concat(L0==='th'?['https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@300;400;500&display=swap']:[])).forEach(function(h,i){var l=document.createElement('link');if(!i)l.id='dih-pt';l.rel='stylesheet';l.href=h;document.head.appendChild(l)});[].forEach.call(document.styleSheets,function(s){try{var r=s.cssRules;if(s.dhN!==r.length){rules(r);s.dhN=r.length}}catch(e){}});all('[style]').forEach(function(e){if(e.closest('header'))return;fixs(e.style);face(e.style,1)});tone()}
function go(){ink();words();hero();menu();motor();move()}
go();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);window.addEventListener('load',go);[700,1800,4000,7500].forEach(function(t){setTimeout(go,t)});
})();
