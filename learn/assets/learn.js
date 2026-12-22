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
