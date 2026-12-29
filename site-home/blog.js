/* 데코인홈 블로그 글 카드 (12/29). 메인은 시공 사례 칸 안, 지역 화면은 블로그 시공 후기 칸 앞. 순서는 대표님이 정하신 순위 */
(function(){
var B='https://blog.naver.com/',I='https://decoinhome.github.io/decoinhome-grant-web/site-img/';
var P=[
['c1','decoinhomekr/224534162922','양산 · 34평','금호리첸시아','전동 커튼, 콤비 블라인드'],
['c2','tenyearswar/224522976539','창원 성주 · 40평','유니온빌리지','커튼'],
['c3','firstchul2/224532718989','진주 금산 · 단독주택','송백 힐링타운','커튼'],
['c4','decoinhome_jinju/224532910466','창원 상남 · 64평','힐스테이트 센트럴','콤비 블라인드, 암막 커튼'],
['c5','tenyearswar/224522939575','창원 대상 · 41평','힐스테이트 더퍼스트','커튼'],
['c6','decoinhome_jinju/224532946032','진주 동진로','푸른빌','거실, 침실 커튼'],
['c7','decoinhome/224530638554','창원 상남 · 79평','아크로타워','커튼, 블라인드'],
['c10','decoinhome_busan/224466269142','부산 화명 · 32평','경남아너스빌','화이트 우드 블라인드'],
['c9','decoinhome_busan/224466273737','부산 명지 · 45평','삼정그린코아 더베스트','거실 커튼, 주방 블라인드'],
['j1','tenyearswar/224490096139','진주 가좌 · 40평','풍경채','거실 쉬폰 커튼'],
['j2','tenyearswar/224452194862','진주 정촌 · 33평','대경파미르','거실 쉬폰 커튼'],
['j3','tenyearswar/224452194862','진주 정촌 · 33평','대경파미르','거실 쉬폰 커튼']];
var p=location.pathname.replace(/\/+$/,''),H=[0,8,3,1,window.DIHJ||9],M={'':H,'/index':H,'/home':H,'/changwon-curtain-blind':[4,3,1,6],'/jinju-curtain-blind':[9,11,2,5],'/busan-curtain-blind':[8,7],'/yangsan-curtain-blind':[0]}[p];
if(!M||document.getElementById('dih-bp'))return;
var main=M===H,z=M.length>1,o=M,room=window.DIHBP==='b';
var c='#dih-bp{font-family:"Noto Sans KR",sans-serif;color:#1e2124;text-align:left}#dih-bp *{box-sizing:border-box;word-break:keep-all;letter-spacing:normal}'
+'#dih-bp.m{margin:72px 0 0}#dih-bp.r{background:#fff;padding:88px 20px 72px}#dih-bp .x{max-width:1051px;margin:auto}#dih-bp.m .x{max-width:none}'
+'#dih-bp h3{font:400 34px/1.4 "Noto Serif KR",serif;margin:0 0 30px;padding:0;color:#1e2124}'
+'#dih-bp .g{display:grid;grid-template-columns:repeat(4,1fr);gap:36px 22px}#dih-bp .g.n2,#dih-bp .g.n1{grid-template-columns:repeat(2,1fr)}'
+'#dih-bp a{display:block;text-decoration:none;color:#1e2124;min-width:0}#dih-bp img{display:block;width:100%;height:auto!important;max-width:100%;aspect-ratio:4/3;object-fit:cover}'
+'#dih-bp .g.n1 a{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:0 44px;align-items:center}'
+'#dih-bp small{display:block;font-size:16px;line-height:1.5;color:#1b5f75;margin-top:16px}#dih-bp b{display:block;font:500 23px/1.4 "Noto Serif KR",serif;margin-top:3px}'
+'#dih-bp em{display:block;font-style:normal;font-size:17px;line-height:1.55;color:#55585c;margin-top:4px}#dih-bp i{display:inline-block;font-style:normal;font-weight:700;font-size:17px;line-height:1.5;color:#1b5f75;border-bottom:1px solid #1b5f75;margin-top:10px}'
+'@media(max-width:1000px){#dih-bp .g{grid-template-columns:1fr 1fr}}'
+'@media(max-width:700px){#dih-bp.m{margin-top:56px}#dih-bp.r{padding:64px 20px 48px}#dih-bp h3{font-size:27px;margin-bottom:14px}#dih-bp .g,#dih-bp .g.n2,#dih-bp .g.n1{grid-template-columns:1fr;gap:0;border-top:1px solid #d9dada}#dih-bp a,#dih-bp .g.n1 a{display:grid;grid-template-columns:128px 1fr;gap:0 16px;align-items:center;padding:18px 0;border-bottom:1px solid #d9dada}#dih-bp img{aspect-ratio:1}#dih-bp small{margin-top:0}#dih-bp b{font-size:20.5px}#dih-bp i{margin-top:6px}}'
+'#dih-bp .z{display:grid;grid-template-columns:1fr 1fr;gap:44px 28px}#dih-bp .z img{aspect-ratio:3/2}#dih-bp .z .s img{aspect-ratio:4/3}#dih-bp .z b{font-size:27px}#dih-bp .z .s{display:grid;grid-template-columns:200px 1fr;gap:0 24px;align-items:center;border-top:1px solid #d9dada;padding-top:28px}#dih-bp .z .s small{margin-top:0}#dih-bp .z .s b{font-size:23px}'
+'@media(min-width:701px){#dih-bp .z.n5{grid-template-columns:repeat(6,1fr)}#dih-bp .z.n5 a{grid-column:span 3}#dih-bp .z.n5 .s{grid-column:span 2;display:block;border:0;padding:0}#dih-bp .z.n5 .s small{margin-top:16px}}'
+'@media(max-width:1000px){#dih-bp .z:not(.n5) .s{grid-template-columns:140px 1fr;gap:0 18px}}'
+'@media(max-width:700px){#dih-bp h3{margin-bottom:22px}#dih-bp .z{grid-template-columns:1fr;gap:0}#dih-bp .z a{display:block;border:0;padding:0 0 36px}#dih-bp .z a img{aspect-ratio:4/3}#dih-bp .z a small{margin-top:14px}#dih-bp .z a b{font-size:24px}#dih-bp .z .s{display:grid;grid-template-columns:128px 1fr;gap:0 16px;border-top:1px solid #d9dada;padding:18px 0}#dih-bp .z .s img{aspect-ratio:1}#dih-bp .z .s small{margin-top:0}#dih-bp .z .s b{font-size:20.5px}}'
+'@media(max-width:374px){#dih-bp a,#dih-bp .g.n1 a{grid-template-columns:104px 1fr;gap:0 14px}}';
function go(){
if(document.getElementById('dih-bp'))return;
var at=main?document.querySelector('.dih-pf .dih-pf__blog'):document.getElementById('blog-reviews');if(!at)return;
var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
var d=document.createElement(main?'div':'section');d.id='dih-bp';d.className=main?'m':'r';
d.innerHTML='<div class="x"><h3>블로그로 자세히 보는 시공 이야기</h3><div class="'+(z?'z':'g')+' n'+M.length+'">'+o.map(function(k,n){var a=P[k];return '<a'+(z&&n>1?' class="s"':'')+' href="'+B+a[1]+'" target="_blank" rel="noopener"><img src="'+I+(room&&(k===1||k===2)?a[0].replace('c','d'):a[0])+'.jpg" alt="'+a[3]+' '+a[4]+'" loading="lazy" width="720" height="540"><span><small>'+a[2]+'</small><b>'+a[3]+'</b><em>'+a[4]+'</em><i>블로그에서 보기</i></span></a>'}).join('')+'</div></div>';
at.parentNode.insertBefore(d,at)}
go();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);
})();
