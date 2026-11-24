'use strict';
let farmAbort;
const farmEffects = new Set();
let farmExplored = false;
const farmMapSize={width:1774,height:887};
let farmGap = 230;
let farmStart = 170;
const farmNodeX = i => farmStart + i * farmGap;
let farmPlayBand = [40,60];
const farmNodeY = i => farmPlayBand[i % 2 ? 0 : 1];
function measureFarmPlayBand(view) {
    const node=view.querySelector('.garden-plant');if(!node)return;
    const extent=Math.max(...[...view.querySelectorAll('.garden-plant')].map(item=>{
        const height=item.offsetHeight,art=getComputedStyle(item,'::before');
        const artTop=parseFloat(art.top)||0,artHeight=parseFloat(art.height)||0;
        return Math.max(height/2,height/2-artTop,artTop+artHeight-height/2);
    }));
    const header=document.querySelector('.masthead').getBoundingClientRect();
    const subjects=document.getElementById('subject-switch').getBoundingClientRect();
    const helper=document.getElementById('help').getBoundingClientRect();
    const nav=document.getElementById('garden-pages').getBoundingClientRect();
    const mathSections=document.getElementById('math-sections');
    const sectionBottom=mathSections&&!mathSections.hidden?mathSections.getBoundingClientRect().bottom:0;
    const top=Math.max(header.bottom,subjects.bottom,sectionBottom)+12+extent;
    const hint=view.closest('.panel').querySelector('.farm-swipe-hint');
    const hintTop=hint&&!hint.hidden&&getComputedStyle(hint).display!=='none'?hint.getBoundingClientRect().top:view.clientHeight;
    const bottom=Math.min(helper.top,nav.top,hintTop,view.clientHeight)-12-extent;
    const room=Math.max(0,bottom-top);
    farmPlayBand=[(top+room*.12)/view.clientHeight*100,(top+room*.88)/view.clientHeight*100];
}
function syncFarmMotion() {
    document.body.classList.toggle('farm-paused', document.hidden);
    if (document.hidden) { clearFarmReactions(); farmSounds.stop(); }
}
document.addEventListener('visibilitychange', syncFarmMotion);
syncFarmMotion();
function resetFarmExplore() {
    farmAbort?.abort();
    clearFarmReactions();
    farmSounds.stop();
    document.getElementById('choices')?.removeAttribute('data-dragged');
    document.querySelectorAll('.farm-friend').forEach(friend=>{if(friend.closest('.farm-trail'))document.body.append(friend);friend.removeAttribute('style');});
    document.body.classList.remove('farm-dragging');
    document.querySelectorAll('.farm-swipe-hint').forEach(e=>e.remove());
}
function farmPropArt(id,extra=false) {
    const art=document.createElement('span');art.className=`farm-prop-art${extra?' farm-prop-art--extra':''} farm-prop-art--${id}`;art.setAttribute('aria-hidden','true');return art;
}
function farmArtProp(id) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 120 100');svg.setAttribute('aria-hidden','true');svg.style.width='100%';svg.style.height='100%';
    const use=document.createElementNS('http://www.w3.org/2000/svg','use');
    use.setAttribute('href',`assets/garden-art.svg?v=ten-rhymes-1#${id}`);
    svg.append(use);return svg;
}
function createFarmTrail(count) {
    farmGap=Math.max(230,Math.min(400,innerWidth*.32));
    farmStart=Math.max(170,Math.min(240,innerWidth*.16));
    const world=document.createElement('div');world.className='farm-trail';
    world.style.width=`${Math.max(innerWidth+180,farmNodeX(count-1)+180)}px`;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.classList.add('farm-road');svg.setAttribute('aria-hidden','true');svg.setAttribute('preserveAspectRatio','none');
    world.append(svg);
    const phonicsProps=[
        {kind:'atlas',type:'tree',label:'Chạm cây táo để lá bay'},
        {kind:'atlas',type:'pond',label:'Chạm ao sen để tạo sóng'},
        {kind:'extra',type:'windmill',effect:'barn',label:'Chạm cối xay gió để sao bay'},
        {kind:'extra',type:'flowerbed',effect:'tree',label:'Chạm luống hoa để lá bay'},
        {kind:'atlas',type:'barn',label:'Chạm nhà kho để sao bay'},
        {kind:'extra',type:'mushrooms',effect:'tree',label:'Chạm cụm nấm để lá bay'},
        {kind:'extra',type:'well',effect:'pond',label:'Chạm giếng ước để tạo sóng'},
        {kind:'extra',type:'beehive',effect:'barn',label:'Chạm tổ ong để sao bay'},
        {kind:'extra',type:'wheelbarrow',effect:'barn',label:'Chạm xe trái cây để sao bay'}
    ];
    const mathProps=[
        {kind:'math',visual:()=>tower(['blue','yellow','red']),effect:'barn',label:'Chạm tháp hình để xem sao bay'},
        {kind:'extra',type:'windmill',effect:'barn',label:'Chạm cối xay gió để xem sao bay'},
        {kind:'atlas',type:'pond',label:'Chạm ao sen để tạo sóng'},
        {kind:'extra',type:'mushrooms',effect:'tree',label:'Chạm cụm nấm để lá bay'},
        {kind:'math',visual:()=>rings(['purple','yellow','green']),effect:'barn',label:'Chạm vòng màu để xem sao bay'},
        {kind:'extra',type:'beehive',effect:'barn',label:'Chạm tổ ong để sao bay'},
        {kind:'atlas',type:'tree',label:'Chạm cây táo để lá bay'},
        {kind:'extra',type:'well',effect:'pond',label:'Chạm giếng ước để tạo sóng'},
        {kind:'math',visual:()=>cubeStackVisual({heights:[[2,1],[1,1]]}),effect:'barn',label:'Chạm khối hình để xem sao bay'},
        {kind:'extra',type:'flowerbed',effect:'tree',label:'Chạm luống hoa để lá bay'},
        {kind:'atlas',type:'barn',label:'Chạm nhà kho để sao bay'},
        {kind:'extra',type:'wheelbarrow',effect:'barn',label:'Chạm xe trái cây để sao bay'},
        {kind:'math',visual:()=>tower(['green','red','blue','yellow']),effect:'barn',label:'Chạm tháp hình để xem sao bay'},
        {kind:'extra',type:'pond',effect:'pond',label:'Chạm ao sen để tạo sóng'},
        {kind:'math',visual:()=>rings(['green','red','blue']),effect:'barn',label:'Chạm vòng màu để xem sao bay'},
        {kind:'extra',type:'mushrooms',effect:'tree',label:'Chạm cụm nấm để lá bay'},
        {kind:'extra',type:'windmill',effect:'barn',label:'Chạm cối xay gió để sao bay'},
        {kind:'extra',type:'flowerbed',effect:'tree',label:'Chạm luống hoa để lá bay'}
    ];
    const propList=gardenSubject==='math'?mathProps:phonicsProps;
    const tuftPositions=[[0.22,30],[0.76,82],[0.18,80],[0.74,26],[0.26,28]];
    for(let i=0;i<count-1;i++) {
        const spec=propList[i%propList.length];
        const prop=document.createElement('button');prop.type='button';
        const effect=spec.effect||spec.type;
        prop.className=`farm-prop farm-prop--${effect}`;
        prop.dataset.farmEffect=effect;
        prop.style.left=`${farmNodeX(i)+farmGap*.52}px`;
        prop.style.top=`${i%2?79:28}%`;
        prop.setAttribute('aria-label',spec.label);
        if(spec.kind==='atlas')prop.append(farmPropArt(spec.type));
        else if(spec.kind==='extra')prop.append(farmPropArt(spec.type,spec.type!=='pond'));
        else{const art=thinkingVisual(spec.visual());art.style.width=art.style.height='100%';prop.append(art);}
        world.append(prop);
        const [tx,ty]=tuftPositions[i%tuftPositions.length];
        const tuft=document.createElement('span');tuft.className='farm-grass-tuft';tuft.setAttribute('aria-hidden','true');
        tuft.style.left=`${farmNodeX(i)+farmGap*tx}px`;tuft.style.top=`${i%2?ty:108-ty}%`;world.append(tuft);
    }
    for(const [type,box] of Object.entries({barn:[.01,.01,.16,.24],tree:[.76,.01,.23,.23]})) {
        const hit=document.createElement('button');hit.type='button';hit.className='farm-image-hit';hit.dataset.farmEffect=type;hit.dataset.box=JSON.stringify(box);hit.setAttribute('aria-label',{barn:'Nhà kho trong trang trại',tree:'Vườn cây trong trang trại',pond:'Ao sen trong trang trại'}[type]);world.append(hit);
    }
    return world;
}
function drawFarmRoad(view) {
    const world=view.querySelector('.farm-trail'),svg=world.querySelector('.farm-road');
    const w=world.offsetWidth,h=world.offsetHeight;
    measureFarmPlayBand(view);
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    let d=`M ${farmNodeX(0)} ${farmNodeY(0)*h/100}`;
    for(let i=1;i<getMapLessons().length;i++) {const x=farmNodeX(i),prev=farmNodeX(i-1),y=farmNodeY(i)*h/100,py=farmNodeY(i-1)*h/100;d+=` C ${prev+farmGap*.55} ${py},${x-farmGap*.55} ${y},${x} ${y}`;}
    svg.replaceChildren();
    for(const cls of ['road-shadow','road-edge','road-sand','road-light']) {const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);path.setAttribute('class',cls);svg.append(path);}
    const road=svg.querySelector('.road-sand'),length=road.getTotalLength();
    for(let i=0;i<getMapLessons().length*7;i++) {
        const t=(i+.5)/(getMapLessons().length*7),point=road.getPointAtLength(length*t),next=road.getPointAtLength(Math.min(length,length*t+1));
        const angle=Math.atan2(next.y-point.y,next.x-point.x),offset=(i%2?1:-1)*(11+(i%3)*3);
        const stone=document.createElementNS(svg.namespaceURI,'ellipse');
        stone.setAttribute('cx',point.x-Math.sin(angle)*offset);stone.setAttribute('cy',point.y+Math.cos(angle)*offset);stone.setAttribute('rx',2+i%2);stone.setAttribute('ry',1.3);stone.setAttribute('class','road-pebble');svg.append(stone);
    }
    world.querySelectorAll('.garden-plant').forEach((node,i)=>node.style.top=`${farmNodeY(i)}%`);
    // Fit scenery in the horizontal gap, rather than under a neighbouring level label.
    const nodes=[...world.querySelectorAll('.garden-plant')];
    const nodeWidth=Math.max(...nodes.map(node=>node.getBoundingClientRect().width));
    const sceneryWidth=Math.max(44,farmGap-nodeWidth-24);
    world.querySelectorAll('.farm-prop').forEach((prop,i)=>{
        prop.style.removeProperty('width');prop.style.removeProperty('height');
        const size=Math.min(parseFloat(getComputedStyle(prop).width),sceneryWidth);
        prop.style.width=prop.style.height=`${size}px`;
        prop.style.left=`${farmNodeX(i)+farmGap*.5}px`;
    });
    world.querySelectorAll('.farm-friend').forEach((friend,i)=>{
        const size=Math.min(i?70:55,sceneryWidth);
        friend.style.left=`${farmNodeX(i)+farmGap*.5-size/2}px`;
        friend.style.width=friend.style.height=`${size}px`;
    });
    const scale=Math.max(w/farmMapSize.width,h/farmMapSize.height),ox=(w-farmMapSize.width*scale)/2,oy=(h-farmMapSize.height*scale)/2;
    world.querySelectorAll('.farm-image-hit').forEach(hit=>{const [x,y,bw,bh]=JSON.parse(hit.dataset.box);Object.assign(hit.style,{left:`${ox+x*farmMapSize.width*scale}px`,top:`${oy+y*farmMapSize.height*scale}px`,width:`${bw*farmMapSize.width*scale}px`,height:`${bh*farmMapSize.height*scale}px`});});
}
function moveFarmRegion(direction) {
    const view=document.getElementById('choices');
    view.scrollBy({left:direction*Math.min(view.clientWidth*.72,farmGap*2),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function setupFarmExplore() {
    farmAbort=new AbortController();const signal=farmAbort.signal,view=document.getElementById('choices');
    view.setAttribute('aria-label','Con đường vần uốn lượn. Vuốt hoặc kéo trang trại để khám phá.');
    const update=()=>{
        const max=view.scrollWidth-view.clientWidth;
        gardenPage=Math.max(0,Math.min(getMapLessons().length-1,Math.round(view.scrollLeft/farmGap)));
        document.getElementById('garden-previous').disabled=view.scrollLeft<=2;
        document.getElementById('garden-next').disabled=view.scrollLeft>=max-2;
        document.querySelector('.garden-position').textContent='Đường khám phá';
        if(gardenSubject==='math')syncMathSections(Math.max(0,Math.min(thinkingLessons.length-1,Math.round((view.scrollLeft+view.clientWidth/2-farmStart)/farmGap))));
        if (view.scrollLeft > 60) farmExplored = true;
        const hint = document.querySelector('.farm-swipe-hint');
        if (hint) hint.hidden = farmExplored;
        try{localStorage.setItem(gardenSubject === 'math' ? 'vuon-van:math-page' : 'vuon-van:garden-page',String(gardenPage));}catch{}
    };
    const world=view.querySelector('.farm-trail');
    document.querySelectorAll('.farm-friend').forEach((friend,i)=>{world.append(friend);Object.assign(friend.style,{position:'absolute',left:`${farmNodeX(0)+farmGap*(i?.75:.18)}px`,top:`${i?50:18}%`,right:'auto',bottom:'auto'});});
    drawFarmRoad(view);view.scrollLeft=gardenPage*farmGap;update();
    view.addEventListener('scroll',update,{signal,passive:true});
    let drag=null,suppressClick=false;
    view.addEventListener('pointerdown',e=>{suppressClick=false;delete view.dataset.dragged;if(e.pointerType!=='mouse'||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,left:view.scrollLeft,moved:false};},{signal});
    view.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<9)return;if(!drag.moved){drag.moved=true;view.setPointerCapture(e.pointerId);document.body.classList.add('farm-dragging');}view.scrollLeft=drag.left-dx;e.preventDefault();},{signal});
    const end=e=>{if(!drag||drag.id!==e.pointerId)return;suppressClick=drag.moved;view.dataset.dragged=String(suppressClick);drag=null;document.body.classList.remove('farm-dragging');if(view.hasPointerCapture(e.pointerId))view.releasePointerCapture(e.pointerId);};
    window.addEventListener('pointerup',end,{signal});view.addEventListener('pointercancel',end,{signal});
    view.addEventListener('lostpointercapture',()=>{drag=null;document.body.classList.remove('farm-dragging');},{signal});
    view.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},{signal,capture:true});
    view.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();moveFarmRegion(e.key==='ArrowRight'?1:-1);}},{signal});
    view.addEventListener('focusin',e=>{if(!e.target.matches('.garden-plant,.farm-prop'))return;const r=e.target.getBoundingClientRect();if(r.left<0||r.right>innerWidth)view.scrollTo({left:e.target.offsetLeft-view.clientWidth/2,behavior:'instant'});},{signal});
    const resize=new ResizeObserver(()=>{drawFarmRoad(view);update();});resize.observe(view);signal.addEventListener('abort',()=>resize.disconnect(),{once:true});
}
function clearFarmReactions() {
    for (const effect of farmEffects) effect.remove();
    farmEffects.clear();
    document.querySelectorAll('[data-reacting]').forEach(target => {
        clearTimeout(target.farmReactionTimer);
        delete target.dataset.reacting;
        const actor = target.querySelector('.farm-prop-art, svg') || target;
        actor.getAnimations().filter(animation => animation.id === 'farm-reaction').forEach(animation => animation.cancel());
    });
}
function reactFarm(target, type, point) {
    if (document.hidden || !target.isConnected || target.disabled) return;
    const now = performance.now();
    if (now - (target.farmLastTap ?? -Infinity) < 280) return;
    target.farmLastTap = now;
    target.dataset.reacting = 'true';
    clearTimeout(target.farmReactionTimer);
    target.farmReactionTimer = setTimeout(() => delete target.dataset.reacting, 950);
    farmSounds.play(type);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const actor = target.querySelector('.farm-prop-art, svg') || target;
    actor.getAnimations().filter(animation => animation.id === 'farm-reaction').forEach(animation => animation.cancel());
    // Grounded objects stay grounded; only the tree bends around its root.
    const frames = {
        tree: [{rotate:'0deg'}, {rotate:'-3deg',offset:.22}, {rotate:'2.4deg',offset:.5}, {rotate:'-1deg',offset:.75}, {rotate:'0deg'}],
        chick: [{rotate:'0deg',translate:'0 0'}, {rotate:'7deg',translate:'0 3px',offset:.3}, {rotate:'-3deg',translate:'0 -3px',offset:.65}, {rotate:'0deg',translate:'0 0'}],
        rabbit: [{translate:'0 0',scale:'1 1'}, {translate:'0 2px',scale:'1.03 .96',offset:.2}, {translate:'0 -9px',scale:'.98 1.03',offset:.5}, {translate:'0 0',scale:'1 1'}],
        butterfly: [{translate:'0 0',scale:'1 1'}, {translate:'8px -13px',scale:'.82 1',offset:.3}, {translate:'13px -17px',scale:'1 1',offset:.55}, {translate:'0 0',scale:'1 1'}],
    };
    if (!reduced && frames[type] && !target.classList.contains('farm-image-hit')) {
        actor.animate(frames[type], {duration:720,easing:'ease-out',id:'farm-reaction'});
    }
    target.querySelectorAll('.farm-effect').forEach(effect => {effect.remove();farmEffects.delete(effect);});
    if (type === 'butterfly') return;
    const effect = document.createElement('span');
    effect.className = `farm-effect farm-effect--${type}`;
    effect.setAttribute('aria-hidden','true');
    const r = target.getBoundingClientRect();
    if (type === 'pond') {
        // The atlas water lies in the central ellipse, not across its transparent square.
        const x = point ? (point.x - r.left) / r.width : .5;
        const y = point ? (point.y - r.top) / r.height : .55;
        effect.style.setProperty('--water-x', `${Math.max(20,Math.min(80,(x-.16)/.68*100))}%`);
        effect.style.setProperty('--water-y', `${Math.max(24,Math.min(76,(y-.40)/.30*100))}%`);
    }
    const imageContact = point && target.classList.contains('farm-image-hit')
        ? {x:Math.max(10,Math.min(90,(point.x-r.left)/r.width*100)),y:Math.max(10,Math.min(85,(point.y-r.top)/r.height*100))} : null;
    if (type === 'barn' && imageContact) {effect.style.setProperty('--contact-x', `${imageContact.x}%`);effect.style.setProperty('--contact-y', `${imageContact.y}%`);}
    const count = type === 'tree' ? 4 : type === 'pond' ? 3 : 2;
    for (let i = 0; i < count; i++) {
        const part = document.createElement('i');
        part.style.setProperty('--i',i);
        part.style.setProperty('--fall-x',`${(i%2?1:-1)*(12+i*5)}px`);
        if (type === 'tree') {
            part.style.left = `${imageContact ? imageContact.x+(i-1.5)*5 : 25+i*16}%`;
            part.style.top = `${imageContact ? imageContact.y-5+(i%2)*5 : 20+(i%2)*11}%`;
        }
        effect.append(part);
    }
    while (farmEffects.size >= 4) {const oldest=farmEffects.values().next().value;oldest.remove();farmEffects.delete(oldest);}
    target.append(effect);farmEffects.add(effect);
    setTimeout(() => {effect.remove();farmEffects.delete(effect);},1100);
}

document.addEventListener('click',e=>{const actor=e.target.closest('[data-farm-effect]');if(actor)reactFarm(actor,actor.dataset.farmEffect,e.detail?{x:e.clientX,y:e.clientY}:null);});
// Parent settings dismiss naturally without intercepting a child's next action.
document.addEventListener('pointerdown',event=>{
    const settings=document.getElementById('audio-settings');
    if(settings?.open&&!settings.contains(event.target)) settings.open=false;
},{passive:true});
document.addEventListener('keydown',event=>{
    const settings=document.getElementById('audio-settings');
    if(event.key==='Escape'&&settings?.open){settings.open=false;settings.querySelector('summary').focus();}
});
