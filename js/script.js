/* Julio Cezar Dev - script principal
   Parte 1 roda já no <head>, para evitar "piscar" de tema e de animações.
   Parte 2 roda quando o HTML terminou de carregar. */

/* ===== Parte 1: preparação imediata ===== */
if("IntersectionObserver" in window&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.classList.add("js");
document.documentElement.classList.add("nav-js");
(function(){try{var t=localStorage.getItem("tema");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();

/* ===== Parte 2: interações ===== */
function iniciarSite(){

  /* Clique no fundo escuro da janela (backdrop). Exige que o alvo seja o próprio <dialog>:
     cliques gerados pelo teclado (Enter/Espaço em um link ou botão) têm coordenadas 0,0
     e antes eram tomados como "clique fora", fechando a janela sem querer. */
  function cliqueNoFundo(d,e){
    if(e.target!==d)return false;
    var r=d.getBoundingClientRect();
    return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
  }

  /* Pacotes: janela com detalhes de cada pacote */
  (function(){
    var D={
      'basico':{n:'Básico',p:'R$ 300 a 450 (pagamento único)',r:'Site de 1 página para apresentar o negócio e receber contatos direto no WhatsApp.',
        i:['Página única com apresentação do negócio','Seção de serviços','Botão de WhatsApp','Mapa de localização','Formulário de contato','Funciona em celular e computador'],
        a:'Negócios que precisam estar online rápido, com o essencial para serem encontrados e contatados.',
        f:'Galeria de fotos, mais páginas, SEO e login. Podem entrar como módulos extras (R$ 100 a 250 cada) ou em um pacote maior.'},
      'profissional':{n:'Profissional',p:'R$ 600 a 900 (pagamento único)',r:'Mais seções, fotos do trabalho e SEO básico para ser encontrado no Google.',
        i:['Até 5 seções ou páginas','Galeria de fotos','SEO básico, para ajudar o site a aparecer no Google','Botão de agendamento ou orçamento'],
        a:'Negócios que querem mostrar o trabalho com mais detalhes e ganhar visibilidade na busca.',
        f:'Login, área do cliente e painel administrativo, que fazem parte do pacote Sistema.',
        o:'O SEO ajuda o site a ser encontrado, mas não há garantia de posição no Google nem de aumento de vendas.'},
      'sistema':{n:'Sistema',p:'R$ 1.200 a 1.800 (pagamento único)',r:'Tudo do Profissional, com área restrita e painel para gerenciar o conteúdo do site.',
        i:['Tudo do pacote Profissional','Login de usuários','Área do cliente','Painel administrativo para gerenciar o conteúdo','Banco de dados com regras de acesso para proteger as informações','Conta do banco de dados no nome do cliente'],
        a:'Negócios que precisam de área restrita e de autonomia para alterar o conteúdo do site.',
        f:'Módulos específicos, como agenda, catálogo, pedidos e relatórios, que entram no pacote Sob medida.',
        o:'Bancos de dados em plano gratuito podem ser pausados por inatividade. O suporte mensal pode incluir medidas de prevenção.'},
      'sob-medida':{n:'Sob medida',p:'A partir de R$ 2.000',r:'Módulos específicos montados de acordo com o que o negócio precisa.',
        i:['Módulos específicos para o negócio','Agenda','Catálogo','Pedidos','Relatórios'],
        a:'Negócios com processos próprios, que precisam de funções além dos pacotes prontos.',
        f:'O que não estiver no escopo definido em orçamento. O valor final depende do que for combinado antes de começar.'}
    };
    var d=document.getElementById('pacote'); if(!d)return;
    function $(i){return document.getElementById(i);}
    function abrir(k){
      var x=D[k]; if(!x)return;
      $('pacote-t').textContent='Pacote '+x.n;
      $('pk-price').textContent=x.p;
      $('pk-resumo').textContent=x.r;
      $('pk-ideal').textContent=x.a;
      $('pk-fora').textContent=x.f;
      var o=$('pk-obs'); o.textContent=x.o||''; o.hidden=!x.o;
      var ul=$('pk-inclui'); ul.innerHTML='';
      x.i.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
      $('pk-cta').href='https://wa.me/5569992736701?text='+encodeURIComponent('Olá, Julio! Quero saber mais sobre o pacote '+x.n+'.');
      d.scrollTop=0;
      if(d.showModal)d.showModal();else d.setAttribute('open','');
    }
    [].forEach.call(document.querySelectorAll('.btn-detail'),function(b){b.addEventListener('click',function(){abrir(b.dataset.plan);});});
    $('fechar-pacote').addEventListener('click',function(){d.close();});
    d.addEventListener('click',function(e){if(cliqueNoFundo(d,e))d.close();});
  })();

  /* Termos e política de privacidade (janelas e links diretos) */
  (function(){
    var map={termos:document.getElementById('termos'),privacidade:document.getElementById('privacidade')};
    function closeAll(){Object.keys(map).forEach(function(k){if(map[k]&&map[k].open)map[k].close();});}
    function openL(id){var d=map[id];if(!d)return false;closeAll();if(d.showModal)d.showModal();else d.setAttribute('open','');d.scrollTop=0;return true;}
    Object.keys(map).forEach(function(k){
      var d=map[k];if(!d)return;
      d.querySelector('.dlg-x').addEventListener('click',function(){d.close();});
      d.addEventListener('click',function(e){if(cliqueNoFundo(d,e))d.close();});
      d.addEventListener('close',function(){if(location.hash==='#'+k){try{history.replaceState(null,'',location.pathname+location.search);}catch(x){}}});
    });
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href="#termos"],a[href="#privacidade"]');
      if(!a)return;e.preventDefault();
      var id=a.getAttribute('href').slice(1);openL(id);
      try{history.replaceState(null,'','#'+id);}catch(x){}
    });
    if(map[location.hash.slice(1)])openL(location.hash.slice(1));
  })();

  /* Abas de "Saiba mais" e navegação por âncoras */
  (function(){
    var tabs=[].slice.call(document.querySelectorAll('.tabs [role=tab]'));
    var panels=[].slice.call(document.querySelectorAll('.panel'));
    function show(id,focus){
      tabs.forEach(function(t){var on=t.dataset.p===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on&&focus)t.focus();});
      panels.forEach(function(p){p.hidden=p.id!==id;});
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){show(t.dataset.p);});
      t.addEventListener('keydown',function(e){
        var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
        if(n===null)return;e.preventDefault();n=(n+tabs.length)%tabs.length;show(tabs[n].dataset.p,true);
      });
    });
    function go(id,smooth){
      if(!panels.some(function(p){return p.id===id;}))return false;
      show(id);
      var sec=document.getElementById('saiba');
      if(sec)sec.scrollIntoView({behavior:smooth?'smooth':'auto',block:'start'});
      return true;
    }
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#"]');
      if(!a)return;
      var id=a.getAttribute('href').slice(1);
      if(go(id,true)){e.preventDefault();try{history.replaceState(null,'','#'+id);}catch(x){}}
    });
    if(location.hash)go(location.hash.slice(1),false);
  })();

  /* Janela de extras */
  (function(){
    [['abrir-extras','fechar-extras','extras']].forEach(function(c){
      var o=document.getElementById(c[0]),x=document.getElementById(c[1]),d=document.getElementById(c[2]);
      if(!d||!o)return;
      o.addEventListener('click',function(){if(d.showModal)d.showModal();else d.setAttribute('open','');});
      x.addEventListener('click',function(){d.close();});
      d.addEventListener('click',function(e){if(cliqueNoFundo(d,e))d.close();});
    });
  })();

  /* Rolagem: barra de progresso, menu ativo, revelar elementos e voltar ao topo */
  (function(){
    var root=document.documentElement,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var bar=document.querySelector('.topbar'),prog=document.getElementById('prog'),up=document.getElementById('voltar-topo');
    var links=[].slice.call(document.querySelectorAll('nav.links a'));
    var secP=document.getElementById('pacotes'),secT=document.getElementById('tecnico'),secS=document.getElementById('saiba'),secB=document.getElementById('sobre');
    var tick=false;
    /* Altura do cabeçalho fixo (sem depender do estado rolado): usada para as âncoras não ficarem escondidas */
    function medeCab(){
      var hd=bar&&bar.querySelector('header');if(!hd)return;
      var h=getComputedStyle(hd),t=getComputedStyle(bar);
      var v=Math.round(hd.clientHeight-parseFloat(h.paddingTop)-parseFloat(h.paddingBottom)+20+parseFloat(t.paddingTop)+1);
      root.style.setProperty('--hdr',v+'px');
    }
    medeCab();window.addEventListener('resize',medeCab);window.addEventListener('load',medeCab);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(medeCab);
    function inView(el,y){if(!el)return false;var r=el.getBoundingClientRect();return r.top<=y&&r.bottom>y;}
    function spy(){
      var y=window.innerHeight*0.35,key=null;
      if(inView(secP,y))key='pacotes';
      else if(inView(secT,y))key='tecnico';
      else if(inView(secS,y)){var t=document.querySelector('.tabs [aria-selected="true"]');key=t?t.dataset.p:null;}
      else if(inView(secB,y))key='sobre';
      links.forEach(function(a){if(a.getAttribute('href')==='#'+key)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    }
    function onScroll(){
      var h=document.documentElement,max=h.scrollHeight-window.innerHeight,y=window.scrollY||h.scrollTop;
      if(prog)prog.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
      if(bar)bar.classList.toggle('scrolled',y>24);
      if(up)up.classList.toggle('show',y>700);
      spy();tick=false;
    }
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll);}},{passive:true});
    window.addEventListener('resize',onScroll);
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tabs button, a[href^="#"]'))setTimeout(spy,350);});
    if(up)up.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
    onScroll();

    if(!root.classList.contains('js'))return;
    var sel='.hero > div, .head, .vant-card, .svc, .sobre-foto, .sobre-bloco, .plan, .card, .work-cta, .final, .seg > div, .proc-step, .proc-aside, #garantias .checks li, .stack, footer.site .cols > div, footer.site .legal';
    var els=[].slice.call(document.querySelectorAll(sel));
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting)return;
        var el=en.target;io.unobserve(el);
        el.classList.add('in');
        el.addEventListener('transitionend',function(){el.style.transitionDelay='';el.classList.add('done');},{once:true});
      });
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){
      var sibs=[].slice.call(el.parentNode.children).filter(function(c){return els.indexOf(c)>-1;});
      el.classList.add('reveal');
      el.style.transitionDelay=Math.min(sibs.indexOf(el),5)*90+'ms';
      io.observe(el);
    });
  })();

  /* Menu hambúrguer (celular): abre, fecha e acompanha o teclado */
  (function(){
    var btn=document.getElementById('menu-btn'),nav=document.getElementById('menu-principal'),
        bar=document.querySelector('.topbar'),scrim=document.getElementById('menu-scrim'),
        root=document.documentElement,mq=window.matchMedia?matchMedia('(max-width: 640px)'):null;
    if(!btn||!nav||!bar)return;
    function aberto(){return bar.classList.contains('menu-open');}
    function definir(abrir){
      bar.classList.toggle('menu-open',abrir);
      root.classList.toggle('menu-lock',abrir);
      btn.setAttribute('aria-expanded',abrir?'true':'false');
      btn.setAttribute('aria-label',abrir?'Fechar menu':'Abrir menu');
    }
    btn.addEventListener('click',function(e){
      var abrir=!aberto();definir(abrir);
      /* aberto pelo teclado (ou leitor de tela): o foco vai para o primeiro link */
      if(abrir&&e.detail===0){var a=nav.querySelector('a');if(a)a.focus();}
    });
    /* tocar em qualquer link do cabeçalho (seções, logo, orçamento) fecha o menu */
    bar.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a');
      if(a&&aberto())definir(false);
    });
    if(scrim)scrim.addEventListener('click',function(){definir(false);});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&aberto()){definir(false);btn.focus();}
    });
    /* foco saiu do cabeçalho (Tab): fecha */
    document.addEventListener('focusin',function(e){
      if(aberto()&&!bar.contains(e.target))definir(false);
    });
    /* girou o aparelho ou ampliou a janela: volta ao menu normal */
    function largura(){if(mq&&!mq.matches&&aberto())definir(false);}
    if(mq){if(mq.addEventListener)mq.addEventListener('change',largura);else if(mq.addListener)mq.addListener(largura);}
    window.addEventListener('resize',largura);
  })();

  /* Alternância de tema claro/escuro */
  (function(){
    var b=document.getElementById('tema'),i=document.getElementById('tema-i');
    if(!b)return;
    var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
    function cur(){var a=document.documentElement.getAttribute('data-theme');return a||(mq&&mq.matches?'dark':'light');}
    function paint(){
      var d=cur()==='dark';
      i.setAttribute('href',d?'#i-sun':'#i-moon');
      b.setAttribute('aria-label',d?'Ativar tema claro':'Ativar tema escuro');
      b.setAttribute('aria-pressed',d?'true':'false');
    }
    b.addEventListener('click',function(){
      var n=cur()==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',n);
      try{localStorage.setItem('tema',n);}catch(e){}
      paint();
    });
    if(mq){var f=function(){if(!document.documentElement.getAttribute('data-theme'))paint();};
      if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f);}
    paint();
  })();
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',iniciarSite);}
else{iniciarSite();}
