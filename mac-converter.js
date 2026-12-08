/* Local-only MAC address formatter for IPAM. */
(() => {
  'use strict';
  function formatMac(value) {
    const text = value.trim();
    if (!/^(?:[0-9a-f]{12}|[0-9a-f]{4}(?:\.[0-9a-f]{4}){2}|[0-9a-f]{2}(?::[0-9a-f]{2}){5}|[0-9a-f]{2}(?:-[0-9a-f]{2}){5})$/i.test(text)) return null;
    return text.replace(/[.:-]/g, '').toUpperCase().match(/.{2}/g).join('-');
  }
  function mount() {
    const open = document.getElementById('openMacConverter');
    if (!open || document.getElementById('macConverterDialog')) return;
    const style = document.createElement('style');
    style.textContent = '#macConverterDialog{box-sizing:border-box;width:min(560px,calc(100% - 28px));max-height:90vh;overflow:auto;padding:18px;border:1px solid #12a1cf;border-radius:12px;background:#051423;color:#eafaff}#macConverterDialog::backdrop{background:#000b}#macConverterDialog textarea{box-sizing:border-box;width:100%;min-height:105px;resize:vertical;background:#020b17;color:#b4ecff;border:1px solid #176c95;border-radius:6px;padding:10px;font:13px monospace}#macConverterDialog label{display:block;margin:12px 0 6px}#macConverterDialog header{display:flex;align-items:center;justify-content:space-between;gap:10px}#macConverterDialog p{margin:8px 0;color:#a6c8db}#macConverterDialog .mac-error{color:#ffb6a5;white-space:pre-wrap;overflow-wrap:anywhere}';
    document.head.appendChild(style);
    const dialog = document.createElement('dialog');
    dialog.id = 'macConverterDialog';
    dialog.setAttribute('aria-labelledby','macTitle');
    dialog.innerHTML = '<header><h2 id="macTitle">MAC Address Converter</h2><button id="macClose" class="btn btn-ghost" type="button">← กลับ</button></header><p>แปลง Cisco MAC เป็นรูปแบบสำหรับ SolarWinds IPAM · หนึ่งรายการต่อบรรทัด</p><label for="macInput">MAC Address ต้นฉบับ</label><textarea id="macInput" placeholder="4437.e6ac.2380" spellcheck="false"></textarea><label for="macOutput">ผลลัพธ์</label><textarea id="macOutput" readonly placeholder="44-37-E6-AC-23-80"></textarea><p id="macStatus" role="status" aria-live="polite"></p><p id="macErrors" class="mac-error"></p><div class="action-row"><button id="macConvert" class="btn btn-primary" type="button">แปลง MAC</button><button id="macCopy" class="btn btn-ghost" type="button">คัดลอกผลลัพธ์</button><button id="macClear" class="btn btn-ghost" type="button">ล้าง</button></div>';
    document.body.appendChild(dialog);
    const get = id => dialog.querySelector('#'+id);
    const input=get('macInput'), output=get('macOutput'), status=get('macStatus'), errors=get('macErrors'), copy=get('macCopy');
    function convert(){
      const lines=input.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
      const good=[], bad=[];
      lines.forEach(x=>{const result=formatMac(x);if(result)good.push(result);else bad.push(x);});
      output.value=good.join('\n');copy.disabled=!good.length;
      status.textContent='แปลงสำเร็จ '+good.length+' / '+lines.length+' รายการ';
      errors.textContent=bad.length?'รูปแบบไม่ถูกต้อง (ไม่รวมในผลลัพธ์):\n'+bad.join('\n'):'';
    }
    open.addEventListener('click',()=>{dialog.showModal();input.focus();});
    get('macClose').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>open.focus());
    input.addEventListener('input',convert);
    get('macConvert').addEventListener('click',convert);
    get('macClear').addEventListener('click',()=>{input.value='';convert();input.focus();});
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.value);status.textContent='คัดลอกผลลัพธ์แล้ว';}catch{output.focus();output.select();status.textContent='กด Ctrl+C เพื่อคัดลอกผลลัพธ์';}});
    convert();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
