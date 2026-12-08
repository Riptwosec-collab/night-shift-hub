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
      '.nsh-pdf-google{background:linear-gradient(180deg,#159759,#096238);border-color:#4bd49a}',
      '.nsh-pdf-google:hover,.nsh-pdf-google:focus-visible{background:#087c49;border-color:#8df4c5}',
      '.nsh-pdf-cloud-dialog{box-sizing:border-box;width:min(540px,calc(100% - 24px));padding:20px;border:1px solid #24865f;border-radius:12px;background:#051923;color:#ecfff6;line-height:1.6}',
      '.nsh-pdf-cloud-dialog::backdrop{background:#000b}',
      '.nsh-pdf-cloud-dialog input{box-sizing:border-box;width:100%;margin:8px 0;padding:10px;background:#021019;color:#d4ffec;border:1px solid #31846a;border-radius:6px}',
      '.nsh-pdf-cloud-dialog a{color:#8af4bf}',
      '.nsh-pdf-cloud-dialog [hidden]{display:none!important}',
      '.nsh-pdf-cloud-dialog #nshReviewFiles{overflow-wrap:anywhere}',
      '.nsh-pdf-cloud-dialog{max-height:85vh;overflow:auto}',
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

    // Only the user's reviewed Google Apps Script deployment URL is stored locally.
    const cloudKey = 'nsh.googlePdf.webApp.v1';
    function validCloudUrl(raw) {
      const url = typeof raw === 'string' ? raw.trim() : '';
      return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url) ? url : '';
    }
    const cloud = document.createElement('button');
    cloud.type = 'button';
    cloud.id = 'nshGooglePdf';
    cloud.className = 'nsh-pdf-start nsh-pdf-google';
    cloud.textContent = 'เลือก Excel → Google Sheets → PDF Auto';
    cloud.title = 'เลือกไฟล์ Excel จากเครื่องก่อน แล้วตรวจสอบการเชื่อมต่อ Google';
    const cloudConfig = document.createElement('button');
    cloudConfig.type = 'button';
    cloudConfig.className = 'nsh-pdf-install';
    cloudConfig.textContent = 'ตั้งค่า Google Sheets (ครั้งแรก)';
    const cloudStatus = document.createElement('p');
    cloudStatus.className = 'nsh-pdf-install-hint';
    let endpoint = '';
    try { endpoint = validCloudUrl(localStorage.getItem(cloudKey) || ''); } catch {}
    function status() {
      cloudStatus.textContent = (endpoint ? 'ตั้งค่าลิงก์ Google แล้ว (ยังไม่ยืนยันการเชื่อมต่อ)' : 'ยังไม่ตั้งค่า Google Apps Script') + ' • Cloud: ใช้เฉพาะบัญชีและไฟล์ที่องค์กรอนุญาต';
    }
    const configDialog = document.createElement('dialog');
    configDialog.className = 'nsh-pdf-cloud-dialog';
    configDialog.innerHTML = '<h2>ตั้งค่า Google Sheets → PDF</h2><p>ใช้ Apps Script ที่คุณ Deploy เองในบัญชี Google ที่องค์กรอนุญาต ไม่ต้องส่งรหัสผ่านหรือ Token ให้ Night Shift Hub</p><p><a href="https://github.com/Riptwosec-collab/night-shift-hub/tree/main/google-pdf" target="_blank" rel="noopener noreferrer">คู่มือและไฟล์ Apps Script</a></p><label for="nshCloudUrl">Web app URL (/exec)</label><input id="nshCloudUrl" type="url" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"><p id="nshCloudError" role="status"></p><div class="action-row"><button type="button" class="btn btn-primary" id="nshCloudSave">บันทึก</button><button type="button" class="btn btn-ghost" id="nshCloudClose">กลับ</button></div>';
    document.body.appendChild(configDialog);
    const input = configDialog.querySelector('#nshCloudUrl');
    const error = configDialog.querySelector('#nshCloudError');
    function configure() { input.value = endpoint; error.textContent = ''; configDialog.showModal(); input.focus(); }
    configDialog.querySelector('#nshCloudClose').addEventListener('click', () => configDialog.close());
    configDialog.querySelector('#nshCloudSave').addEventListener('click', () => {
      const value = validCloudUrl(input.value);
      if (!value) { error.textContent = 'กรุณาใช้ URL ของ Google Apps Script Web app ที่ลงท้ายด้วย /exec'; return; }
      try { localStorage.setItem(cloudKey, value); } catch { error.textContent = 'เบราว์เซอร์ไม่อนุญาตให้บันทึกการตั้งค่า'; return; }
      endpoint = value; status(); configDialog.close();
    });
    cloudConfig.addEventListener('click', configure);
    const picker = document.createElement('input');
    picker.type = 'file'; picker.accept = '.xlsx,.xls,.xlsm'; picker.multiple = true; picker.hidden = true;
    document.body.appendChild(picker);
    const review = document.createElement('dialog');
    review.className = 'nsh-pdf-cloud-dialog';
    review.innerHTML = '<h2>Excel → Google Sheets → PDF</h2><p id="nshReviewFiles"></p><p id="nshReviewStatus" role="status"></p><div id="nshReviewSetup"><p>ยังไม่ได้เชื่อม Google Apps Script — ไฟล์ยังอยู่ในเครื่อง ไม่ต้องเลือกซ้ำหลังบันทึก URL</p><label for="nshReviewUrl">Web app URL (/exec) จากบัญชีที่องค์กรอนุญาต</label><input id="nshReviewUrl" type="url" autocomplete="off" placeholder="https://script.google.com/macros/s/…/exec"><button class="btn btn-ghost" type="button" id="nshReviewSave">บันทึกการเชื่อมต่อ</button><p><a href="https://github.com/Riptwosec-collab/night-shift-hub/tree/main/google-pdf" target="_blank" rel="noopener noreferrer">คู่มือตั้งค่า Google ครั้งแรก</a></p><p id="nshReviewConnectError" role="status"></p></div><label><input type="checkbox" id="nshReviewConsent" style="width:auto"> องค์กรอนุญาตให้ส่งไฟล์ที่เลือกไป Google และย้ายชีตชั่วคราวไปถังขยะหลังแปลง</label><div class="action-row"><button class="btn btn-primary" type="button" id="nshReviewRun" disabled>แปลง PDF อัตโนมัติ</button><button class="btn btn-ghost" type="button" id="nshReviewCancel">ยกเลิก</button></div>';
    document.body.appendChild(review);
    const get = id => review.querySelector('#'+id);
    const confirm = get('nshReviewConsent'), run = get('nshReviewRun'), progress = get('nshReviewStatus');
    let payload = '', generation = 0, target = '';
    const reviewSetup = get('nshReviewSetup'), reviewUrl = get('nshReviewUrl'), reviewError = get('nshReviewConnectError');
    function refresh() {
      reviewSetup.hidden = !!validCloudUrl(target);
      run.disabled = !payload || !confirm.checked || !validCloudUrl(target);
    }
    get('nshReviewSave').addEventListener('click', () => {
      const value = validCloudUrl(reviewUrl.value);
      if (!value) { reviewError.textContent = 'URL ไม่ถูกต้อง กรุณาใช้ลิงก์ /exec จาก Apps Script'; return; }
      try { localStorage.setItem(cloudKey,value); } catch { reviewError.textContent = 'บันทึกไม่ได้ กรุณาอนุญาต localStorage'; return; }
      endpoint = value; target = value; confirm.checked = false;
      reviewError.textContent = ''; status();
      if (payload) progress.textContent = 'พร้อมแปลงผ่าน '+target;
      refresh();
    });
    function clear() { generation++; payload=''; target=''; picker.value=''; confirm.checked=false; reviewUrl.value=''; reviewError.textContent=''; get('nshReviewFiles').textContent=''; progress.textContent=''; refresh(); }
    review.addEventListener('close', clear);
    confirm.addEventListener('change', refresh);
    get('nshReviewCancel').addEventListener('click',()=>review.close());
    function readExcel(file) {
      return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve({name:file.name,base64:String(reader.result).split(',')[1],approved:true});
        reader.onerror=()=>reject(new Error('อ่านไฟล์ไม่ได้'));
        reader.readAsDataURL(file);
      });
    }
    picker.addEventListener('change', async () => {
      const selected=Array.from(picker.files);
      if(!selected.length)return;
      const ticket=++generation;
      payload=''; target=endpoint; confirm.checked=false;
      reviewUrl.value=endpoint; reviewError.textContent=''; refresh();
      get('nshReviewFiles').textContent=selected.map(f=>f.name).join(' • ');
      progress.textContent='กำลังเตรียมไฟล์ในเครื่อง (ยังไม่อัปโหลด)';
      review.showModal();
      try {
        if(selected.length>10 || selected.reduce((n,f)=>n+f.size,0)>5*1024*1024 ||
          selected.some(f=>!/\.(xlsx|xlsm|xls)$/i.test(f.name)||!f.size))
          throw Error('เลือก Excel 1–10 ไฟล์ ขนาดรวมไม่เกิน 5 MB และไม่เป็นไฟล์ว่าง');
        const prepared=[];
        for(const f of selected)prepared.push(await readExcel(f));
        if(ticket!==generation)return;
        payload=JSON.stringify({version:1,files:prepared});
        progress.textContent=target ? 'พร้อมแปลงผ่าน '+target : 'เตรียมไฟล์เรียบร้อย — ตั้งค่าการเชื่อมต่อด้านล่างก่อนส่งไฟล์';
      } catch(e) { if(ticket===generation)progress.textContent=e.message; }
      refresh();
    });
    run.addEventListener('click',()=>{
      if(!payload || !confirm.checked || !validCloudUrl(target))return;
      const form=document.createElement('form');
      form.method='POST'; form.action=target; form.target='_blank'; form.rel='noopener noreferrer';
      const field=document.createElement('input');
      field.type='hidden'; field.name='nshPayload'; field.value=payload;
      form.appendChild(field); document.body.appendChild(form);
      try { form.submit(); review.close(); } finally { form.remove(); }
    });
    cloud.addEventListener('click', () => {
      picker.value = '';
      picker.click();
    });
    const direct = document.createElement('button');
    direct.type='button'; direct.className='nsh-pdf-install';
    direct.textContent='เปิดหน้า Google โดยตรง (สำรอง / ลงชื่อเข้าใช้)';
    direct.addEventListener('click',()=>{if(!endpoint){configure();return;}window.open(endpoint, '_blank', 'noopener,noreferrer');});
    actions.appendChild(direct);
    status();
    actions.insertBefore(cloud, setup);
    actions.append(cloudConfig, cloudStatus);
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
