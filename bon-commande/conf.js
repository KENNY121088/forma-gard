/* FG-CONFETTIS : deux cadeaux (bleu 4 fois, rouge 12 fois), confettis à l'ouverture */
(function(){var m=document.getElementById('fg-choix');if(!m)return;var a12=m.querySelector('a.fgk'),a150=m.querySelector('a.op.v150');
if(a12&&a150&&!m.querySelector('.fgk.fgv-bleu')&&!matchMedia('(max-width:820px)').matches){var b=a12.cloneNode(true);b.classList.add('fgv-bleu','fgk-bleu-pc');b.setAttribute('href',a150.getAttribute('href'));
 var put=function(q,v){var e=b.querySelector(q);if(e)e.innerHTML=v};put('.fgk-badge','Offre de Noël · en 4 fois');put('.fgk-price','150&nbsp;€');put('.fgk-desc','En 4 fois sans frais : 4 × 37,50&nbsp;€. Trois modules s\'ouvrent à chaque paiement.');
 a150.style.display='none';a150.parentNode.insertBefore(b,a150);
 var st=document.createElement('style');st.textContent="#fg-choix .fgk.fgk-bleu-pc .fgk-box{background:radial-gradient(circle at 22% 18%,rgba(255,235,194,.12) 0%,transparent 40%),linear-gradient(160deg,#1b3a63,#0e2442 60%,#071427)!important}#fg-choix .fgk.fgk-bleu-pc .fgk-bar{background:linear-gradient(90deg,#071427 0%,#16325c 24%,#1b3a63 50%,#16325c 76%,#071427 100%)!important}";document.head.appendChild(st);}
if(!document.body.animate)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cols=['#f0d27a','#e2bd62','#ffffff','#c4b99a','#a3263a','#234f40'];
m.querySelectorAll('a.fgk').forEach(function(g){var busy=false;
function boom(){if(busy)return;busy=true;setTimeout(function(){busy=false},900);
 var R=g.getBoundingClientRect(),w=R.width;for(var i=0;i<50;i++){var s=document.createElement('span');s.className='fgv-conf';var sz=7+Math.random()*6;
 s.style.cssText='position:fixed;z-index:10050;pointer-events:none;display:block;visibility:visible;left:'+(R.left+w*(0.3+Math.random()*0.4))+'px;top:'+(R.top+56)+'px;width:'+sz+'px;height:'+(sz*(Math.random()<.5?1:1.8))+'px;border-radius:'+(Math.random()<.4?'50%':'2px')+';background:'+cols[i%cols.length];
 document.body.appendChild(s);var a=-Math.PI/2+(Math.random()-.5)*2.2,v=110+Math.random()*120,dx=Math.cos(a)*v,dy=Math.sin(a)*v;
 s.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) rotate('+(Math.random()*540)+'deg)',opacity:1,offset:.88},{transform:'translate('+(dx*1.25)+'px,'+(dy+90)+'px) rotate('+(Math.random()*900)+'deg)',opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=(function(e){return function(){e.remove()}})(s);}}
g.addEventListener('mouseenter',function(){setTimeout(boom,180)});});})();
