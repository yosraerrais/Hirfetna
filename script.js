'use strict';

// Coordonnées officielles du projet. Les champs vides sont masqués dans le pied de page.
const CONTACT_EMAIL = '';
const SOCIAL_LINKS = [
  // { label: 'إنستغرام', url: 'https://www.instagram.com/votre-compte/' },
];

const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobileLayout = window.matchMedia('(max-width: 760px)');
const languagePicker = document.querySelector('#site-language');
const languageSummary = languagePicker.querySelector('summary');
const languageFlag = languageSummary.querySelector('.language-flag');
const languageCode = languageSummary.querySelector('.language-code');
const languageButtons = languagePicker.querySelectorAll('[data-language]');
const translatedElements = document.querySelectorAll('[data-i18n]');
const languageLocales = { ar: 'ar-TN', fr: 'fr', en: 'en' };
const languagePreference = 'hirfetna-language';
let currentLanguage = 'ar';

function translate(key) {
  return translations[key][currentLanguage];
}

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', translate(open ? 'menuClose' : 'menuOpen'));
  navigation.hidden = mobileLayout.matches && !open;
  if (navigation.hidden) languagePicker.open = false;
}

function updateMenuLayout() {
  header.classList.toggle('has-toggle', mobileLayout.matches);
  menuToggle.hidden = !mobileLayout.matches;
  setMenu(false);
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});
navigation.addEventListener('click', event => {
  if (mobileLayout.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.target.closest?.('.gallery-lightbox')) return;
  if (languagePicker.open) {
    languagePicker.open = false;
    languageSummary.focus();
  } else if (menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!languagePicker.contains(event.target)) languagePicker.open = false;
});
mobileLayout.addEventListener('change', updateMenuLayout);
updateMenuLayout();

const navLinks = [...navigation.querySelectorAll('a:not(.nav-contact)')];
const trackedHrefSet = new Set(navLinks.map(link => link.hash));
const sections = [...document.querySelectorAll('main > section[id]')];

function updateCurrentSection() {
  const headerBottom = header.getBoundingClientRect().bottom;
  const triggerLine = headerBottom + Math.min(window.innerHeight * 0.25, 180);

  let activeSection = null;

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= triggerLine && rect.bottom > headerBottom + 12) {
      activeSection = section;
    }
  }

  // Fallback when scrolled near the bottom of the document so the last visible section wins
  if (!activeSection && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    activeSection = sections.findLast(section => trackedHrefSet.has('#' + section.id)) || null;
  }

  const activeHref = activeSection ? '#' + activeSection.id : '';
  const hasMatchingNavLink = activeHref && trackedHrefSet.has(activeHref);

  navLinks.forEach(link => {
    if (hasMatchingNavLink && link.hash === activeHref) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', updateCurrentSection, { passive: true });
window.addEventListener('resize', updateCurrentSection);
window.addEventListener('load', updateCurrentSection);
updateCurrentSection();

const email = CONTACT_EMAIL.trim();
const footerContact = document.querySelector('#footer-contact');
const footerEmail = document.querySelector('#footer-email');
const footerSocial = document.querySelector('#footer-social');
const instructions = document.querySelector('#contact-instructions');

if (email) {
  footerEmail.href = 'mailto:' + email;
  footerEmail.textContent = email;
  footerEmail.hidden = false;
}
for (const { label, url } of SOCIAL_LINKS) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = url;
  link.textContent = label;
  item.append(link);
  footerSocial.append(item);
}
footerSocial.hidden = SOCIAL_LINKS.length === 0;
footerContact.hidden = !email && footerSocial.hidden;

const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
const preparedMessage = document.querySelector('#prepared-message');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const messageInput = document.querySelector('#contact-message');
const requiredMessages = {
  name: 'requiredName',
  email: 'requiredEmail',
  message: 'requiredMessage',
};
let feedbackKey = '';
form.hidden = false;

form.addEventListener('invalid', event => {
  const field = event.target;
  if (field.validity.valueMissing) field.setCustomValidity(translate(requiredMessages[field.name]));
  else if (field === emailInput && field.validity.typeMismatch) field.setCustomValidity(translate('invalidEmail'));
}, true);

function composeMessage() {
  const subject = translate('emailSubject');
  const body = [translate('emailGreeting'), messageInput.value.trim(), nameInput.value.trim() + '\n' + emailInput.value.trim()].join('\n\n');
  return { subject, body };
}

function updatePreparedMessage({ subject, body }) {
  preparedMessage.value = translate('emailSubjectLabel') + subject + '\n\n' + body;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  nameInput.setCustomValidity(nameInput.value.trim() ? '' : translate('requiredName'));
  messageInput.setCustomValidity(messageInput.value.trim() ? '' : translate('requiredMessage'));
  if (!form.reportValidity()) return;

  const { subject, body } = composeMessage();
  if (email) {
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    feedbackKey = 'emailSend';
  } else {
    updatePreparedMessage({ subject, body });
    preparedMessage.hidden = false;
    preparedMessage.focus();
    preparedMessage.select();
    feedbackKey = 'readyToCopy';
  }
  feedback.textContent = translate(feedbackKey);
});

