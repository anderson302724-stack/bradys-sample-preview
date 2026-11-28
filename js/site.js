(function(){
 // mobile nav
 var t=document.querySelector('.menu-toggle'),n=document.getElementById('nav');
 if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
 // open now (America/Chicago)
 var s=document.getElementById('open-status');
 if(s){try{
  var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var d=p.find(function(x){return x.type==='weekday'}).value,h=+p.find(function(x){return x.type==='hour'}).value%24,m=+p.find(function(x){return x.type==='minute'}).value;
  var mins=h*60+m,close=(d==='Sun'?20:21)*60,open=11*60;
  s.textContent=(mins>=open&&mins<close)?'Open now. Today until '+(d==='Sun'?'8':'9')+' PM.':'Closed right now. Hours: Mon to Sat 11 AM to 9 PM, Sun 11 AM to 8 PM.';
 }catch(e){}}
 // expand all
 var b=document.getElementById('expand-all');
 if(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';document.querySelectorAll('.msec').forEach(function(d){d.open=on});b.setAttribute('aria-pressed',on);b.textContent=on?'Collapse all':'Expand all';});}
 // order demo
 var items=document.querySelectorAll('.oi');
 if(items.length){
  var cart={},list=document.getElementById('cart-list'),sub=document.getElementById('subtotal'),place=document.getElementById('place'),done=document.getElementById('done');
  function money(v){return '$'+v.toFixed(2)}
  function render(){
   var keys=Object.keys(cart).filter(function(k){return cart[k].q>0}),tot=0;
   list.innerHTML='';
   if(!keys.length){list.innerHTML='<li class="empty">Your cart is empty. Add something tasty.</li>';}
   keys.forEach(function(k){var c=cart[k];tot+=c.q*c.p;var li=document.createElement('li');li.innerHTML='<span></span><span></span>';li.children[0].textContent=c.q+' × '+k;li.children[1].textContent=money(c.q*c.p);list.appendChild(li);});
   sub.textContent=money(tot);place.disabled=!keys.length;
   items.forEach(function(li){var c=cart[li.dataset.name];li.querySelector('.q-val').textContent=c?c.q:0;});
  }
  items.forEach(function(li){
   var n=li.dataset.name,p=+li.dataset.price;
   li.querySelector('.q-plus').addEventListener('click',function(){cart[n]=cart[n]||{q:0,p:p};cart[n].q++;render();});
   li.querySelector('.q-minus').addEventListener('click',function(){if(cart[n]&&cart[n].q>0){cart[n].q--;render();}});
  });
  document.querySelectorAll('input[name=mode]').forEach(function(r){r.addEventListener('change',function(){document.getElementById('mode-badge').textContent=r.value;});});
  place.addEventListener('click',function(){done.hidden=false;done.focus();place.disabled=true;});
  document.getElementById('reset').addEventListener('click',function(){cart={};done.hidden=true;render();});
  render();
 }
})();
