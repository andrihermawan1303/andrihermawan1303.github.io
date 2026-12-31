var root=document.documentElement;
document.querySelector('.tema').onclick=function(){
  var t=root.dataset.tema==='dark'?'light':'dark';
  root.dataset.tema=t;window.name='tema='+t;
  try{localStorage.setItem('tema',t)}catch(e){}
};
var diam=matchMedia('(prefers-reduced-motion: reduce)').matches;

// animasi masuk
if('IntersectionObserver' in window&&!diam){
  var pilih='.masuk,h1,h2,p,footer>div';
  var io=new IntersectionObserver(function(daftar){
    daftar.filter(function(d){return d.isIntersecting}).forEach(function(d,i){
      var el=d.target;io.unobserve(el);
      el.style.transitionDelay=i*0.12+'s';
      el.classList.add('tampil');
      setTimeout(function(){el.classList.remove('muncul','tampil');el.style.transitionDelay=''},700+i*120);
    });
  },{threshold:0.1});
  document.querySelectorAll(pilih).forEach(function(el){
    if(el.parentElement.closest(pilih))return;
    el.classList.add('muncul');io.observe(el);
  });
}

// animasi mengetik
var teks=document.getElementById('teks');
if(teks&&!diam){
  var kursor=document.querySelector('.kursor');
  var daftarSkill=['ERP ESB & Microsoft Excel','ERP (ESB)','Microsoft Excel & Google Sheets','Inventory Management','Warehouse Operations','FIFO & FEFO','Stock Opname','Problem Solving','Team Work','Attention to detail'];
  var n=0;
  function jalan(kata,hapus,lanjut){
    var mulai=null;kursor.classList.remove('kedip');
    requestAnimationFrame(function langkah(t){
      if(mulai===null)mulai=t;
      var p=Math.min((t-mulai)/1500,1),j=Math.round(p*kata.length);
      teks.textContent=kata.slice(0,hapus?kata.length-j:j);
      if(p<1)requestAnimationFrame(langkah);
      else{kursor.classList.add('kedip');setTimeout(lanjut,500)}
    });
  }
  function putar(){
    jalan(daftarSkill[n],true,function(){
      n=(n+1)%daftarSkill.length;
      jalan(daftarSkill[n],false,putar);
    });
  }
  kursor.classList.add('kedip');setTimeout(putar,500);
}

// tandai menu sesuai bagian yang sedang dilihat
var menu=document.querySelectorAll('.menu');
function tandai(){
  var aktif=menu[0];
  menu.forEach(function(a){
    if(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top<160)aktif=a;
  });
  if(innerHeight+scrollY>=document.body.scrollHeight-4)aktif=menu[menu.length-1];
  menu.forEach(function(a){a.classList.toggle('aktif',a===aktif)});
}
addEventListener('scroll',tandai,{passive:true});tandai();