form.addEventListener('input', event => {
  if (event.target.readOnly) return;
  event.target.setCustomValidity('');
  feedbackKey = '';
  feedback.textContent = '';
  preparedMessage.hidden = true;
});

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = languageLocales[language];
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  languageFlag.dataset.flag = language;
  languageCode.textContent = language.toUpperCase();
  languageButtons.forEach(button => {
    const selected = button.dataset.language === language;
    button.setAttribute('aria-pressed', String(selected));
    if (selected) {
      languageSummary.setAttribute('aria-label', translate('languageLabel') + ': ' + button.textContent.trim());
    }
  });

  translatedElements.forEach(element => {
    const text = translate(element.dataset.i18n);
    const attribute = element.dataset.i18nAttr;
    if (attribute) element.setAttribute(attribute, text);
    else element.textContent = text;
  });
  setMenu(menuToggle.getAttribute('aria-expanded') === 'true');
  if (email) {
    const contactLink = footerEmail.cloneNode(true);
    contactLink.removeAttribute('id');
    instructions.replaceChildren(translate('emailBefore'), contactLink, translate('emailAfter'));
  } else {
    instructions.textContent = translate('contactDemo');
  }
  [nameInput, emailInput, messageInput].forEach(field => field.setCustomValidity(''));
  if (feedbackKey) feedback.textContent = translate(feedbackKey);
  if (!preparedMessage.hidden) updatePreparedMessage(composeMessage());
  refreshGalleryLanguage();
  refreshMapLanguage();

  const yearLocale = language === 'ar' ? 'ar-TN-u-ca-gregory-nu-arab' : languageLocales[language];
  document.querySelector('#year').textContent = new Intl.DateTimeFormat(yearLocale, { year: 'numeric' }).format(new Date());
  updateCurrentSection();
}

