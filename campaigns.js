(() => {
  const items = (window.metaProjects || []).filter(item => item?.title);
  if (!items.length) return;
  const grid = document.querySelector('.projects-grid');
  const add = (parent, tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  };
  const button = add(document.querySelector('.filters'),'button','filter','Meta Ads');
  button.dataset.filter = 'meta';
  button.setAttribute('aria-pressed','false');
  const cards = document.createDocumentFragment();
  for (const item of items) {
    const card = add(cards,'article','project campaign');
    card.dataset.category = 'meta';
    const art = add(card,'div','project-art marketing');
    add(art,'span','project-kind','Meta Ads');
    add(art,'strong','',item.highlight || 'Meta Ads');
    const body = add(card,'div','project-body');
    if (item.period) add(body,'small','',item.period);
    add(body,'h3','',item.title);
    add(body,'p','',item.result || item.goal);
    const details = add(body,'details');
    add(details,'summary','','Campaign details');
    if (item.result && item.goal) add(details,'p','','Goal · '+item.goal);
    if (item.work) add(details,'p','',item.work);
    if (item.image) {
      const img = add(details,'img');
      img.alt = item.title + ' campaign report';
      img.loading = 'lazy';
      img.src = item.image;
    }
    if (/^https:\/\//i.test(item.link)) add(details,'a','','View case study ↗').href=item.link;
  }
  grid.prepend(cards);
  document.querySelector('.stats strong').textContent=grid.querySelectorAll('.project').length;
})();
