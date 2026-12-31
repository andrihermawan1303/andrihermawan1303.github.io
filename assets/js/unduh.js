// Di halaman artifact, unduhan lewat fitur downloads; di hosting biasa, anchor bekerja sendiri.
(async function(){
  var d=window.claude&&await window.claude.use('downloads');
  if(!d)return;
  var pesan=document.querySelector('.pesan');
  document.querySelectorAll('a.unduh').forEach(function(a){
    a.addEventListener('click',async function(e){
      e.preventDefault();pesan.textContent='';
      try{
        var r=await fetch(a.getAttribute('href'));
        if(!r.ok)throw new Error(r.status);
        await d.save({filename:a.getAttribute('download'),data:await r.blob()});
      }catch(err){pesan.textContent='File belum terunduh. Silakan coba lagi.'}
    });
  });
})();