function setupGallery() {
  const gallery = document.querySelector('#galerie');
  const viewport = gallery.querySelector('.gallery-viewport');
  const track = gallery.querySelector('.gallery-track');
  const photos = [...track.querySelectorAll('.gallery-photo')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lightbox = gallery.querySelector('#gallery-lightbox');
  const image = lightbox.querySelector('#gallery-lightbox-image');
  const caption = lightbox.querySelector('#gallery-lightbox-caption');
  const position = lightbox.querySelector('#gallery-lightbox-position');
  const controls = lightbox.querySelector('.gallery-lightbox-controls');
  const copies = [];
  let currentPhoto = 0;
  let opener;
  let cycleWidth = 0;
  let onScreen = !('IntersectionObserver' in window);
  let pointerDown = false;
  let resumeAt = 0;
  let frame = 0;
  let lastFrame = 0;
  let offset = 0;

  function formatNumber(number) {
    const numberingSystem = currentLanguage === 'ar' ? 'arab' : 'latn';
    return new Intl.NumberFormat(languageLocales[currentLanguage], { numberingSystem }).format(number);
  }

  function showPhoto(index) {
    const total = photos.length;
    currentPhoto = (index + total) % total;
    const photo = photos[currentPhoto];
    image.src = photo.href;
    caption.textContent = photo.querySelector('.gallery-caption').textContent;
    position.textContent = translate('galleryPosition')
      .replace('{current}', formatNumber(currentPhoto + 1))
      .replace('{total}', formatNumber(total));
  }

  photos.forEach((photo, index) => {
    photo.dataset.photoIndex = index;
    if (typeof lightbox.showModal === 'function') photo.setAttribute('aria-haspopup', 'dialog');
  });

  function resizeTrack() {
    const numberOfPhotos = photos.length;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    cycleWidth = (photos[0].getBoundingClientRect().width + gap) * numberOfPhotos;
    const requiredCopies = reducedMotion.matches ? 0 : Math.ceil(viewport.clientWidth / cycleWidth);

    while (copies.length < requiredCopies) {
      const items = photos.map(photo => {
        const item = photo.parentElement.cloneNode(true);
        item.setAttribute('aria-hidden', 'true');
        item.querySelector('a').tabIndex = -1;
        return item;
      });
      track.append(...items);
      copies.push(items);
    }
    while (copies.length > requiredCopies) copies.pop().forEach(item => item.remove());

    if (copies.length) viewport.scrollLeft %= cycleWidth;
    offset = viewport.scrollLeft;
  }

  function advance(time) {
    const elapsed = lastFrame ? Math.min(time - lastFrame, 40) : 0;
    lastFrame = time;
    if (!pointerDown && time >= resumeAt && !lightbox.open && !viewport.querySelector(':focus-visible')) {
      if (Math.abs(viewport.scrollLeft - offset) >= 1) offset = viewport.scrollLeft;
      offset = (offset + elapsed * .045) % cycleWidth;
      viewport.scrollLeft = offset;
    }
    frame = requestAnimationFrame(advance);
  }

  function syncMotion() {
    const enabled = !reducedMotion.matches;
    viewport.classList.toggle('is-playing', enabled);
    if (enabled && onScreen) {
      if (!frame) frame = requestAnimationFrame(advance);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      offset = viewport.scrollLeft;
    }
  }

  viewport.addEventListener('pointerdown', () => { pointerDown = true; });
  function endPointerInteraction(event) {
    if (!pointerDown) return;
    pointerDown = false;
    resumeAt = performance.now() + (event.pointerType === 'touch' ? 850 : 150);
  }
  window.addEventListener('pointerup', endPointerInteraction);
  window.addEventListener('pointercancel', endPointerInteraction);
  viewport.addEventListener('wheel', event => {
    if (event.deltaX || event.shiftKey) resumeAt = performance.now() + 500;
  }, { passive: true });
  window.addEventListener('resize', resizeTrack);
  reducedMotion.addEventListener('change', () => {
    resizeTrack();
    syncMotion();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncMotion();
    });
    observer.observe(viewport);
  }
  resizeTrack();
  syncMotion();

  if (typeof lightbox.showModal === 'function') {
    track.addEventListener('click', event => {
      const photo = event.target.closest('.gallery-photo');
      if (!photo || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = photo;
      showPhoto(Number(photo.dataset.photoIndex));
      lightbox.showModal();
    });
    lightbox.querySelector('[data-lightbox="close"]').addEventListener('click', () => lightbox.close());
    controls.querySelector('[data-lightbox="previous"]').addEventListener('click', () => showPhoto(currentPhoto - 1));
    controls.querySelector('[data-lightbox="next"]').addEventListener('click', () => showPhoto(currentPhoto + 1));
    lightbox.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const nextKey = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      showPhoto(currentPhoto + (event.key === nextKey ? 1 : -1));
    });
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  }

  return () => {
    for (const items of copies) {
      for (const item of items) {
        const label = item.querySelector('.gallery-caption');
        label.textContent = translate(label.dataset.i18n);
      }
    }
    if (lightbox.open) showPhoto(currentPhoto);
  };
}

const refreshGalleryLanguage = setupGallery();

