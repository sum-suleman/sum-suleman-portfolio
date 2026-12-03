const FORM_ENDPOINT = "";
const FORM_ACCESS_KEY = ""; // Required only when using the Web3Forms endpoint.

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
  menu.inert=true;
  function setMenu(open,restoreFocus){
    burger.classList.toggle('open',open);
    menu.classList.toggle('open',open);
    burger.setAttribute('aria-expanded',String(open));
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
    menu.setAttribute('aria-hidden',String(!open));
    menu.inert=!open;
    document.body.style.overflow=open?'hidden':'';
    if(open){ var firstLink=menu.querySelector('a[href]'); if(firstLink) firstLink.focus(); }
    else if(restoreFocus!==false){ burger.focus(); }
  }
  burger.addEventListener('click',function(){ setMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
  document.addEventListener('keydown',function(e){
    if(!menu.classList.contains('open')) return;
    if(e.key==='Escape'){ e.preventDefault(); setMenu(false); return; }
    if(e.key!=='Tab') return;
    var focusable=Array.prototype.slice.call(menu.querySelectorAll('a[href],button:not(:disabled),[tabindex]:not([tabindex="-1"])')).filter(function(el){ return !el.hidden; });
    if(!focusable.length) return;
    var first=focusable[0], last=focusable[focusable.length-1];
    if(e.shiftKey && (document.activeElement===first || !menu.contains(document.activeElement))){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && (document.activeElement===last || !menu.contains(document.activeElement))){ e.preventDefault(); first.focus(); }
  });

  /* Contact form: provider endpoint when configured, otherwise mailto. */
  var form=$('#form'), status=$('#form-status'), fallback=$('#form-fallback'), send=$('#send');
  function showFormMessage(message,isError){ status.textContent=message; status.classList.toggle('error',!!isError); fallback.hidden=!isError; }
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    showFormMessage('',false);
    var n=$('#fn').value.trim(), m=$('#fe').value.trim(), msg=$('#fm').value.trim();
    var emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if(!n||!m||!msg){ showFormMessage('Please complete your name, email, and message.',true); return; }
    if(!emailPattern.test(m)){ $('#fe').focus(); showFormMessage('Please enter a valid email address.',true); return; }
    if($('#company_website').value.trim()){ showFormMessage('Message sent. Thank you!',false); form.reset(); return; }
    if(FORM_ENDPOINT){
      var payload={name:n,email:m,message:msg};
      if(FORM_ACCESS_KEY) payload.access_key=FORM_ACCESS_KEY;
      send.disabled=true; send.textContent='Sending…';
      try{
        var response=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
        var result=await response.json().catch(function(){ return {}; });
        if(!response.ok || result.success===false) throw new Error('Submission failed');
        form.reset(); showFormMessage('Message sent. Thank you!',false);
      }catch(err){ showFormMessage('Sorry, your message could not be sent right now.',true); }
      finally{ send.disabled=false; send.textContent='Send Message'; }
      return;
    }
    var body='Hi Suleman,\n\n'+msg+'\n\n— '+n+' ('+m+')';
    showFormMessage('Your email app should open with your message. If it doesn’t, use the email link below.',false);
    window.location.href='mailto:sulemanshahzad.live@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(body);
  });

  /* routing: main page vs case study (plain #name hashes) */
  var main=$('#main'), cs=$('#case');
  function route(first){
    var h=location.hash.replace('#','');
    if(h==='codebase-chat'){
      document.title="Codebase Chat Case Study | Suleman Shahzad";
      main.hidden=true; cs.hidden=false;
      $$('.reveal,[data-split],.entry',cs).forEach(function(el){ io.unobserve(el); io.observe(el); });
      cs.classList.remove('view-in'); void cs.offsetWidth; cs.classList.add('view-in'); window.scrollTo(0,0);
      $$('#links a').forEach(function(a){ a.classList.remove('active'); });
    } else {
      document.title="Suleman Shahzad — Developer Portfolio";
      var was=!cs.hidden; cs.hidden=true; main.hidden=false;
      if(was){ main.classList.remove('view-in'); void main.offsetWidth; main.classList.add('view-in'); }
      var el=h&&document.getElementById(h);
      if(el){ setTimeout(function(){ el.scrollIntoView({behavior:(reduce||was||first)?'auto':'smooth'}); },was?30:0); }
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
