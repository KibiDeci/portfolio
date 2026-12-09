(function(){
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,c){return (c||document).querySelector(s)}, $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* theme */
  var root=document.documentElement;
  try{ var saved=localStorage.getItem('wk-theme'); if(saved) root.dataset.theme=saved; }catch(e){}
  function toggleTheme(){ root.dataset.theme = root.dataset.theme==='dark'?'light':'dark'; try{localStorage.setItem('wk-theme',root.dataset.theme)}catch(e){} }
  $('#themeBtn').addEventListener('click',toggleTheme);

  /* clock */
  function tick(){
    var t=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'});
    $('#clock').innerHTML=t+'<small>WIB</small>';
    $('#heroClock').textContent='Surakarta '+t;
  }
  tick(); setInterval(tick,15000);
  $('#yr').textContent=new Date().getFullYear();

  /* hero spotlight */
  var spot=$('#spot'), hero=$('.hero');
  hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); spot.style.setProperty('--mx',(e.clientX-r.left)+'px'); spot.style.setProperty('--my',(e.clientY-r.top)+'px'); });

  /* rotator */
  var rot=$$('#rot span'), ri=0;
  if(!reduced) setInterval(function(){ var cur=rot[ri]; cur.classList.remove('on'); cur.classList.add('out'); ri=(ri+1)%rot.length; var nx=rot[ri]; nx.classList.remove('out'); void nx.offsetWidth; nx.classList.add('on'); setTimeout(function(){cur.classList.remove('out')},600); },2400);

  /* terminal */
  var script=[
    ['cmd','whoami'],
    ['out','<span class="k">Wisnu Kertopati</span>, informatics student, web &amp; mobile dev'],
    ['cmd','cat stack.txt'],
    ['out','backend   <span class="dim">→</span> Laravel · PHP · MySQL · REST'],
    ['out','mobile    <span class="dim">→</span> Flutter · Dart · Firebase'],
    ['out','analysis  <span class="dim">→</span> ERD · DFD · sequence diagrams'],
    ['cmd','ls ./projects'],
    ['out','<span class="cm">cofflow/</span>  <span class="cm">tomas/</span>  <span class="cm">kibify/</span>  <span class="cm">kibinime/</span>'],
    ['cmd','./status --internship'],
    ['out','<span class="ok">✔ available</span> <span class="dim">· Surakarta, ID · UTC+7</span>']
  ];
  var term=$('#term');
  function line(type,html){ return type==='cmd' ? '<span class="pr">➜</span> <span class="cm">~</span> '+html : html; }
  if(reduced){ term.innerHTML=script.map(function(s){return line(s[0],s[1])}).join('\n')+'\n<span class="pr">➜</span> <span class="cm">~</span> <span class="caret"></span>'; }
  else{
    var i=0, buf='';
    function next(){
      if(i>=script.length){ term.innerHTML=buf+'<span class="pr">➜</span> <span class="cm">~</span> <span class="caret"></span>'; return; }
      var s=script[i++];
      if(s[0]==='cmd'){
        var txt=s[1], k=0;
        (function type(){ term.innerHTML=buf+line('cmd',txt.slice(0,k))+'<span class="caret"></span>'; if(k++<txt.length) setTimeout(type,45+Math.random()*50); else { buf+=line('cmd',txt)+'\n'; setTimeout(next,260);} })();
      } else { buf+=s[1]+'\n'; term.innerHTML=buf; setTimeout(next,120); }
    }
    setTimeout(next,700);
  }

  /* marquee */
  var a=['<em>lang</em>PHP','<em>lang</em>JavaScript','<em>lang</em>Dart','<em>lang</em>Python','<em>lang</em>SQL','<em>lang</em>C','<em>web</em>HTML &amp; CSS','<em>fw</em>Laravel','<em>fw</em>Flutter','<em>fw</em>Tailwind CSS','<em>fw</em>Bootstrap'];
  var b=['<em>db</em>MySQL','<em>cloud</em>Firebase','<em>api</em>REST + Sanctum','<em>pay</em>Midtrans','<em>push</em>FCM','<em>vcs</em>Git','<em>ui</em>Figma','<em>model</em>ERD','<em>model</em>DFD','<em>model</em>Sequence diagram','<em>doc</em>SRS'];
  function fill(id,arr){ var h=arr.map(function(x){return '<span class="tech">'+x+'</span>'}).join(''); $('#'+id).innerHTML=h; $('#'+id+'b').innerHTML=h; }
  fill('mq1',a); fill('mq2',b);

  /* spotlight on cards */
  $$('.sp').forEach(function(c){ c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(); c.style.setProperty('--x',(e.clientX-r.left)+'px'); c.style.setProperty('--y',(e.clientY-r.top)+'px'); }); });

  /* project tabs */
  $$('.proj').forEach(function(p){
    var tabs=$$('[data-tabs] .tab',p), imgs=$$('[data-screen] img',p), url=$('[data-url]',p), base=url.textContent.replace(/\/[^/]*$/,'/'), idx=0, timer=null, visible=false;
    function show(n){ idx=n; tabs.forEach(function(t,j){ t.classList.toggle('on',j===n); var bar=$('.bar',t); bar.style.animation='none'; void bar.offsetWidth; bar.style.animation=''; }); imgs.forEach(function(im,j){ im.classList.toggle('on',j===n) }); url.textContent=base+imgs[n].dataset.path; }
    function auto(){ clearInterval(timer); if(reduced) return; timer=setInterval(function(){ if(visible) show((idx+1)%imgs.length) },5000); }
    tabs.forEach(function(t,j){ t.addEventListener('click',function(){ show(j); auto(); }); });
    new IntersectionObserver(function(es){ visible=es[0].isIntersecting; },{threshold:.3}).observe(p);
    if(reduced) tabs.forEach(function(t){ $('.bar',t).style.display='none' });
    show(0); auto();
  });

  /* reveal */
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }) },{threshold:.12,rootMargin:'0px 0px -40px'});
  $$('.rv').forEach(function(el){ io.observe(el) });

  /* nav active */
  var navs=$$('.nav a.l');
  var spy=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) navs.forEach(function(a){ a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id) }) }) },{rootMargin:'-45% 0px -50% 0px'});
  ['about','work','process','contact'].forEach(function(id){ spy.observe(document.getElementById(id)) });

  /* toast + copy */
  var toastEl=$('#toast'), tt;
  function toast(msg){ toastEl.textContent=msg; toastEl.classList.add('show'); clearTimeout(tt); tt=setTimeout(function(){toastEl.classList.remove('show')},1800); }
  function copyEmail(){
    var em='wisnukertopati37@gmail.com';
    if(navigator.clipboard){ navigator.clipboard.writeText(em).then(function(){toast('Email copied')},function(){toast(em)}); }
    else { toast(em); }
  }
  $('#copyBtn').addEventListener('click',copyEmail);

  /* command palette */
  var cmds=[
    {t:'Go to About',k:'section',f:function(){location.hash='about'}},
    {t:'Go to Work',k:'section',f:function(){location.hash='work'}},
    {t:'Open Cofflow',k:'project',f:function(){location.hash='work'}},
    {t:'Open TOMAS on GitHub',k:'link',f:function(){window.open('https://github.com/kibideci/tomas_admin','_blank')}},
    {t:'Go to Process',k:'section',f:function(){location.hash='process'}},
    {t:'Go to Contact',k:'section',f:function(){location.hash='contact'}},
    {t:'Copy email address',k:'action',f:copyEmail},
    {t:'Open GitHub profile',k:'link',f:function(){window.open('https://github.com/kibideci','_blank')}},
    {t:'Chat on WhatsApp',k:'link',f:function(){window.open('https://wa.me/6285608669322','_blank')}},
    {t:'Toggle light / dark theme',k:'action',f:toggleTheme}
  ];
  var pal=$('#pal'), pin=$('#palIn'), plist=$('#palList'), sel=0, shown=cmds;
  function render(){ plist.innerHTML=shown.map(function(c,i){return '<li class="'+(i===sel?'on':'')+'" data-i="'+i+'">'+c.t+'<span>'+c.k+'</span></li>'}).join('') || '<li>No results</li>'; }
  function openPal(){ pal.classList.add('open'); pin.value=''; shown=cmds; sel=0; render(); setTimeout(function(){pin.focus()},10); }
  function closePal(){ pal.classList.remove('open'); }
  function run(i){ var c=shown[i]; if(!c) return; closePal(); c.f(); }
  $('#palBtn').addEventListener('click',openPal);
  pal.addEventListener('click',function(e){ if(e.target===pal) closePal(); var li=e.target.closest('li[data-i]'); if(li) run(+li.dataset.i); });
  pin.addEventListener('input',function(){ var q=pin.value.toLowerCase(); shown=cmds.filter(function(c){return (c.t+' '+c.k).toLowerCase().indexOf(q)>-1}); sel=0; render(); });
  document.addEventListener('keydown',function(e){
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); pal.classList.contains('open')?closePal():openPal(); return; }
    if(!pal.classList.contains('open')) return;
    if(e.key==='Escape') closePal();
    else if(e.key==='ArrowDown'){ e.preventDefault(); sel=Math.min(sel+1,shown.length-1); render(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); sel=Math.max(sel-1,0); render(); }
    else if(e.key==='Enter'){ e.preventDefault(); run(sel); }
  });
})();
