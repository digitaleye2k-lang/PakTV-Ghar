(function(){'use strict';
var KEY='pgh_nav_hidden_v1',b=document.body;
function get(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function set(v){try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}}
var btn=document.createElement('button');btn.type='button';btn.id='navToggle';btn.setAttribute('aria-label','Toggle sidebar');
btn.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>';
function apply(h){b.classList.toggle('nav-hidden',h);btn.setAttribute('aria-expanded',String(!h))}
btn.addEventListener('click',function(){var h=!b.classList.contains('nav-hidden');set(h);apply(h)});
document.body.appendChild(btn);apply(get());
})();
