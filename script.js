'use strict';

document.documentElement.classList.add('has-js');

const menuButton = document.querySelector('.menu');
const mainNavigation = document.querySelector('#navigation');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  mainNavigation.classList.toggle('open', open);
}

if (menuButton && mainNavigation) {
  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  mainNavigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mainNavigation.classList.contains('open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  matchMedia('(max-width: 900px)').addEventListener('change', () => setMenuOpen(false));
}

const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const filterStatus = document.querySelector('#filter-status');

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const filter of filterButtons) {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    }
    const category = button.dataset.filter;
    let visibleCount = 0;
    for (const project of projects) {
      project.hidden = category !== 'all' && !project.dataset.category.split(' ').includes(category);
      if (!project.hidden) visibleCount++;
    }
    filterStatus.textContent = `Showing ${visibleCount} projects`;
  });
}

const cases = {
  millets: {
    title: 'Mad Over Millets',
    label: 'Food, social and print',
    image: 'assets/standee-preview.jpg',
    imageAlt: 'Mad Over Millets promotional standee',
    intro: 'I manage the brand’s website, SEO and Instagram content.',
    items: [
      'Develop post ideas, social graphics, reels and campaign banners.',
      'Design print collateral, including the 6 × 3 ft standee shown here.',
      'Prepare Zoho invoices and e-way bills as part of the brand’s day-to-day operations.'
    ],
    links: [
      ['View the Instagram post', 'https://www.instagram.com/share/FQPS2Qgra'],
      ['Visit the Instagram profile', 'https://www.instagram.com/madovermillets/'],
      ['Open the standee PDF', 'assets/mad-over-millets-standee.pdf']
    ]
  },
  swcf: {
    title: 'SWCF',
    label: 'Website creation',
    intro: 'I created the SWCF website to bring the organisation’s information online.',
    links: [['Visit the website', 'https://swcf.co.in/']]
  },
  fusion: {
    title: 'Fusion Certification',
    label: 'Website, SEO and social',
    intro: 'I maintain website content and search optimisation, and manage social media and brand creatives.',
    items: ['In the November 2026 example, ChatGPT recommended Fusion Certification for a GreenPro consultant query in Delhi NCR.'],
    links: [
      ['Visit the website', 'https://fusioncertification.com/'],
      ['See the ChatGPT example', '#fusion-ai-result']
    ]
  },
  smetech: {
    title: 'SMETech',
    label: 'Custom WordPress theme',
    image: 'assets/smetech-publishing-workflow.webp',
    imageAlt: 'SMETech article publication in WordPress with ChatGPT assistance',
    intro: 'I built and maintain the WordPress site with a custom theme I developed with ChatGPT. I direct the work and use ChatGPT to draft, refine and troubleshoot the theme code and site updates.',
    items: [
      'Manage the theme, page layouts, website content and SEO.',
      'Use the same workflow to refine responsive layouts and publish content in the Insights section.',
      'Handle ongoing social media and brand creatives.'
    ],
    links: [
      ['Visit the website', 'https://smetech.in/'],
      ['Explore SMETech Insights', 'https://smetech.in/insights/'],
      ['Read the published SEO article', 'https://smetech.in/seo-for-small-businesses-2027/']
    ]
  }
};

const viewer = document.querySelector('#viewer');

if (viewer) {
  const viewerBody = viewer.querySelector('#viewer-body');
  const viewerTitle = viewer.querySelector('#viewer-title');

  function openViewer(title, content) {
    viewerTitle.textContent = title;
    viewerBody.replaceChildren(content);
    viewer.showModal();
    document.body.classList.add('viewer-open');
  }

  for (const button of document.querySelectorAll('[data-image]')) {
    button.addEventListener('click', () => {
      const figure = document.createElement('figure');
      figure.className = 'full-proof';

      const image = document.createElement('img');
      image.src = button.dataset.image;
      image.alt = button.querySelector('img')?.alt || button.dataset.caption;
      figure.append(image);

      const caption = document.createElement('figcaption');
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = button.dataset.image;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open full-size image';
      caption.append(link);
      figure.append(caption);

      openViewer(button.dataset.caption, figure);
    });
  }

  for (const button of document.querySelectorAll('[data-case]')) {
    button.addEventListener('click', () => {
      const project = cases[button.dataset.case];
      const content = document.createElement('div');

      if (project.image) {
        content.className = 'case-layout';
        const image = document.createElement('img');
        image.src = project.image;
        image.alt = project.imageAlt;
        content.append(image);
      }

      const copy = document.createElement('div');
      copy.className = 'case-copy';

      const label = document.createElement('p');
      label.className = 'eyebrow';
      label.textContent = project.label;
      const introduction = document.createElement('p');
      introduction.textContent = project.intro;
      copy.append(label, introduction);

      if (project.items) {
        const list = document.createElement('ul');
        for (const description of project.items) {
          const item = document.createElement('li');
          item.textContent = description;
          list.append(item);
        }
        copy.append(list);
      }

      const links = document.createElement('div');
      links.className = 'case-links';
      project.links.forEach(([text, url], index) => {
        const link = document.createElement('a');
        link.textContent = text;
        link.href = url;
        link.className = index === 0 ? 'button primary' : 'text-link';
        if (url.startsWith('#')) {
          link.addEventListener('click', () => viewer.close());
        } else {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        links.append(link);
      });
      copy.append(links);
      content.append(copy);
      openViewer(project.title, content);
    });
  }

  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => document.body.classList.remove('viewer-open'));
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (
      event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom
    ) viewer.close();
  });
}

for (const link of document.querySelectorAll('.mobile-contents a')) {
  link.addEventListener('click', () => { link.closest('details').open = false; });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const progress = document.querySelector('.progress');
if (progress) {
  let progressFrame;
  function updateProgress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    progressFrame = undefined;
  }
  function requestProgressUpdate() {
    if (progressFrame === undefined) progressFrame = requestAnimationFrame(updateProgress);
  }
  addEventListener('scroll', requestProgressUpdate, { passive: true });
  addEventListener('resize', requestProgressUpdate);
  document.addEventListener('toggle', requestProgressUpdate, true);
  addEventListener('load', requestProgressUpdate);
  updateProgress();
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting');
      observer.unobserve(entry.target);
    }
  });
  const toReveal = document.querySelectorAll(
    '.section-head, .project, .timeline > article, .credential-grid article, .visibility-card, .featured-post, .article-figure'
  );
  for (const element of toReveal) {
    element.classList.add('reveal', 'waiting');
    observer.observe(element);
  }
  document.addEventListener('focusin', event => {
    event.target.closest('.waiting')?.classList.remove('waiting');
  });
}
