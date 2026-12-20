
document.addEventListener('click',function(e){
  var b=e.target.closest('.play'); if(!b) return;
  var id=b.getAttribute('data-id'); if(!id) return;
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
  f.setAttribute('title', b.getAttribute('data-title')||'video');
  f.setAttribute('allow','accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture');
  f.setAttribute('allowfullscreen','');
  b.parentNode.replaceChild(f,b);
});
