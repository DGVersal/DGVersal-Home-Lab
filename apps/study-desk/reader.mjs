const el = id => document.getElementById(id);
const input = el('page');
const message = el('message');
const canvas = document.querySelector('canvas');
let pdf, pageNumber = 1, textView = false, revision = 0, task;
let zoomPercent = 100;
function setZoom(percent) {
  zoomPercent = Math.max(50, Math.min(200, percent));
  el('pages').style.setProperty('--zoom', zoomPercent / 100);
  el('zoom-value').textContent = zoomPercent + '%';
  el('zoom-out').disabled = zoomPercent === 50;
  el('zoom-in').disabled = zoomPercent === 200;
}
async function show(number, resetPosition = true) {
  const current = ++revision;
  task?.cancel();
  pageNumber = Math.min(pdf.numPages, Math.max(1, Math.trunc(Number(number)) || 1));
  input.value = pageNumber;
  el('total').textContent = 'of ' + pdf.numPages;
  el('prev').disabled = pageNumber === 1;
  el('next').disabled = pageNumber === pdf.numPages;
  message.textContent = 'Loading page…';
  try {
    const page = await pdf.getPage(pageNumber);
    if (current !== revision) return;
    if (textView) {
      const content = await page.getTextContent();
      if (current !== revision) return;
      el('text').textContent = content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : ' ')).join('');
    } else {
      const viewport = page.getViewport({scale: 2 * Math.max(1, zoomPercent / 100)});
      const buffer = document.createElement('canvas');
      buffer.width = Math.ceil(viewport.width);
      buffer.height = Math.ceil(viewport.height);
      task = page.render({canvas: buffer, viewport});
      await task.promise;
      if (current !== revision) return;
      canvas.width = buffer.width;
      canvas.height = buffer.height;
      canvas.getContext('2d').drawImage(buffer, 0, 0);
    }
    canvas.style.display = textView ? 'none' : 'block';
    el('text').hidden = !textView;
    message.textContent = '';
    if (resetPosition) el('pages').scrollTo(0,0);
  } catch (err) {
    if (current === revision) fallback();
  }
}
function fallback() {
  message.textContent = 'The page could not be rendered. ';
  const link = document.createElement('a');
  link.href = 'reading/clf-c02.pdf#page=' + pageNumber;
  link.textContent = 'Use the browser PDF viewer';
  message.append(link);
}
try {
  const lib = await import('./vendor/pdfjs/pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc = './vendor/pdfjs/pdf.worker.min.mjs';
  pdf = await lib.getDocument({url:'reading/clf-c02.pdf',standardFontDataUrl:'./vendor/pdfjs/standard_fonts/',isEvalSupported:false}).promise;
  setZoom(100);
  function changeZoom(delta) {
    setZoom(zoomPercent + delta);
    if (!textView) show(pageNumber, false);
  }
  el('zoom-out').onclick = () => changeZoom(-25);
  el('zoom-in').onclick = () => changeZoom(25);
  input.max = pdf.numPages;
  input.disabled = el('mode').disabled = false;
  el('prev').onclick = () => show(pageNumber - 1);
  el('next').onclick = () => show(pageNumber + 1);
  input.onchange = () => show(input.value);
  el('mode').onclick = () => {
    textView = !textView;
    el('mode').textContent = textView ? 'Page view' : 'Text view';
    show(pageNumber);
  };
  await show(new URLSearchParams(location.search).get('page'));
} catch { fallback(); }
