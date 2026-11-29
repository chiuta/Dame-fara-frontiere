// DAME FĂRĂ FRONTIERE 2.3.4 — insigna de fidelitate (3 fidelă / 2 simplificată / 1 aproximativă) pentru fiecare variantă jucabilă.
// Rulare: node tests/fidelitate.test.mjs   (axe: AXE_PATH sau pachetul axe-core)
import {readFileSync} from "node:fs";
import {launch, check, summary, axeRun, INDEX} from "./_lib.mjs";

const src = readFileSync(INDEX, "utf8");
const data = src.slice(src.indexOf("var DATA = ["), src.indexOf("var DTX="));
const V = [...data.matchAll(/^ \{id:"([a-z-]+)"[^\n]*type:"variant"[^\n]*/gm)].map(m => ({id: m[1], approx: /approx:true/.test(m[0]), fid: +((/fid:(\d)/.exec(m[0]) || [])[1] || 0)}));

const {browser, page, st} = await launch({reducedMotion: "reduce", bypassCSP: true});
await page.waitForTimeout(1500);
check("toate variantele au fid în {1,2,3}", V.length >= 25 && V.every(v => [1, 2, 3].includes(v.fid)), V.filter(v => ![1, 2, 3].includes(v.fid)));
check("fără ⚠ ⇒ fidelă (3); cu ⚠ ⇒ cel mult 2", V.every(v => v.approx ? v.fid <= 2 : v.fid === 3));
check("cele 16 variante ⚠ au nivel 1 sau 2 (7 simplificate, 9 aproximative)", V.filter(v => v.approx).length === 16 && V.filter(v => v.fid === 2).length === 7 && V.filter(v => v.fid === 1).length === 9);
check("Dameo/Croda/Frizonă au nivelul 1; Italiană/Cehă au nivelul 2; Internațională 3", ["dameo", "croda", "frisian"].every(i => V.find(v => v.id === i).fid === 1) && ["italian", "czech"].every(i => V.find(v => v.id === i).fid === 2) && V.find(v => v.id === "intl").fid === 3);
const keys = await page.evaluate(() => { const D = TBL.dict, ks = Object.keys(D.ro).filter(k => /^ui\.fid/.test(k)).sort(); return {ks, miss: ["en", "fr", "it", "es", "pt", "de", "hu"].filter(l => JSON.stringify(Object.keys(D[l]).filter(k => /^ui\.fid/.test(k)).sort()) !== JSON.stringify(ks))}; });
check("8 limbi: aceleași chei ui.fid* (8 chei)", keys.ks.length === 8 && keys.miss.length === 0, keys);
const badge = await page.evaluate(() => document.querySelector('[data-id="frisian"] .badge.fid') && document.querySelector('[data-id="frisian"] .badge.fid').textContent);
check("cardul variantei arată insigna cu text (nu doar culoare)", /Fidelitate/.test(badge || "") && /Aproximativă/.test(badge || ""), badge);
await page.evaluate(() => document.querySelector('[data-id="english"]').click());
await page.waitForTimeout(300);
const meta = await page.locator("#vmeta .badge.fid").first().innerText();
check("fișa variantei engleze: Fidelitate … Fidelă", /Fidelitate/.test(meta) && /Fidelă/.test(meta), meta);
const ttl = await page.locator("#vmeta .badge.fid").first().getAttribute("title");
check("titlul insignei spune că nu e verificată față de regulament oficial", /nu au fost verificate/.test(ttl || ""), ttl);
await page.evaluate(() => { const b = document.querySelector("[data-close], #vclose, .close"); });
await page.keyboard.press("Escape"); await page.waitForTimeout(200);
await page.click("#aboutbtn"); await page.waitForTimeout(300);
const li = await page.locator("#asrclist li").allInnerTexts();
check("lista ⚠ din «Despre» are nivelul în fiecare element", li.length === 16 && li.every(x => /Fidelitate: (Simplificată|Aproximativă)/.test(x)), li.slice(0, 2));
check("nota despre nivelurile deduse din ⚠ apare", /deduse din notele ⚠/.test(await page.textContent("#afidnote")));
const ax = await axeRun(page);
if (ax === null) console.log("  (axe indisponibil: AXE_PATH nesetat)"); else check("axe 0 în dialogul «Despre»", ax.length === 0, ax);
check("0 erori JS și 0 cereri de rețea", st.errs.length === 0 && st.net.length === 0, {e: st.errs, n: st.net});
await browser.close(); summary();
