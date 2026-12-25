(() => {
  'use strict';
  const root = document.documentElement;
  const main = document.querySelector('main');
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const CustomEase = window.CustomEase;
  if (!main || !gsap || !ScrollTrigger || !CustomEase) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create('ugokiOut', '0.16,1,0.3,1');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const allowed = () => !media.matches && !root.classList.contains('motion-off');
  const rail = document.createElement('div');
  rail.className = 'motion-progress';
  rail.setAttribute('aria-hidden','true');
  document.body.prepend(rail);

  const demo = main.querySelector('.hero > .demo');
  let backplate;
  if (demo) {
    backplate = document.createElement('span');
    backplate.className = 'hero-backplate';
    backplate.setAttribute('aria-hidden', 'true');
    demo.prepend(backplate);
  }
  const animated = new WeakSet();
  const bound = new Map();
  const running = new Map();
  let scrollEffects = [];
  let enabled = false;
  let hasEnabled = false;
  let refreshFrame = 0;
  function clear(node) {
    gsap.set(node, {clearProps: 'transform,opacity'});
  }
  function reveal(node, delay = 0, y = 18) {
    if (!enabled || !node.isConnected || animated.has(node)) return;
    animated.add(node);
    const tween = gsap.fromTo(node, {opacity: .55, y},
      {opacity: 1, y: 0, duration: .56, delay, ease: 'ugokiOut',
       overwrite: 'auto', onComplete: () => {running.delete(node); clear(node);}});
    running.set(node, tween);
  }
  function unbind(node) {
    bound.get(node)?.kill();
    bound.delete(node);
    running.get(node)?.kill();
    running.delete(node);
    clear(node);
  }
  function watch(node, delay = 0, y = 18, skipVisible = false) {
    if (!enabled || !node || !node.isConnected || animated.has(node) || bound.has(node)) return;
    if (skipVisible && node.getBoundingClientRect().top < innerHeight) {
      animated.add(node); return;
    }
    // The element is never hidden prior to entering the viewport.
    const trigger = ScrollTrigger.create({
      trigger: node, start:'top 92%', once:true,
      onEnter: () => reveal(node, delay, y)
    });
    bound.set(node, trigger);
  }
  function group(nodes, skipVisible = false, maxStagger = 5) {
    [...nodes].filter(n => n && !n.hidden).forEach((n,i) => watch(n,(i % maxStagger)*.05,18,skipVisible));
  }
  const selectors = [
    'main > h1','main > .row > h1','main > p',
    '.home > section.block > .row',
    '.home > section.block > h2',
    '.home > section.block > .half:first-child > h2',
    '.home > section.block > .half:first-child > p',
    '.home > section.block > .half:first-child > form',
    '.home .mini','.home .step h3','.home .step p',
    '.home .kits > .grid > article','.home .example-teaser',
    '.home > section.dark.block > .wrap > h2',
    '.report-examples > .row','.report-examples > .example-intro',
    '.example-card','.block > h2','.block > h3',
    '.editor > #labForm','.editor > .lab-preview',
    '.docs-layout > .docs-nav','.docs-layout > .doc-article',
    '#templateGrid > article','#guides > *'
  ];
  function updateCards(skipVisible = false) {
    if (!enabled) return;
    for (const node of bound.keys()) if (!node.isConnected) unbind(node);
    // Do not delay search/filter results or rebuild preview content.
    const typing = document.activeElement?.matches('input, select, textarea');
    group(main.querySelectorAll('#patternGrid > .study, #recipeGrid > .recipe-card'),skipVisible || typing,3);
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
  }
  function enable() {
    if (enabled) return;
    enabled = true;
    root.classList.add('motion-enhanced');
    const skipVisible = hasEnabled || Boolean(location.hash);
    hasEnabled = true;
    if (main.classList.contains('home'))
      group(main.querySelectorAll('.hero > .half:first-child > *, .hero > .demo'),skipVisible);
    group(main.querySelectorAll(selectors.join(',')),skipVisible);
    updateCards(skipVisible);
    scrollEffects.push(gsap.to(rail,{scaleX:1,ease:'none',scrollTrigger:{
      start:0,end:'max',scrub:true
    }}));
    if (backplate && matchMedia('(min-width:921px)').matches)
      scrollEffects.push(gsap.to(backplate,{y:16,opacity:.82,ease:'none',scrollTrigger:{
        trigger:demo,start:'top top',end:'bottom top',scrub:.5
      }}));
  }
  function disable() {
    enabled = false;
    root.classList.remove('motion-enhanced');
    cancelAnimationFrame(refreshFrame);
    for (const node of [...bound.keys()]) unbind(node);
    for (const node of [...running.keys()]) unbind(node);
    scrollEffects.forEach(t => {t.scrollTrigger?.kill(); t.kill();});
    scrollEffects = [];
    clear(rail);
    if (backplate) clear(backplate);
    for (const dialog of document.querySelectorAll('dialog')) {
      gsap.killTweensOf(dialog); clear(dialog);
    }
  }
  function sync() { allowed() ? enable() : disable(); }
  const cardObserver = new MutationObserver(() => updateCards(false));
  for (const id of ['patternGrid','recipeGrid'])
    if (document.getElementById(id)) cardObserver.observe(document.getElementById(id),{childList:true});
  const dialogs = new MutationObserver(records => {
    for (const {target: dialog} of records) {
      gsap.killTweensOf(dialog); clear(dialog);
      if (enabled && dialog.open) gsap.fromTo(dialog,{opacity:.6,y:12},{
        opacity:1,y:0,duration:.32,ease:'ugokiOut',onComplete:()=>clear(dialog)});
    }
  });
  document.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
  const story = document.querySelector('.storyChart');
  if (story) {
    const steps = [...document.querySelectorAll('#story .step')];
    const setStep = () => steps.forEach((step,i)=>{
      step.classList.toggle('is-current',Number(story.dataset.stage)===i);
    });
    new MutationObserver(setStep).observe(story,{attributes:true,attributeFilter:['data-stage']});
    setStep();
  }
  addEventListener('motionchange',sync);
  media.addEventListener('change',sync);
  addEventListener('pageshow',sync);
  sync();
})();
