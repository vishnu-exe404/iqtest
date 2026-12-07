console.log('abc')
document.getElementById('seconds-value').innerHTML=localStorage.getItem('sec');
document.getElementById('minutess-value').innerHTML=localStorage.getItem('min');
document.getElementById('score').innerHTML=localStorage.getItem('score');
(function(){var to=Math.round(parseFloat(localStorage.getItem('score')||0)/15.5*100),el=document.getElementById('percent');
if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches){el.innerHTML=to+'%';return;}
var t0=performance.now();function f(t){var p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);el.innerHTML=Math.round(to*e)+'%';if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);})();