function setupFooterMap() {
  const section = document.querySelector('.footer-map');
  const map = section.querySelector('svg');
  const label = section.querySelector('.footer-map-label');
  const svgNamespace = 'http://www.w3.org/2000/svg';
  let hoveredCode;
  let focusedCode;
  let touchedCode;

  const regions = tunisiaGovernorates.map(governorate => {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', governorate.path);
    path.setAttribute('role', 'img');
    path.setAttribute('tabindex', '0');
    path.dataset.region = governorate.region;
    path.dataset.code = governorate.code;
    map.append(path);

    return { governorate, path };
  });

  function updateTooltip() {
    const code = hoveredCode || focusedCode || touchedCode;
    label.hidden = !code;
    for (const { governorate, path } of regions) {
      const highlighted = governorate.code === code;
      path.classList.toggle('is-highlighted', highlighted);
      if (!highlighted) continue;
      label.textContent = governorate.names[currentLanguage];
      label.style.setProperty('--region-x', `${governorate.x / map.viewBox.baseVal.width * 100}%`);
      label.style.setProperty('--region-y', `${governorate.y / map.viewBox.baseVal.height * 100}%`);
    }
  }

  map.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    touchedCode = undefined;
    hoveredCode = event.target.dataset.code;
    updateTooltip();
  });
  map.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch') return;
    hoveredCode = map.contains(event.relatedTarget) ? event.relatedTarget.dataset.code : undefined;
    updateTooltip();
  });
  map.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    focusedCode = event.target.dataset.code;
    updateTooltip();
  });
  map.addEventListener('focusout', () => {
    focusedCode = undefined;
    updateTooltip();
  });
  map.addEventListener('pointerup', event => {
    if (event.pointerType !== 'touch') return;
    const { code } = event.target.dataset;
    touchedCode = touchedCode === code ? undefined : code;
    updateTooltip();
  });
  document.addEventListener('pointerdown', event => {
    if (!touchedCode || map.contains(event.target)) return;
    touchedCode = undefined;
    updateTooltip();
  });
  section.hidden = false;

  return () => {
    for (const { governorate, path } of regions) {
      path.setAttribute('aria-label', governorate.names[currentLanguage]);
    }
    updateTooltip();
  };
}

const refreshMapLanguage = setupFooterMap();

function setupPageMotion() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealing');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });

  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

function setupPhotoTilt() {
  const motionAllowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.querySelectorAll('[data-photo-tilt]').forEach(scene => {
    const layers = scene.querySelector('.photo-scene-depth');

    function resetTilt() {
      layers.style.removeProperty('--photo-tilt-x');
      layers.style.removeProperty('--photo-tilt-y');
    }

    scene.addEventListener('pointermove', event => {
      if (!motionAllowed.matches || event.pointerType === 'touch') return;
      const bounds = scene.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)) - .5;
      const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)) - .5;
      layers.style.setProperty('--photo-tilt-x', `${-y * 15}deg`);
      layers.style.setProperty('--photo-tilt-y', `${x * 18}deg`);
    });
    scene.addEventListener('pointerleave', resetTilt);
    scene.addEventListener('pointercancel', resetTilt);
    motionAllowed.addEventListener('change', resetTilt);
  });
}

function setupMobileTeamCarousel() {
  const teamGrid = document.querySelector('.team-grid');
  if (!teamGrid) return;

  const baseCards = [...teamGrid.children];
  const mobileCarouselQuery = window.matchMedia('(max-width: 520px)');
  let clonedBatch = [];

  function syncCarousel() {
    const shouldClone = mobileCarouselQuery.matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (shouldClone && clonedBatch.length === 0) {
      clonedBatch = baseCards.map(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        return clone;
      });
      teamGrid.append(...clonedBatch);
    } else if (!shouldClone && clonedBatch.length > 0) {
      clonedBatch.forEach(clone => clone.remove());
      clonedBatch = [];
    }
  }

  mobileCarouselQuery.addEventListener('change', syncCarousel);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', syncCarousel);
  syncCarousel();
}

setupMobileTeamCarousel();

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(languagePreference);
} catch {
  // Language switching is still available when browser storage is disabled.
}
applyLanguage(Object.hasOwn(languageLocales, savedLanguage) ? savedLanguage : currentLanguage);
setupPageMotion();
setupPhotoTilt();
languagePicker.hidden = false;
languagePicker.addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  applyLanguage(button.dataset.language);
  languagePicker.open = false;
  languageSummary.focus();
  try {
    localStorage.setItem(languagePreference, currentLanguage);
  } catch {
    // The selected language remains active until the page is reloaded.
  }
});
