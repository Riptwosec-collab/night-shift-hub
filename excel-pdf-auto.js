/* Excel -> PDF local workflow. The website only requests a fixed Windows protocol.
   Actual file selection and Excel COM automation stay on the user's PC. */
(() => {
  'use strict';
  const link = 'nightshifthub-excelpdf-v122://run';
  function mount() {
    const grid = document.querySelector('.cards-grid');
    if (!grid || document.getElementById('nightshift-excel-pdf')) return;

    const style = document.createElement('style');
    style.id = 'nightshift-excel-pdf-styles';
    style.textContent = [
      '#nightshift-excel-pdf{grid-column:auto;min-width:0;min-height:198px}',
      '#nightshift-excel-pdf .section-heading{align-items:flex-start;gap:8px}',
      '#nightshift-excel-pdf .heading-left{min-width:0;flex:1 1 auto}',
      '#nightshift-excel-pdf .heading-left>div{min-width:0}',
      '#nightshift-excel-pdf h2{font-size:12px;line-height:1.45;overflow-wrap:anywhere}',
      '#nightshift-excel-pdf .chip{flex:0 0 auto}',
      '.nsh-pdf-body{display:flex;flex-direction:column;align-items:flex-start;gap:9px;padding:11px 12px}',
      '.nsh-pdf-details{min-width:0;width:100%}',
      '.nsh-pdf-steps{margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px;list-style:none}',
      '.nsh-pdf-steps li{border:1px solid #155a7c;border-radius:5px;padding:5px 8px;background:#031421;color:#a6d7e8;font-size:10px}',
      '.nsh-pdf-actions{display:flex;flex-direction:column;align-items:flex-start;gap:10px;width:100%}',
      '.nsh-pdf-start{display:inline-flex;justify-content:center;align-items:center;min-height:39px;padding:9px 15px;border:1px solid #48dbff;border-radius:7px;background:linear-gradient(180deg,#0abff0,#077cbb);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 0 15px rgba(9,188,255,.12)}',
      '.nsh-pdf-start:hover,.nsh-pdf-start:focus-visible{border-color:#a0f1ff;background:#168cc1}',
      '.nsh-pdf-install{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:8px 12px;min-height:34px;border:1px solid #155c80;border-radius:7px;background:#031929;color:#9adfff;font-size:11px;font-weight:750;text-decoration:none;transition:border-color .15s ease,background .15s ease}',
      '.nsh-pdf-install:hover,.nsh-pdf-install:focus-visible{border-color:#32c9f3;background:#072740;color:#fff}',
      '.nsh-pdf-install-hint{font-size:10px;line-height:1.5;color:#8cb2c8;margin:0}',
      '.nsh-pdf-note{margin-top:8px;font-size:10px;line-height:1.55;color:#8cb2c8}',
      '@media(max-width:680px){.nsh-pdf-body{padding:12px}.nsh-pdf-start,.nsh-pdf-install{width:100%}.nsh-pdf-actions{width:100%}}'
    ].join('');
    document.head.appendChild(style);

    const article = document.createElement('article');
    article.className = 'panel link-card';
    article.id = 'nightshift-excel-pdf';

    const heading = document.createElement('div');
    heading.className = 'section-heading compact-heading';
    const headingLeft = document.createElement('div');
    headingLeft.className = 'heading-left';
    const number = document.createElement('span');
    number.className = 'step-badge';
    number.textContent = 'PDF';
    const titleWrap = document.createElement('div');
    const title = document.createElement('h2');
    title.textContent = 'รายงานเหตุการณ์การเฝ้าระวังเว็บไซต์กรมสรรพากร Excel → PDF Auto';
    const subtitle = document.createElement('p');
    subtitle.textContent = 'จัดหน้ารายงาน A4 แนวนอนและส่งออก PDF อัตโนมัติ';
    titleWrap.append(title, subtitle);
    headingLeft.append(number, titleWrap);
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = 'V1.2.2 • Local';
    heading.append(headingLeft, chip);

    const body = document.createElement('div');
    body.className = 'nsh-pdf-body';
    const details = document.createElement('div');
    details.className = 'nsh-pdf-details';
    const steps = document.createElement('ol');
    steps.className = 'nsh-pdf-steps';
    ['เลือกไฟล์ Excel (เลือกหลายไฟล์ได้)', 'ปรับฟอนต์และ A4 แนวนอน', 'A–J กว้างหน้าเดียว', 'สร้างและเปิด PDF'].forEach(label => {
      const item = document.createElement('li');
      item.textContent = label;
      steps.appendChild(item);
    });
    const note = document.createElement('p');
    note.className = 'nsh-pdf-note';
    note.textContent = 'เลือก Excel → สร้าง PDF ชื่อเดียวกับไฟล์ต้นฉบับ (เปลี่ยนแค่นามสกุล) ไม่แก้ไข Excel';
    details.append(steps, note);

    const actions = document.createElement('div');
    actions.className = 'nsh-pdf-actions';
    const start = document.createElement('a');
    start.className = 'nsh-pdf-start';
    start.href = link;
    start.textContent = 'เลือก Excel → สร้าง PDF อัตโนมัติ';
    start.title = 'ต้องติดตั้งตัวเชื่อม Windows ครั้งแรกก่อน';
    start.addEventListener('click', () => {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = 'กำลังเรียกตัวแปลง Excel บน Windows (หากไม่เปิด โปรดติดตั้งตัวเชื่อมครั้งแรก)';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3800);
    });
    const setup = document.createElement('a');
    setup.id = 'nshPdfFirstTimeInstall';
    setup.className = 'nsh-pdf-install';
    setup.href = './install-nightshift-excelpdf.ps1?v=1.2.2';
    setup.download = 'install-nightshift-excelpdf-v122.ps1';
    setup.textContent = 'ติดตั้ง / อัปเดต Windows V1.2.2';
    setup.title = 'ดาวน์โหลดไฟล์ PowerShell ตัวติดตั้ง V1.2.2 เพื่อเรียก Excel → PDF Auto บนเครื่องนี้';
    const installHint = document.createElement('p');
    installHint.className = 'nsh-pdf-install-hint';
    installHint.textContent = 'ติดตั้งครั้งแรกหรืออัปเดตเป็น V1.2.2: ดาวน์โหลด → ตรวจสอบและรันใน PowerShell → พิมพ์ YES';
    actions.append(start, setup, installHint);
    body.append(details, actions);
    article.append(heading, body);
    const builderCard = document.getElementById('nocBuilderCard');
    if (builderCard?.parentElement === grid) {
      builderCard.insertAdjacentElement('afterend', article);
    } else {
      // Fallback only if the Table Builder module is unavailable.
      grid.appendChild(article);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
