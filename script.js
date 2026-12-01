(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,r){ return (r||document).querySelector(s); }, $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  /* split headings into words */
  function splitNode(node,c){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(p){
          if(!p) return;
          if(/^\s+$/.test(p)){ frag.appendChild(document.createTextNode(' ')); return; }
          var w=document.createElement('span'); w.className='w'; var wi=document.createElement('span'); wi.className='wi'; wi.style.setProperty('--i',c.i++); wi.textContent=p; w.appendChild(wi); frag.appendChild(w);
        });
        node.replaceChild(frag,n);
      } else if(n.nodeType===1){ splitNode(n,c); }
    });
  }
  $$('[data-split]').forEach(function(el){ splitNode(el,{i:0}); });
  $$('[data-stagger]').forEach(function(p){ Array.prototype.slice.call(p.children).forEach(function(c,i){ c.classList.add('reveal'); c.style.setProperty('--d',(i*0.09)+'s'); }); });
  $$('[data-stagger-tags]').forEach(function(p){ p.classList.add('reveal'); Array.prototype.slice.call(p.children).forEach(function(c,i){ c.style.transitionDelay=(i*0.05)+'s'; }); });

  /* reveal on scroll */
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){
    if(e.isIntersecting){ var t=e.target; t.classList.add('in'); io.unobserve(t);
      if(t.classList.contains('hov')||t.classList.contains('ecard')){ setTimeout(function(){ t.classList.add('settled'); },1500); } }
  }); },{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  $$('.reveal,[data-split],.entry').forEach(function(el){ io.observe(el); });

  /* header + active link */
  var nav=$('#nav');
  function onScroll(){ nav.classList.toggle('scrolled',window.scrollY>24); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var secs=['home','about','projects','skills','journey','events','contact'].map(function(id){ return document.getElementById(id); });
  var aio=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var id=e.target.id; $$('#links a').forEach(function(a){ a.classList.toggle('active',a.getAttribute('data-s')===id); }); } }); },{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){ if(s) aio.observe(s); });

  /* hero pointer parallax + magnetic buttons (desktop only) */
  var art=$('#art'), hero=$('#home');
  if(!reduce && window.matchMedia('(pointer:fine)').matches){
    hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; art.style.translate=(x*-18)+'px '+(y*-14)+'px'; });
    hero.addEventListener('pointerleave',function(){ art.style.translate=''; });
    $$('.thumb,.bigthumb').forEach(function(t){
      t.addEventListener('pointermove',function(e){ var r=t.getBoundingClientRect(); var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height; t.style.transform='perspective(1000px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*7)+'deg)'; });
      t.addEventListener('pointerleave',function(){ t.style.transform=''; });
    });
    $$('.btn').forEach(function(b){
      b.addEventListener('pointermove',function(e){ var r=b.getBoundingClientRect(); b.style.translate=((e.clientX-r.left-r.width/2)*.12)+'px '+((e.clientY-r.top-r.height/2)*.18)+'px'; });
      b.addEventListener('pointerleave',function(){ b.style.translate=''; });
    });
  }

  /* mobile menu */
  var burger=$('#burger'), menu=$('#menu');
  function setMenu(o){ burger.classList.toggle('open',o); menu.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); menu.setAttribute('aria-hidden',!o); document.body.style.overflow=o?'hidden':''; }
  burger.addEventListener('click',function(){ setMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });

  /* contact form -> mailto */
  $('#form').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#fn').value.trim(), m=$('#fe').value.trim(), msg=$('#fm').value.trim(); var btn=$('#send');
    if(!n||!m||!msg){ btn.textContent='Please fill in all fields'; setTimeout(function(){ btn.textContent='Send Message'; },2000); return; }
    var body='Hi Suleman,\n\n'+msg+'\n\n— '+n+' ('+m+')';
    window.location.href='mailto:sulemanshahzad.live@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(body);
    btn.textContent='Opening your email app…'; setTimeout(function(){ btn.textContent='Send Message'; },2600);
  });

  /* routing: main page vs case study (plain #name hashes) */
  var main=$('#main'), cs=$('#case');
  function route(first){
    var h=location.hash.replace('#','');
    if(h==='codebase-chat'){
      main.hidden=true; cs.hidden=false; cs.classList.remove('view-in'); void cs.offsetWidth; cs.classList.add('view-in'); window.scrollTo(0,0);
      $$('#links a').forEach(function(a){ a.classList.remove('active'); });
    } else {
      var was=!cs.hidden; cs.hidden=true; main.hidden=false;
      if(was){ main.classList.remove('view-in'); void main.offsetWidth; main.classList.add('view-in'); }
      var el=h&&document.getElementById(h);
      if(el){ setTimeout(function(){ el.scrollIntoView({behavior:(was||first)?'auto':'smooth'}); },was?30:0); }
      else if(was||!first){ window.scrollTo(0,0); }
    }
    setTimeout(onScroll,60);
  }
  window.addEventListener('hashchange',function(){ route(false); });
  route(true);

  /* start hero intro once fonts are ready */
  var started=false;
  function start(){ if(started) return; started=true; document.body.classList.add('ready'); }
  if(reduce){ start(); } else if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(function(){ setTimeout(start,120); }); setTimeout(start,2200); } else { window.addEventListener('load',function(){ setTimeout(start,120); }); }
})();
