const reportData = {
  title: 'Геотехникийн аюулыг мэдээлэх тайлан',
  date: '2026.03.18',
  mine: 'Барууннаран (баруун) уурхай',
  hazard: 'Цууралт',
  location: 'Баруун уурхайн урд хаягдлын овоолго',
  ramp: '6',
  rl: '1551',
  risk: 'Level-1'
};

const riskSelect = document.getElementById('riskSelect');
const riskBadge = document.getElementById('riskBadge');
const riskStrip = document.getElementById('riskStrip');
const editToggle = document.getElementById('editToggle');
const printBtn = document.getElementById('printBtn');
const printedDate = document.getElementById('printedDate');
const editableNodes = [...document.querySelectorAll('[contenteditable]')];
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

const riskLabels = {
  'Level-1': 'TARP Level 1',
  'Level-2': 'TARP Level 2',
  'Level-3': 'TARP Level 3',
  'Level-4': 'TARP Level 4'
};

let editMode = false;

function setPrintedDate() {
  const now = new Date();
  printedDate.textContent = now.toLocaleDateString('mn-MN', {
    year: 'numeric', month: '2-digit', day: '2-digit'
  });
}

function updateRisk(value) {
  riskBadge.textContent = riskLabels[value] || value;
  riskBadge.dataset.level = value;
  riskStrip.dataset.level = value;
  riskSelect.dataset.level = value;
}

function toggleEditMode() {
  editMode = !editMode;
  editableNodes.forEach(node => node.setAttribute('contenteditable', String(editMode)));
  editToggle.textContent = editMode ? 'Засвар дуусгах' : 'Засварлах горим';
  document.body.classList.toggle('is-editing', editMode);
}

function openLightbox(frame) {
  const img = frame.querySelector('img');
  if (!img) return;
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightboxCaption.textContent = frame.dataset.caption || img.alt || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

riskSelect.addEventListener('change', event => updateRisk(event.target.value));
editToggle.addEventListener('click', toggleEditMode);
printBtn.addEventListener('click', () => window.print());
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox();
});

document.querySelectorAll('.clickable').forEach(frame => {
  frame.addEventListener('click', () => openLightbox(frame));
});

setPrintedDate();
updateRisk(reportData.risk);
