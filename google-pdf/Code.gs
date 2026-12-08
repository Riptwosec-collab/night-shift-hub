// Night Shift Hub Google PDF engine v1.1.0.
// Deploy privately under an organization-approved Google account.
// No credentials, existing Drive file IDs, or reports are embedded.
const LIMIT = 5 * 1024 * 1024;
const OUTPUT_LIMIT = 10 * 1024 * 1024;
function doGet() {
  return render_('');
}
function render_(payload) {
  const page=HtmlService.createTemplateFromFile('Index');
  page.payload=payload;
  return page.evaluate().setTitle('Night Shift Hub | Google Sheets PDF');
}
function parseBatch_(raw) {
  if(typeof raw!=='string'||raw.length>Math.ceil(LIMIT/3)*4+20000)throw Error('Invalid or oversized batch');
  const batch=JSON.parse(raw);
  if(!batch||batch.version!==1||!Array.isArray(batch.files)||!batch.files.length||batch.files.length>10)throw Error('Invalid batch');
  let size=0;
  for(const file of batch.files){
    if(!file||file.approved!==true)throw Error('Consent required');
    outputName_(file.name);
    if(typeof file.base64!=='string'||!file.base64.length||file.base64.length>Math.ceil(LIMIT/3)*4||!(/^[A-Za-z0-9+/]+={0,2}$/).test(file.base64)||file.base64.length%4!==0)throw Error('Invalid file data');
    size+=file.base64.length/4*3-(file.base64.endsWith('==')?2:file.base64.endsWith('=')?1:0);
  }
  if(size>LIMIT)throw Error('Batch exceeds 5 MB');
  return batch;
}
function doPost(e) {
  try{
    const batch=parseBatch_(e && e.parameter && e.parameter.nshPayload);
    return render_(JSON.stringify(batch));
  }catch(err){
    return HtmlService.createHtmlOutput('Invalid upload. Return to Night Shift Hub and select files again.');
  }
}
function outputName_(name) {
  if (typeof name !== 'string' || name.length > 240 || /[\\/\u0000-\u001f]/.test(name) ||
      !/\.(xlsx|xlsm|xls)$/i.test(name)) throw new Error('ชื่อไฟล์ Excel ไม่ถูกต้อง');
  const base = name.replace(/\.(xlsx|xlsm|xls)$/i, '');
  if (!base.trim()) throw new Error('ชื่อไฟล์ว่าง');
  return base + '.pdf';
}
function exportUrl_(id, gid, rows) {
  const q = {format:'pdf',size:'A4',portrait:'false',fitw:'true',gridlines:'false',
    fzr:'false',printtitle:'false',sheetnames:'false',pagenum:'UNDEFINED',
    top_margin:'0.75',bottom_margin:'0.75',left_margin:'0.7',right_margin:'0.7',
    attachment:'true',gid:gid,r1:0,c1:0,r2:rows,c2:10};
  return 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(id) + '/export?' +
    Object.keys(q).map(k => k+'='+encodeURIComponent(q[k])).join('&');
}
function convertExcel(request) {
  if (!request || request.approved !== true) throw new Error('ต้องยืนยันสิทธิ์ส่งข้อมูลไป Google ก่อน');
  const filename = outputName_(request.name);
  if (typeof request.base64 !== 'string' || request.base64.length > Math.ceil(LIMIT/3)*4+4)
    throw new Error('ไฟล์เกิน 5 MB');
  const bytes = Utilities.base64Decode(request.base64);
  if (!bytes.length || bytes.length > LIMIT) throw new Error('ไฟล์ว่างหรือเกิน 5 MB');
  const ext = request.name.split('.').pop().toLowerCase();
  const types = {xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    xlsm:'application/vnd.ms-excel.sheet.macroEnabled.12',xls:'application/vnd.ms-excel'};
  const zip = (bytes[0]&255)===80 && (bytes[1]&255)===75;
  const ole = (bytes[0]&255)===208 && (bytes[1]&255)===207;
  if (ext==='xls' ? !ole : !zip) throw new Error('รูปแบบไฟล์ไม่ตรงกับนามสกุล');
  let id = '', stage = 'IMPORT', result, failure, cleanup = '';
  try {
    const blob = Utilities.newBlob(bytes, types[ext], request.name);
    const created = Drive.Files.create({name:'NightShift PDF temporary - '+Utilities.getUuid(),
      mimeType:'application/vnd.google-apps.spreadsheet'}, blob, {fields:'id,mimeType'});
    id = created.id;
    if (!id || created.mimeType !== 'application/vnd.google-apps.spreadsheet') throw new Error('นำเข้า Google Sheets ไม่สำเร็จ');
    stage = 'READ_SHEET';
    const sheets = Sheets.Spreadsheets.get(id, {fields:'sheets(properties(sheetId,title,index,gridProperties(rowCount,columnCount)))'}).sheets || [];
    sheets.sort((a,b)=>a.properties.index-b.properties.index);
    if (!sheets.length) throw new Error('ไม่พบ Worksheet');
    const p = sheets[0].properties;
    if (!p.gridProperties || p.gridProperties.columnCount < 10) throw new Error('รายงานต้องมีคอลัมน์ A–J');
    const range = "'" + p.title.replace(/'/g,"''") + "'!A1:J" + Math.min(10001,p.gridProperties.rowCount);
    const values = Sheets.Spreadsheets.Values.get(id,range,{valueRenderOption:'FORMULA'}).values || [];
    const rows = values.length;
    if (rows < 1 || rows > 10000) throw new Error('รายงานต้องมีข้อมูล 1–10,000 แถว');
    stage = 'FORMAT';
    Sheets.Spreadsheets.batchUpdate({requests:[{repeatCell:{
      range:{sheetId:p.sheetId,startRowIndex:0,endRowIndex:rows,startColumnIndex:0,endColumnIndex:10},
      cell:{userEnteredFormat:{textFormat:{bold:false}}},
      fields:'userEnteredFormat.textFormat.bold'
    }}]},id);
    stage = 'EXPORT';
    // Google's Sheets PDF sample uses an authenticated /export request.
    let response;
    for (let attempt=0;attempt<3;attempt++){
      if(attempt) Utilities.sleep(1000*attempt);
      response=UrlFetchApp.fetch(exportUrl_(id,p.sheetId,rows),{
        headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken()},muteHttpExceptions:true});
      const code=response.getResponseCode();
      if(code===200) break;
      if(code!==429 && code!==500 && code!==502 && code!==503 && code!==504) break;
    }
    if(response.getResponseCode()!==200) throw new Error('Google PDF HTTP '+response.getResponseCode());
    const pdf=response.getBlob().getBytes();
    if(pdf.length<5 || pdf.slice(0,5).map(b=>String.fromCharCode(b&255)).join('')!=='%PDF-') throw new Error('Google ไม่ได้ส่งไฟล์ PDF');
    if(pdf.length>OUTPUT_LIMIT) throw new Error('PDF เกิน 10 MB');
    result={name:filename,base64:Utilities.base64Encode(pdf),rows:rows};
  } catch(e) { failure=stage+' | '+String(e.message||e); }
  finally {
    // Explicit consent covers moving ONLY this request's newly created temp sheet to Trash.
    if(id) {
      try { Drive.Files.update({trashed:true},id); }
      catch(e) { cleanup='ไฟล์ชั่วคราวยังอยู่ใน Drive: '+id+' กรุณาตรวจสอบตามนโยบายองค์กร'; }
    }
  }
  if(failure) throw new Error(failure+(cleanup?' | '+cleanup:''));
  result.warning=cleanup;
  return result;
}
