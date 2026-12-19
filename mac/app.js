const tabs = Array.from(document.querySelectorAll('[role=tab]'));
function selectTab(target) {
  for (const tab of tabs) {
    const selected = tab === target;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  }
}
tabs.forEach((tab,i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => {
    const n = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
    if(n === undefined) return;
    e.preventDefault();
    const next = tabs[(n+tabs.length)%tabs.length];
    selectTab(next);
    next.focus();
  });
});
const modal = document.querySelector('dialog');
const content = modal.querySelector('div');
modal.querySelector('button').onclick = () => modal.close();
modal.addEventListener('close',()=>content.replaceChildren());
modal.addEventListener('click', e=>{ if (e.target===modal) modal.close(); });
for (const link of document.querySelectorAll('[data-zoom],#watch')) {
  link.addEventListener('click', e => {
    if(!modal.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const demo = link.id === 'watch';
    const media = document.createElement(demo?'video':'img');
    if(demo && !media.canPlayType('video/mp4')) return;
    e.preventDefault();
    if (demo) {
      media.controls=true;
      media.autoplay=true;
      media.playsInline=true;
    } else media.alt = link.querySelector('img')?.alt || link.closest('section').querySelector('img').alt;
    media.src=link.href;
    content.replaceChildren(media);
    modal.showModal();
  });
}
