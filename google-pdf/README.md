> **Archived integration:** Google Sheets PDF is no longer available from the Night Shift Hub dashboard. This directory retains experimental source and historical setup instructions for reference; the dashboard now uses only the existing local Excel Desktop converter. Any previously deployed private Apps Script is not modified by this change.

# Google Sheets PDF Auto — setup v1.0.0

This is an optional second engine. The existing Windows Excel converter is unchanged.

1. Confirm your organization allows the selected report to be processed and retained in Google Drive (including Trash). Use an approved account; test with synthetic data first.
2. Go to https://script.google.com/ and create a standalone project.
3. Replace Code.gs with the repository Code.gs. Add an HTML file named Index, paste Index.html.
4. In Project Settings enable Show "appsscript.json" manifest file in editor. Replace it with appsscript.json here. Enable Drive API v3 and Google Sheets API v4 under Services if not already enabled. If using a standard Cloud project, enable those APIs there too.
5. Deploy > New deployment > Web app. Execute as user accessing the web app (or yourself if this is a private personal deployment); Who has access: Only myself. Never publish anonymously or share an owner-executing app publicly. Authorize using the approved account.
6. Copy the deployed /exec URL. In Night Shift Hub click ตั้งค่า Google Sheets (ครั้งแรก) and save the URL. Then click Google Sheets → PDF Auto. Open the Google-hosted tool, select files, confirm consent and convert; download each result.

Data: the Dashboard stores only the deployment URL in browser localStorage. The report is sent from the Google-hosted HTML page to the user's own Apps Script, not Vercel. The app uses drive.file and external_request scopes; the Sheets API is called only on a new imported spreadsheet. A temporary sheet is moved to Trash after conversion, including failures; cleanup failures are shown. No permanent deletion, public sharing, server credentials or passwords. If the organization disallows cloud processing or Trash retention, use the Local engine.

Output: first worksheet, A1:J through last populated/formula row, 1–10,000 rows, bold off, A4 landscape, fit width, original Excel basename + .pdf. 5 MB input / 10 MB output per file; batch sequential. Google conversion can differ in font, merged cells, row sizing and page breaks; no exact Excel page-break reproduction. PDF export uses the same endpoint pattern as Google's sample, with limited-scope authorization; live export acceptance, including A4 rendering, requires a real deployment test. If authorization or export fails, the app reports the stage; do not broaden permissions without review. The Google tool does not automatically initiate browser downloads; each result provides a download button.

Docs: https://developers.google.com/apps-script/samples/automations/generate-pdfs
https://developers.google.com/workspace/drive/api/guides/manage-uploads
https://developers.google.com/apps-script/guides/web


## V1.1.0 — choose local files directly on Dashboard

Update Code.gs and Index.html together, then Manage deployments > Edit > New version > Deploy. Open the private /exec page once to sign in and authorize. On Night Shift Hub press Google Sheets → PDF Auto, select files from your computer, review the destination and consent, then press แปลง PDF อัตโนมัติ. The browser sends a POST directly to your configured Google web app, not to Vercel. The Google page receives the selection and starts conversion without a second file picker; click the result download links. Dashboard batch limit: 10 files / 5 MB combined. The existing Google-hosted picker remains available as a fallback if browser policy, Google authentication redirects, or Apps Script POST size limits prevent the handoff. Cross-origin authenticated POST and real PDF layout remain unverified until a private deployment is tested. Do not use real reports until authorized and synthetic-file testing passes.


### Dashboard file-picker-first repair

The green button always opens the local file picker, even before an Apps Script URL has been configured. If setup is missing, the review dialog retains the selected batch in browser memory and offers inline URL setup. No file is sent until a valid private deployment URL is saved and the user explicitly checks consent and submits. Cancel discards the selection. The separate settings button is retained. No Apps Script server changes are required for this UI repair if V1.1.0 is already deployed. Google authentication and a private deployed web app are still mandatory; this is not an authentication bypass. Local Excel V1.2.2 is unchanged.
