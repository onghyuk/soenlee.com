(() => {
  const data = window.siteContent;
  const baseURL = document.currentScript.src;
  const asset = path => new URL(path.replace(/^\//, ''), baseURL).href;
  if (!data) return;
  const element = (tag, text, className) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (className) e.className = className;
    return e;
  };
  const root = document.querySelector('main');
  if (root.dataset.page === 'home') {
    const info = data.exhibition;
    const figure = root.querySelector('figure');
    const photos = info.images || [];
    const caption = figure.querySelector('figcaption');
    if (photos.length && photos[0].src) {
      const photo = photos[0];
      const img = element('img', '', 'exhibition-image');
      img.alt = photo.alt || 'Exhibition installation view';
      img.style.objectPosition = photo.position || 'center';
      if (photo.mobilePosition) img.style.setProperty('--mobile-position', photo.mobilePosition);
      img.addEventListener('load', () => {
        document.body.classList.add('with-photo');
        if (photo.textColor === 'dark') document.body.classList.add('dark-type');
        figure.querySelector('.image-placeholder')?.remove();
      }, { once: true });
      img.addEventListener('error', () => img.remove(), { once: true });
      img.src = asset(photo.src);
      figure.insertBefore(img, caption);
    }
    caption.replaceChildren(
      element('p', info.title),
      element('p', info.exhibition, 'context'),
      element('p', info.venue, 'context')
    );
    if (photos[0]?.credit) caption.append(element('p', photos[0].credit, 'photo-credit'));
  }
  if (root.dataset.page === 'cv') {
    const content = root.querySelector('.cv-content');
    if (data.cv.sections.length) {
      content.replaceChildren();
      data.cv.sections.forEach(group => {
        const section = element('section', '', 'cv-group');
        section.append(element('h2', group.title));
        const list = element('dl', '', 'cv-list');
        group.entries.forEach(entry => {
          const row = element('div', '', 'cv-entry');
          row.append(element('dt', entry.year), element('dd', entry.text));
          list.append(row);
        });
        section.append(list);
        content.append(section);
      });
    }
    if (data.cv.pdf) {
      const link = element('a', 'Download CV (PDF)', 'download');
      link.href = asset(data.cv.pdf);
      content.append(link);
      if (!data.cv.sections.length) content.querySelector('.empty')?.remove();
    }
  }
  if (root.dataset.page === 'contact') {
    const contact = data.contact;
    if (contact.email) {
      const a = element('a', contact.email);
      a.href = 'mailto:' + contact.email;
      root.querySelector('#email').replaceChildren(a);
    }
    if (contact.instagram) {
      const a = element('a', '@' + contact.instagram.replace(/\/$/, '').split('/').pop());
      a.href = contact.instagram;
      root.querySelector('#instagram').replaceChildren(a);
    }
  }
})();
