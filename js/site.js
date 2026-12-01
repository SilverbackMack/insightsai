(function(){
  var bar = document.getElementById('bar');
  function edge(){ bar.classList.toggle('edge', scrollY > 10); }
  addEventListener('scroll', edge, {passive:true}); edge();

  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.up').forEach(function(n){ io.observe(n); });

  // close the mobile menu after picking a link on the same page
  var menu = document.querySelector('.menu');
  if(menu) menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ menu.open = false; }); });
})();
