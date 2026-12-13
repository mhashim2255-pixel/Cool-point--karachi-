(function(){
var s=document.createElement('section');
s.style.cssText='padding:24px 16px;max-width:900px;margin:0 auto';
var h='<h2>Tasveerein</h2><div style="columns:2 160px;column-gap:10px">';
for(var i=1;i<=9;i++)h+='<img src="kaam'+i+'.jpg" alt="AC aur appliance service" loading="lazy" style="width:100%;display:block;margin-bottom:10px;border-radius:10px">';
s.innerHTML=h+'</div>';
var t=[].find.call(document.querySelectorAll('h2'),function(x){return x.textContent.trim()==='Ghar par service'});
var at=t&&(t.closest('section')||t);
if(at)at.parentNode.insertBefore(s,at);else document.body.appendChild(s);
})();
(function(){
var h=document.querySelector('h1');if(!h)return;
var b=h.closest('header,section')||h.parentElement;
var c=getComputedStyle(h).color.match(/\d+/g).map(Number);
var o=(c[0]+c[1]+c[2])/3>140?'rgba(15,42,58,.72)':'rgba(255,255,255,.78)';
b.style.backgroundImage='linear-gradient('+o+','+o+'),url(kaam8.jpg)';
b.style.backgroundSize='cover';
b.style.backgroundPosition='center';
})();
(function(){
var m={'AC service':9,'AC fitting':5,'AC dismounting':1,'AC mounting and dismounting':1,'AC repair':7,
'Gas charging, 1 ton':6,'Gas charging, 1.5 ton':6,'Gas charging, 2 ton':6,'Inverter card repair':4,
'Fridge service':6,'Washing machine service':2};
[].forEach.call(document.querySelectorAll('body *'),function(e){
var n=m[e.textContent.trim()];
if(!n||e.children.length)return;
var i=new Image();i.src='kaam'+n+'.jpg';i.alt=e.textContent.trim();
i.style.cssText='display:block;width:100%;height:130px;object-fit:cover;border-radius:10px;margin-bottom:8px';
e.insertBefore(i,e.firstChild);
});
})();
