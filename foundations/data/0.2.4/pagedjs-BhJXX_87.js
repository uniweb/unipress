import{n as e,r as t}from"./math-css-DBDFJUll.js";async function n(e,t={}){let{mode:n=`html`,meta:a={},stylesheet:o,polyfillUrl:s,...c}=t,l=i({body:(e&&e.sections||[]).join(`
`),meta:{...e?.metadata||{},...a},stylesheet:o,polyfillUrl:s});if(n===`html`)return new Blob([l],{type:`text/html; charset=utf-8`});if(n===`server`)return r(l,c);throw Error(`pagedjs adapter: unknown mode "${n}". Valid modes: 'html' (returns paged-ready HTML), 'server' (POSTs HTML to endpoint, receives PDF).`)}async function r(e,t={}){let n=t.endpoint||`/__press/pagedjs/compile`,r=new FormData,i;r.append(`document.html`,new Blob([e],{type:`text/html`}),`document.html`);try{i=await fetch(n,{method:`POST`,body:r})}catch(e){throw Error(`pagedjs adapter (server mode): request to ${n} failed. Is the dev server (or your compile endpoint) running? Original error: ${e.message||e}`)}if(!i.ok){let e=await i.text().catch(()=>`(no body)`);throw Error(`pagedjs adapter (server mode): ${n} returned ${i.status} ${i.statusText}.
${e}`)}let a=await i.blob();return a.type===`application/pdf`?a:new Blob([await a.arrayBuffer()],{type:`application/pdf`})}function i({body:n=``,meta:r={},stylesheet:i,polyfillUrl:l}={}){n=t(n).html;let u=r.language??`en`,d=r.title??`Book`,f=`${e}
${i||`
/* Hidden metadata block — the DOM carries it for CSS string-set / string() */
[data-pagedjs-metadata] { display: none; }

/* Page geometry — 6×9 US trade size */
@page {
  size: 6in 9in;
  margin: 0.75in 0.5in 0.75in 0.75in;
}
@page :left  { margin: 0.75in 0.75in 0.75in 0.5in; }
@page :right { margin: 0.75in 0.5in 0.75in 0.75in; }

/* Named string for running headers */
h1 { string-set: chapter content(); }
@page :left  { @top-left  { content: string(chapter); font-size: 9pt; color: #666; } }
@page :right { @top-right { content: string(chapter); font-size: 9pt; color: #666; } }

/* Page number footer */
@page :left  { @bottom-left  { content: counter(page); font-size: 9pt; } }
@page :right { @bottom-right { content: counter(page); font-size: 9pt; } }

/* Chapter openers: start on recto */
h1 {
  break-before: recto;
  page: chapter-opener;
  font-size: 22pt;
  margin-top: 2in;
}
@page chapter-opener {
  @top-left { content: none; }
  @top-right { content: none; }
}

/* Body typography */
body {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 11pt;
  line-height: 1.45;
  hyphens: auto;
}
p { margin: 0 0 0.75em; text-indent: 1.25em; }
p.lead, p:first-child { text-indent: 0; }
h2 { font-size: 14pt; margin: 1.5em 0 0.5em; page-break-after: avoid; }
h3 { font-size: 12pt; margin: 1.2em 0 0.4em; page-break-after: avoid; }
code { font-family: ui-monospace, Menlo, monospace; font-size: 0.92em; }
pre {
  font-size: 9.5pt;
  padding: 0.8em;
  background: #f5f5f5;
  overflow: hidden;
  page-break-inside: avoid;
}
blockquote {
  border-left: 3px solid #ccc;
  margin: 1em 0;
  padding: 0 0 0 1em;
  color: #444;
  font-style: italic;
}
ul, ol { margin: 0.5em 0 0.75em 1.5em; }
figure { break-inside: avoid; }
`}`,p=l||`https://unpkg.com/pagedjs@0.4.3/dist/paged.polyfill.js`;return`<!doctype html>
<html lang="${c(u)}">
  <head>
    <meta charset="utf-8" />
    <title>${s(d)}</title>
${a(r)}    <style>${f}</style>
    <script src="${c(p)}" defer><\/script>
  </head>
  <body>
${o(r)}${n}
  </body>
</html>`}function a(e){let t=[];return e?.author&&t.push(`    <meta name="author" content="${c(e.author)}" />`),e?.description&&t.push(`    <meta name="description" content="${c(e.description)}" />`),e?.subject&&t.push(`    <meta name="subject" content="${c(e.subject)}" />`),t.length?t.join(`
`)+`
`:``}function o(e){if(!e||typeof e!=`object`)return``;let t=Object.entries(e).filter(([,e])=>e!=null&&typeof e!=`object`);return t.length?`    <div data-pagedjs-metadata hidden>
${t.map(([e,t])=>`      <span data-field="${c(e)}">${s(String(t))}</span>`).join(`
`)}
    </div>
`:``}function s(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function c(e){return String(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}var l=`https://unpkg.com/pagedjs@0.4.3/dist/paged.polyfill.js`,u=`
/* Hidden metadata block — the DOM carries it for CSS string-set / string() */
[data-pagedjs-metadata] { display: none; }

/* Page geometry — 6×9 US trade size */
@page {
  size: 6in 9in;
  margin: 0.75in 0.5in 0.75in 0.75in;
}
@page :left  { margin: 0.75in 0.75in 0.75in 0.5in; }
@page :right { margin: 0.75in 0.5in 0.75in 0.75in; }

/* Named string for running headers */
h1 { string-set: chapter content(); }
@page :left  { @top-left  { content: string(chapter); font-size: 9pt; color: #666; } }
@page :right { @top-right { content: string(chapter); font-size: 9pt; color: #666; } }

/* Page number footer */
@page :left  { @bottom-left  { content: counter(page); font-size: 9pt; } }
@page :right { @bottom-right { content: counter(page); font-size: 9pt; } }

/* Chapter openers: start on recto */
h1 {
  break-before: recto;
  page: chapter-opener;
  font-size: 22pt;
  margin-top: 2in;
}
@page chapter-opener {
  @top-left { content: none; }
  @top-right { content: none; }
}

/* Body typography */
body {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 11pt;
  line-height: 1.45;
  hyphens: auto;
}
p { margin: 0 0 0.75em; text-indent: 1.25em; }
p.lead, p:first-child { text-indent: 0; }
h2 { font-size: 14pt; margin: 1.5em 0 0.5em; page-break-after: avoid; }
h3 { font-size: 12pt; margin: 1.2em 0 0.4em; page-break-after: avoid; }
code { font-family: ui-monospace, Menlo, monospace; font-size: 0.92em; }
pre {
  font-size: 9.5pt;
  padding: 0.8em;
  background: #f5f5f5;
  overflow: hidden;
  page-break-inside: avoid;
}
blockquote {
  border-left: 3px solid #ccc;
  margin: 1em 0;
  padding: 0 0 0 1em;
  color: #444;
  font-style: italic;
}
ul, ol { margin: 0.5em 0 0.75em 1.5em; }
figure { break-inside: avoid; }
`;export{l as DEFAULT_POLYFILL_URL,u as DEFAULT_STYLESHEET,n as compilePagedjs,i as emitDocument};