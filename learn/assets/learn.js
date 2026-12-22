/* brand header + favicon */
(function(){try{
 if(!document.querySelector('link[rel~="icon"]')){var l=document.createElement('link');l.rel='icon';l.type='image/svg+xml';l.href='/favicon.svg';document.head.appendChild(l);var a=document.createElement('link');a.rel='apple-touch-icon';a.href='/apple-touch-icon.png';document.head.appendChild(a);}
 document.querySelectorAll('a.brand').forEach(function(b){
  b.style.cssText='display:inline-flex;align-items:center;gap:10px;text-decoration:none;letter-spacing:0';
  b.innerHTML='<img src="/logo-mark.svg" alt="" width="34" height="34" style="display:block;border-radius:9px"><span style="display:flex;flex-direction:column;line-height:1.15"><span style="font-size:17px;font-weight:800;color:#fff;letter-spacing:-.2px">Campus Recruitment <span style="color:#FBBF24">Mastery</span></span><span style="font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#BBDEFB">Free Learning Material</span></span>';
  b.setAttribute('aria-label','Campus Recruitment Mastery home');});
}catch(e){}})();
(function(){
function jug(cap,fill,max,label){var W=64,H=Math.max(40,cap/max*150),pad=26,w=W,svgH=H+pad+14;
 var f=fill/cap*H;
 return '<svg width="'+(w+8)+'" height="'+svgH+'" viewBox="0 0 '+(w+8)+' '+svgH+'" role="img" aria-label="'+label+': '+fill+' of '+cap+' litres">'+
 '<rect x="4" y="'+(pad)+'" width="'+w+'" height="'+H+'" rx="8" fill="#F1F5FB" stroke="#94A3B8" stroke-width="2"/>'+
 (fill>0?'<rect x="6" y="'+(pad+H-f+1)+'" width="'+(w-4)+'" height="'+Math.max(0,f-2)+'" rx="6" fill="#60A5FA"/>':'')+
 '<text x="'+(4+w/2)+'" y="'+(pad+H/2+5)+'" text-anchor="middle" font-size="16" font-weight="800" fill="#0B1B3A">'+(fill>0?fill:'')+'</text>'+
 '<text x="'+(4+w/2)+'" y="16" text-anchor="middle" font-size="12.5" fill="#5B6B8C">'+cap+' L jug</text></svg>';}
document.querySelectorAll('.jugs[data-caps]').forEach(function(el){
 var caps=el.dataset.caps.split(',').map(Number),st=el.dataset.state.split(',').map(Number),m=Math.max.apply(null,caps);
 el.innerHTML=caps.map(function(c,i){return jug(c,st[i],m,c+' L jug')}).join('');});

/* shuffle options when the correct one is listed first (keeps lettered options A-D unchanged) */
document.querySelectorAll('.q').forEach(function(q){
 var box=q.querySelector('.opts'); if(!box) return;
 var bs=[].slice.call(box.querySelectorAll('button')); if(bs.length<2) return;
 var ans=q.dataset.answer;
 if(bs.every(function(b){return /^[A-E1-5]$/.test(b.dataset.v)})) return;
 if(bs[0].dataset.v!==ans) return;
 var str=(q.textContent||'')+ans,h=2166136261;
 for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
 function rnd(){h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296;}
 var a=bs.slice();
 for(var j=a.length-1;j>0;j--){var k=Math.floor(rnd()*(j+1));var t=a[j];a[j]=a[k];a[k]=t;}
 a.forEach(function(b){box.appendChild(b);});
});

document.querySelectorAll('.q').forEach(function(q){
 var ans=q.dataset.answer,sol=q.querySelector('.sol');
 q.querySelectorAll('.opts button').forEach(function(b){b.addEventListener('click',function(){
  q.querySelectorAll('.opts button').forEach(function(x){x.disabled=true;if(x.dataset.v===ans)x.classList.add('ok')});
  if(b.dataset.v!==ans)b.classList.add('no');sol.classList.add('show');});});});
})();

/* quick links: header + page end */
(function(){try{
 var ht=document.querySelector('.header-top');
 if(ht&&!ht.querySelector('.crm-nav')){var n=document.createElement('nav');n.className='crm-nav';n.style.cssText='display:flex;gap:14px;font-size:13px;font-weight:600;flex-basis:100%;order:3;margin-top:2px';
  n.innerHTML='<a href="/" style="color:#fff;text-decoration:none;background:rgba(255,255,255,.14);padding:5px 12px;border-radius:999px">&#8962; Home</a><a href="/learn/" style="color:#fff;text-decoration:none;background:rgba(255,255,255,.14);padding:5px 12px;border-radius:999px">Free Learning</a><a href="/about" style="color:#BBDEFB;text-decoration:none;padding:5px 4px">About</a>';
  ht.appendChild(n);}
 if(!document.querySelector('.crm-foot')){var f=document.createElement('div');f.className='crm-foot';f.style.cssText='text-align:center;padding:26px 16px 34px;font-size:14px;color:#5B6B8C';
  f.innerHTML='<a href="/" style="color:#1A237E;font-weight:700;text-decoration:none">&#8962; Home</a> &nbsp;&middot;&nbsp; <a href="/learn/" style="color:#1A237E;font-weight:700;text-decoration:none">Free Learning</a> &nbsp;&middot;&nbsp; <a href="/about" style="color:#1A237E;font-weight:700;text-decoration:none">About</a><div style="margin-top:8px;font-size:12px">&copy; Campus Recruitment Mastery &middot; Independent practice material</div>';
  document.body.appendChild(f);}
}catch(e){}})();
