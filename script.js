(() => {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const header = $('#header'), menu = $('#menu'), toggle = $('#toggle');
  const links = all('#menu a'), sections = all('main section');
  document.documentElement.classList.add('js');
  if (window.lucide) lucide.createIcons();

  const setMenu = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });

  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 20);
    $('#top').classList.toggle('show', scrollY > 600);
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .35).pop() || sections[0];
    links.forEach(a => {
      const on = a.hash === '#' + current.id;
      a.classList.toggle('active', on);
      on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const reveals = all('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .08 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('in'));
})();
