import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { Palette } from '@/constants/theme';
import type { Handoff, Profile } from '@/features/care/types/care';
import { isoDate } from '@/features/care/utils/ids';
import { photoDataURI } from '@/features/care/utils/photos';
import { buildSheet, DISCLAIMER, NOT_PROVIDED, type SheetItem } from '@/features/care/utils/sheet';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br/>');
}

function rows(items: SheetItem[]): string {
  return items
    .map((i) => {
      const missing = i.value === NOT_PROVIDED ? ' class="missing"' : '';
      return `<tr><th>${esc(i.label)}</th><td${missing}>${esc(i.value)}</td></tr>`;
    })
    .join('');
}

export async function sheetHTML(profile: Profile, handoff: Handoff): Promise<string> {
  const sheet = buildSheet(profile, handoff);
  const photo = await photoDataURI(profile.photoUri);
  const c = Palette;
  const blocks = sheet.blocks
    .map((b) => {
      const list = b.checklist?.length
        ? `<ul class="checks">${b.checklist.map((t) => `<li><span class="box"></span>${esc(t)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${esc(b.title)}</h2>${b.items.length ? `<table>${rows(b.items)}</table>` : ''}${list}</section>`;
    })
    .join('');

  return `<!doctype html><html><head><meta charset="utf-8"/>
<style>
  @page { margin: 16mm 14mm 22mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: -apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif; color: ${c.pine}; font-size: 11.5pt; line-height: 1.4; margin: 0; }
  header { display: flex; align-items: center; gap: 14px; padding-bottom: 10px; border-bottom: 2px solid ${c.forest}; margin-bottom: 14px; }
  header img { width: 58px; height: 58px; border-radius: 29px; object-fit: cover; }
  h1 { font-size: 22pt; margin: 0; letter-spacing: -0.3px; }
  .sub { color: ${c.muted}; font-size: 10.5pt; margin-top: 2px; }
  .brand { margin-left: auto; text-align: right; color: ${c.forest}; font-size: 9.5pt; font-weight: 600; }
  .safety { border: 2.5px solid ${c.clay}; background: ${c.claySoft}; border-radius: 10px; padding: 10px 14px 6px; margin-bottom: 16px; }
  .safety h2 { color: ${c.clay}; border: none; margin: 0 0 6px; }
  section { margin-bottom: 14px; }
  h2 { font-size: 12.5pt; text-transform: uppercase; letter-spacing: 0.6px; color: ${c.forest}; margin: 0 0 6px; padding-bottom: 3px; border-bottom: 1px solid ${c.hairline}; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; vertical-align: top; width: 30%; font-weight: 600; padding: 4px 10px 4px 0; }
  td { padding: 4px 0; vertical-align: top; }
  th, td { page-break-inside: auto; }
  td.missing { color: ${c.clay}; font-weight: 700; }
  .checks { list-style: none; padding: 0; margin: 6px 0 0; }
  .checks li { display: flex; align-items: center; gap: 8px; padding: 3px 0; }
  .box { width: 13px; height: 13px; border: 1.5px solid ${c.pine}; border-radius: 3px; display: inline-block; flex: none; }
  footer { position: fixed; bottom: -14mm; left: 0; right: 0; font-size: 8.5pt; color: ${c.muted}; border-top: 1px solid ${c.hairline}; padding-top: 4px; display: flex; justify-content: space-between; gap: 12px; }
</style></head><body>
<footer><span>${esc(DISCLAIMER)}</span><span style="white-space:nowrap">Last updated ${esc(sheet.lastUpdated)}</span></footer>
<header>
  ${photo ? `<img src="${photo}"/>` : ''}
  <div><h1>${esc(sheet.name)}</h1><div class="sub">${esc([sheet.subtitle, sheet.handoffLine].filter(Boolean).join(' · '))}</div></div>
  <div class="brand">Handoff Sheet<br/><span style="color:${c.muted};font-weight:400">Last updated ${esc(sheet.lastUpdated)}</span></div>
</header>
<div class="safety"><h2>Safety first: allergies, risks and who to call</h2><table>${rows(sheet.safety)}</table></div>
${blocks}
</body></html>`;
}

function fileName(profile: Profile): string {
  const safe = (profile.name || 'care').replace(/[^a-zA-Z0-9]+/g, '-');
  return `${safe}-handoff-sheet-${isoDate(new Date())}.pdf`;
}

export async function sharePDF(profile: Profile, handoff: Handoff): Promise<void> {
  const html = await sheetHTML(profile, handoff);
  const { uri } = await Print.printToFileAsync({ html });
  const target = new File(Paths.cache, fileName(profile));
  if (target.exists) target.delete();
  await new File(uri).move(target);
  await Sharing.shareAsync(target.uri, {
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
    dialogTitle: `${profile.name || 'Care'} handoff sheet`,
  });
}

export async function printSheet(profile: Profile, handoff: Handoff): Promise<void> {
  const html = await sheetHTML(profile, handoff);
  await Print.printAsync({ html });
}
