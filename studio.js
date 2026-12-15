(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  };
  const button = (cls,label,fn) => {
    const b = el('button',cls,label);
    b.type = 'button';
    b.addEventListener('click',fn);
    return b;
  };
  const photo = (url, alt='', eager=false) => {
    const img = el('img');
    img.loading = eager?'eager':'lazy';
    img.decoding = 'async';
    img.alt = alt;
    if (url) img.src = url;
    return img;
  };
  const setPressed = (container, target) => {
    for (const b of container.children) b.setAttribute('aria-pressed',String(b===target));
  };
  const header = $('#site-header'), toggle = $('#menu-trigger');
  function setMenu(on) {
    header.classList.toggle('expanded',on);
    toggle.setAttribute('aria-expanded',String(on));
    toggle.setAttribute('aria-label',on?'Закрыть меню':'Открыть меню');
  }
  toggle.onclick = ()=>setMenu(!header.classList.contains('expanded'));
  document.addEventListener('click', e=>{if(!toggle.contains(e.target))setMenu(false)});
  document.addEventListener('keydown', e=>{
    if (e.key==='Escape' && header.classList.contains('expanded')){setMenu(false);toggle.focus()}
  });
  document.addEventListener('focusin', e=>{if(!header.contains(e.target))setMenu(false)});
  const scrollHeader = ()=>header.classList.toggle('compact', window.scrollY>35);
  scrollHeader();
  document.addEventListener('scroll',scrollHeader,{passive:true});
  window.addEventListener('pageshow',scrollHeader);

  // The host provides local images, grouped by the IDs of the original project posts.
  const source = window.TV_PHOTOS || {}, sketches = window.TV_SKETCHES || {};
  const data = {
    '2382':['Кухня с островом и подсветкой','Тёмные фасады','Кухни',0],
    '2402':['Кухня на Молодогвардейцев','Дуб Мелфорд, фурнитура BLUM','Кухни',0],
    '2403':['Кухня на Щербакова','Светлая кухня','Кухни',0],
    '2399':['Кухня на Профсоюзной','Кухня','Кухни',0],
    '2401':['Прихожая на Профсоюзной','Прихожая','Прихожие',2],
    '2393':['Ванная на Профсоюзной','Ванная','Ванные',4],
    '2386':['Кухня на Никитина','Кухня с островом','Кухни',0],
    '2384':['Кухня на Посьета','Светлая кухня','Кухни',0],
    '2381':['Зеркальные шкафы','Система хранения','Шкафы',1],
    '2377':['Прихожая на Шарова','Встроенная мебель','Прихожие',2],
    '2376':['Гардеробная на Мебельщиков','Хранение вещей','Гардеробные',3]
  };
  const rooms = [
    {id:'2399',label:'Кухня'}, {id:'2401',label:'Прихожая'}, {id:'2393',label:'Ванная'}
  ];
  const collection = {};
  for (const [id,urls] of Object.entries(source)) {
    if (!Array.isArray(urls) || !urls.some(x=>typeof x==='string' && x.length)) continue;
    const [title,subtitle,type,index] = data[id] || ['Прихожая на Шарова','Встроенная мебель','Прихожие',2];
    const sketch = sketches[id] || '';
    const frames = Array.from(new Set(urls.filter(u=>typeof u==='string' && u && u!==sketch)));
    if (!frames.length) continue;
    const images = sketch ? [...frames,sketch] : frames;
    collection[id] = {id, title:window.TV_TITLES?.[id] || title, subtitle,type,index,sketch,frames,images,
      url:/^\d+$/.test(id)?'https://vk.ru/wall-111681580_'+id:'https://vk.ru/tvoyamebel72'};
  }
  const whole = rooms.map(r=>collection[r.id]).filter(Boolean);
  const gallery = $('#gallery'), image = $('#large-image'), strip = $('#frames');
  const map = (i,len)=>(i+len)%len;
  let current, frame=0, lastFocus;
  function available(id) {
    return collection[id]?.type==='Кухни' && typeof window.loadKitchenProject==='function' && window.hasKitchenProject?.(id);
  }
  async function openModel(id,mode) {
    if(!available(id))return;
    if(gallery.open) {lastFocus=null; gallery.close()}
    const result=await window.loadKitchenProject(id);
    if(result===false || mode==='initial')return;
    if(mode==='click' && window.location.hash!=='#kitchen-'+id) {
      try { window.history.pushState(null,'','#kitchen-'+id) } catch {}
    }
    const host=$('#kitchen-planner');
    requestAnimationFrame(()=>{
      host.focus({preventScroll:true});
      host.scrollIntoView({block:'start',behavior:mode==='direct'||window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
  }
  function linkedProject() {
    return /^#kitchen-([0-9]+)$/.exec(window.location.hash)?.[1];
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const id=linkedProject();
    if(available(id))openModel(id,'direct');
    else openModel('2402','initial');
  },{once:true});
  window.addEventListener('hashchange',()=>{const id=linkedProject();if(available(id))openModel(id,'direct')});
  function showFrame(i) {
    if (!current) return;
    frame = map(i,current.images.length);
    image.src = current.images[frame];
    const isSketch = current.images[frame]===current.sketch;
    image.alt = current.title + (isSketch?', 3D-эскиз':', фото '+(frame+1));
    $('#shot-label').hidden = !isSketch;
    $('#gallery-pos').textContent = (frame+1)+' / '+current.images.length;
    const thumb = strip.children[frame];
    setPressed(strip,thumb);
    if (thumb) strip.scrollLeft = thumb.offsetLeft-strip.offsetLeft - strip.clientWidth/2 + thumb.offsetWidth/2;
  }
  function showProject(id, initial=0) {
    const project = collection[id];
    if (!project) return;
    current = project;
    $('#use-project').href=available(id)?'#kitchen-'+id:'#brief';
    const multi = whole.includes(project) && whole.length>1;
    $('#gallery-title').textContent = multi?'Квартира на Профсоюзной':current.title;
    $('#post-link').href = current.url;
    $('#rooms').hidden = !multi;
    if (multi) {
      const tabs = $('#rooms');
      if(!tabs.children.length) {
        for(const room of rooms) {
          if (!collection[room.id]) continue;
          const tab = button('',room.label,()=>showProject(room.id));
          tab.dataset.id=room.id;
          tabs.append(tab);
        }
      }
      setPressed(tabs,Array.from(tabs.children).find(t=>t.dataset.id===id));
    }
    strip.replaceChildren();
    current.images.forEach((url,i)=>{
      const b=button('','',()=>showFrame(i));
      b.setAttribute('aria-label',url===current.sketch?'Посмотреть 3D-эскиз':'Открыть фото '+(i+1));
      b.append(photo(url,'',true));
      strip.append(b);
    });
    if (!gallery.open) {
      lastFocus = document.activeElement;
      gallery.showModal();
    }
    showFrame(initial);
    $('#use-project').textContent = ['Хочу похожую кухню','Хочу похожий шкаф','Хочу такую прихожую','Хочу гардеробную','Хочу такую мебель'][current.index];
  }
  gallery.addEventListener('close',()=>lastFocus?.focus?.({preventScroll:true}));
  $('#gallery-close').onclick=()=>gallery.close();
  gallery.addEventListener('keydown',e=>{
    if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
      e.preventDefault(); showFrame(frame+(e.key==='ArrowLeft'?-1:1));
    }
  });
  function arrows(node,onMove) {
    node.querySelectorAll('[data-change]').forEach(item=>item.onclick=()=>onMove(Number(item.dataset.change)));
    let point;
    node.addEventListener('touchstart',evt=>{
      point=evt.touches.length===1 ? evt.touches[0] : null;
    },{passive:true});
    node.addEventListener('touchend',evt=>{
      if(!point || evt.touches.length) return;
      const end=evt.changedTouches[0], dx=end.clientX-point.clientX, dy=end.clientY-point.clientY;
      if(Math.abs(dx)>50 && Math.abs(dx)>1.5*Math.abs(dy)) onMove(dx<0?1:-1);
      point=null;
    },{passive:true});
  }
  arrows($('.stage'),inc=>showFrame(frame+inc));

  const slides = ['2382','2403','2386'].map(id=>collection[id]).filter(Boolean);
  if(slides.length) {
    const hero=$('#cover-pics');
    let active=0;
    slides.forEach((p,i)=>{
      const image=photo(i===0&&window.TV_COVER ? window.TV_COVER : p.frames[0],p.title,true);
      image.fetchPriority=i===0?'high':'low';
      hero.append(image);
    });
    function setSlide(index) {
      active=map(index,slides.length);
      Array.from(hero.children).forEach((img,i)=>{
        img.classList.toggle('visible',active===i);
        img.setAttribute('aria-hidden',String(active!==i));
      });
      $('.showcase-title').textContent=slides[active].title;
      $('.showcase-title').setAttribute('aria-label','Открыть проект «'+slides[active].title+'»');
    }
    $('.showcase-title').onclick=()=>showProject(slides[active].id);
    $('#showcase-nav').hidden=false;
    $('.steppers').hidden=slides.length<2;
    arrows($('#home'),inc=>setSlide(active+inc));
    setSlide(0);
  }
  const company=collection['2384'] || collection['2386'] || slides[0];
  if(company) {
    $('#about-pic').src=company.frames[Math.min(1,company.frames.length-1)];
    $('#about-pic').alt=company.title+', работа мастерской';
    $('.company-pic').hidden=false;
  }
  const pairNames = {
    '2402':['Молодогвардейцев','Дуб Мелфорд, столешница «Чёрный Тунис», фурнитура BLUM.'],
    '2403':['Щербакова','Светлая кухня на улице Щербакова.'],
    '2399':['Профсоюзная','В этой же квартире сделали прихожую и мебель для ванной.']
  };
  const pairs=Object.keys(pairNames).sort((a,b)=>['2402','2403','2399'].indexOf(a)-['2402','2403','2399'].indexOf(b))
    .map(id=>collection[id]).filter(p=>p?.sketch);
  if(pairs.length) {
    const range=$('#comparison-range'), view=$('#compare-pics'), tabs=$('#case-choices');
    function adjust() {
      const pct=Number(range.value);
      view.style.setProperty('--pct',pct+'%');
      range.setAttribute('aria-valuetext','Эскиз '+pct+'%, фото '+(100-pct)+'%');
      $('.badge.before').hidden=pct<24;
      $('.badge.after').hidden=pct>67;
    }
    range.addEventListener('input',adjust);
    function pick(p,i) {
      setPressed(tabs,tabs.children[i]);
      $('#render-photo').src=p.sketch;
      $('#render-photo').alt='3D-эскиз: '+p.title;
      $('#finished-photo').src=p.frames[0];
      $('#finished-photo').alt='После монтажа: '+p.title;
      $('#comp-room').textContent=pairNames[p.id][1];
      $('#see-pair').onclick=()=>showProject(p.id);
      range.value='44';
      adjust();
    }
    pairs.forEach((p,i)=>{
      const b=button('',pairNames[p.id][0],()=>pick(p,i));
      b.prepend(photo(p.frames[0]));
      tabs.append(b);
    });
    $('#compare').hidden=false;
    pick(pairs[0],0);
  } else {
    document.querySelectorAll('a[href="#compare"]').forEach(a=>a.hidden=true);
  }
  const filters=$('#filters'), catalog=$('#collection'), more=$('#more');
  const unknown=Object.keys(collection).filter(id=>!data[id]);
  const order=['2382','2399','2381','2402','2376','2403','2386','2377',...unknown,'2384','2401','2393']
    .map(id=>collection[id]).filter(Boolean);
  if(order.length) {
    $('#credit').hidden=false;
    const types=['Все','Кухни','Шкафы','Гардеробные','Прихожие','Ванные'].filter(t=>t==='Все'||order.some(c=>c.type===t));
    function createTile(p,grouped) {
      const b=button('project','',()=>showProject(p.id));
      const media=el('span','project-image');
      media.append(photo(p.frames[0],p.title));
      const total=grouped ? whole.reduce((n,x)=>n+x.images.length,0) : p.images.length;
      const count=el('small');
      count.innerHTML='<svg class="ic" aria-hidden="true"><use href="#images"/></svg>'+total;
      count.setAttribute('aria-label','Изображений: '+total);
      media.append(count);
      const copy=el('span','project-copy',grouped?'Квартира на Профсоюзной':p.title);
      copy.append(el('small','',grouped?'Кухня, прихожая и ванная':p.subtitle+(p.sketch?' · 3D-эскиз':'')));
      b.append(media,copy);
      return b;
    }
    function render(kind,target) {
      setPressed(filters,target);
      const group=kind==='Все' && whole.length===3;
      const visible=order.filter(p=>kind!=='Все'?p.type===kind:!group||!whole.includes(p)||p.id==='2399');
      catalog.replaceChildren(...visible.slice(0,5).map(p=>createTile(p,group&&p.id==='2399')));
      more.hidden=visible.length<=5;
      more.textContent='Показать все проекты';
      more.onclick=()=>{
        const extras=visible.slice(5).map(p=>createTile(p,false));
        catalog.append(...extras);
        more.hidden=true;
        extras[0]?.focus({preventScroll:true});
      };
    }
    types.forEach(kind=>{
      const b=button('',kind,()=>render(kind,b));
      filters.append(b);
    });
    render('Все',filters.firstElementChild);
  } else {
    catalog.append(el('p','','Посмотрите фотографии и эскизы в сообществе мастерской.'));
  }
  const briefType=$('#request-type'),size=$('#request-size'),wishes=$('#wishes'),output=$('#draft-text'),status=$('#copy-result'),include=$('#attach-plan');
  let chosen=null,plan=null;
  function refresh() {
    const kitchen=briefType.selectedIndex===0;
    $('#include-plan').hidden=!kitchen || !plan;
    $('#chosen-project').hidden=!chosen;
    if(chosen) $('#chosen-project span').textContent='Пример: '+chosen.title;
    const text=['Здравствуйте, Евгений! Хочу обсудить '+briefType.value.toLocaleLowerCase('ru')+' на заказ.'];
    if(chosen) text.push('Нравится проект «'+chosen.title+'»: '+chosen.url);
    if(size.value.trim()) text.push('Размеры: '+size.value.trim());
    if(kitchen && plan && include.checked) {
      text.push('Набросок из 3D-конструктора: '+plan.layout.toLowerCase()+', '+plan.size+', площадь помещения '+plan.area+' м².',
        'Фасады: '+plan.facade+'. Столешница: '+(plan.project?.finishes?.[1]||plan.countertop)+'. Фурнитура: '+plan.hardware+'.');
      if(plan.extras?.length) text.push('Техника и модули: '+plan.extras.join(', ')+'.');
    }
    if(wishes.value.trim()) text.push(wishes.value.trim());
    text.push('Подскажите, когда можно договориться о замере?');
    output.value=text.join('\n');
    status.textContent='Ничего не отправится автоматически.';
  }
  window.addEventListener('kitchen:change',event=>{
    plan=event.detail;
    refresh();
  });
  window.addEventListener('kitchen:apply',event=>{
    plan=event.detail;
    if(plan?.project?.projectId && collection[plan.project.projectId])chosen=collection[plan.project.projectId];
    else if(chosen?.index!==0) chosen=null;
    briefType.selectedIndex=0;
    include.checked=true;
    $('#preview-text').open=true;
    refresh();
  });
  [size,wishes].forEach(field=>field.addEventListener('input',refresh));
  include.onchange=refresh;
  briefType.onchange=()=>{
    if(chosen?.index!==briefType.selectedIndex) chosen=null;
    refresh();
  };
  $('#chosen-project button').onclick=()=>{chosen=null;refresh()};
  $('#use-project').onclick=event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    if(available(current.id)) {openModel(current.id,'click');return}
    chosen=current;
    briefType.selectedIndex=current.index;
    include.checked=false;
    gallery.close();
    refresh();
    $('#brief').scrollIntoView();
  };
  $('#copy-brief').onclick=async()=>{
    const fallback=()=>{
      $('#preview-text').open=true;
      output.focus();output.select();output.setSelectionRange(0,output.value.length);
      status.textContent='Текст выделен. Выберите «Копировать».';
    };
    if (!navigator.clipboard?.writeText) return fallback();
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent='Скопировано. Вставьте текст в мессенджер.';
    } catch {fallback()}
  };
  refresh();
})();
