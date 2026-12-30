/* 시험용: 게시 안 함 */
window.zz=ms=>new Promise(r=>setTimeout(r,ms));
window.SHA='';window.RAW=p=>fetch('https://raw.githubusercontent.com/decoinhome/decoinhome-grant-web/'+SHA+'/'+p).then(r=>r.text());
window.OPEN=async(us,w,h,sc,ap)=>{document.querySelectorAll('.zz').forEach(e=>e.remove());window.FF=[];
if(ap!==0)window.SRC=await RAW('site-home/lux.js');
us.forEach((u,i)=>{let f=document.createElement('iframe');f.className='zz';f.style.cssText='position:fixed;top:0;z-index:2147483640;border:0;background:#fff;transform-origin:0 0;transform:scale('+sc+');left:'+i*Math.round(w*sc+7)+'px;height:'+h+'px;width:'+(w<700&&ap!==0?850:w)+'px';f.src=u+(u.includes('?')?'&':'?')+'z='+Math.random();document.body.append(f);FF.push(f)});
await Promise.all(FF.map(f=>new Promise(r=>f.onload=r)));await zz(9500);
if(ap!==0){FF.forEach(f=>{f.style.width=w+'px';var W=f.contentWindow,d=W.document;W.__lux=0;['dih-lux','dih-lux-g','dih-lux-a'].forEach(k=>{var e=d.getElementById(k);if(e)e.remove()});W.eval(SRC)});await zz(9500)}
FF.forEach(f=>{var d=f.contentDocument,s=d.createElement('style');s.textContent='.lux-rv,.dih-rv,.rv,.fx{opacity:1!important;transform:none!important;transition:none!important}iframe.lux-v{display:none!important}';d.head.append(s);
d.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')});await zz(1500);
return FF.map(f=>f.contentWindow.location.pathname+' '+f.contentDocument.documentElement.scrollWidth+'x'+f.contentDocument.documentElement.scrollHeight).join(' | ')};
window.ROW=async(y,step)=>{for(var k=0;k<2;k++){FF.forEach((f,i)=>f.contentWindow.scrollTo(0,y+i*step));await zz(700)}return y}
