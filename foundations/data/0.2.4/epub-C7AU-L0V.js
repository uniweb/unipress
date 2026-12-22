import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{t}from"./jszip.min-CK6fqtAc.js";import{t as n}from"./dist-BW4TXXpC.js";import{n as r}from"./fetch-WccUcQZG.js";import{r as i,t as a}from"./math-css-DBDFJUll.js";var o=e(t(),1);async function s(e,t={}){let{sections:s=[],metadata:u=null}=e||{},{meta:d={},stylesheet:f,identifier:p,cover:h,loadAsset:g}=t,_={...u||{},...d},T=`${a}
${f||`/* Minimal EPUB3 stylesheet — foundations can override via options.stylesheet. */
body {
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.5;
  margin: 0 5%;
}
h1, h2, h3, h4, h5, h6 {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  line-height: 1.2;
  page-break-after: avoid;
}
h1 { font-size: 1.8em; margin-top: 2em; }
h2 { font-size: 1.4em; margin-top: 1.5em; }
h3 { font-size: 1.15em; margin-top: 1em; }
p { margin: 0 0 0.8em; text-indent: 1.25em; }
p:first-child, p.lead { text-indent: 0; }
img { max-width: 100%; height: auto; }
figure { margin: 1em 0; text-align: center; }
figcaption { font-size: 0.9em; color: #555; }
blockquote {
  margin: 1em 1.5em;
  padding-left: 1em;
  border-left: 3px solid #ccc;
  color: #444;
}
code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.92em; }
pre {
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 0.9em;
  background: #f5f5f5;
  padding: 0.75em;
  overflow: auto;
  white-space: pre-wrap;
}
`}`,E=p||_.identifier||w(),D=h||_.cover||_.coverImage,O=1,k=s.map(e=>{let t=i(e,O);return O=t.next,t.html}).map((e,t)=>function(e,t){let r=n(e||``),i={title:``,images:new Set};return c(r,i),{tree:r,title:i.title,images:i.images,index:t}}(e,t)),A=new Set;for(let e of k)for(let t of e.images)A.add(t);D&&A.add(D);let j=A.size?await r(A,{loadAsset:g}):new Map,M=[],N=new Map,P=new Set,F=null;for(let[e,t]of j){if(t.error){console.warn(`@uniweb/press epub: failed to fetch image ${e}: ${t.error.message}`);continue}let n=`images/${t.hash}.${t.ext}`;N.set(e,n);let r=`img-${t.hash}`;P.has(n)||(P.add(n),M.push({id:r,path:n,mime:t.mime||`application/octet-stream`,bytes:t.bytes,isCover:e===D})),e===D&&(F=r)}let I=k.map((e,t)=>{l(e.tree,N,`../`);let n=S({title:e.title||_.title||`Chapter ${t+1}`,language:_.language||`en`,body:m(e.tree),stylesheetHref:`../styles.css`});return{id:`ch-${C(t+1)}`,path:`chapters/ch-${C(t+1)}.xhtml`,title:e.title||`Chapter ${t+1}`,xhtml:n}}),L=F?M.find(e=>e.id===F):null,R=L?{id:`cover-page`,path:`chapters/cover.xhtml`,title:_.coverTitle||`Cover`,xhtml:x({language:_.language||`en`,title:_.title||`Cover`,imagePath:`../${L.path}`,alt:_.coverAlt||_.title||`Cover`}),isCover:!0}:null,z=R?[R,...I]:I,B=new o.default;B.file(`mimetype`,`application/epub+zip`,{compression:`STORE`}),B.file(`META-INF/container.xml`,`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
`);let V=B.folder(`OEBPS`);V.file(`content.opf`,v({id:E,meta:_,chapters:z,images:M,coverImageId:F,coverPageId:R?R.id:null})),V.file(`nav.xhtml`,y({language:_.language||`en`,title:_.title||`Contents`,chapters:I,coverPage:R})),V.file(`toc.ncx`,b({id:E,title:_.title||`Book`,chapters:z})),V.file(`styles.css`,T);for(let e of z)V.file(e.path,e.xhtml);for(let e of M)V.file(e.path,e.bytes);return await B.generateAsync({type:`blob`,mimeType:`application/epub+zip`,compression:`DEFLATE`,compressionOptions:{level:6}})}function c(e,t){let n=e.childNodes||[];for(let e of n){if(e.nodeName===`#text`)continue;let n=(e.tagName||``).toLowerCase();if(t.title||n!==`h1`&&n!==`h2`&&n!==`h3`||(t.title=u(e).trim()),n===`img`){let n=d(e,`src`);n&&!/^data:/i.test(n)&&t.images.add(n)}e.childNodes&&c(e,t)}}function l(e,t,n){let r=e.childNodes||[];for(let e of r)if(e.nodeName!==`#text`){if((e.tagName||``).toLowerCase()===`img`){let r=d(e,`src`),i=r&&t.get(r);i&&f(e,`src`,n+i)}e.childNodes&&l(e,t,n)}}function u(e){if(e.nodeName===`#text`)return e.value||``;let t=``;for(let n of e.childNodes||[])t+=u(n);return t}function d(e,t){for(let n of e.attrs||[])if(n.name===t)return n.value;return null}function f(e,t,n){e.attrs||=[];for(let r of e.attrs)if(r.name===t){r.value=n;return}e.attrs.push({name:t,value:n})}var p=new Set([`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`param`,`source`,`track`,`wbr`]);function m(e){if(e.nodeName===`#text`)return g(e.value||``);if(e.nodeName===`#document-fragment`)return(e.childNodes||[]).map(m).join(``);let t=(e.tagName||``).toLowerCase();if(!t)return(e.childNodes||[]).map(m).join(``);let n=h(e.attrs||[]);return p.has(t)?`<${t}${n}/>`:`<${t}${n}>${(e.childNodes||[]).map(m).join(``)}</${t}>`}function h(e){if(!e.length)return``;let t=``;for(let n of e){let e=n.name,r=n.value==null?``:String(n.value);t+=` ${e}="${_(r)}"`}return t}function g(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function _(e){return String(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function v({id:e,meta:t,chapters:n,images:r,coverImageId:i,coverPageId:a}){let o=t.title||`Untitled`,s=t.language||`en`,c=t.author,l=t.publisher,u=t.description,d=t.subject,f=t.rights,p=t.date||new Date().toISOString().slice(0,19)+`Z`,m=[`    <dc:identifier id="pub-id">${g(e)}</dc:identifier>`,`    <dc:title>${g(o)}</dc:title>`,`    <dc:language>${g(s)}</dc:language>`];c&&m.push(`    <dc:creator>${g(c)}</dc:creator>`),l&&m.push(`    <dc:publisher>${g(l)}</dc:publisher>`),u&&m.push(`    <dc:description>${g(u)}</dc:description>`),d&&m.push(`    <dc:subject>${g(d)}</dc:subject>`),f&&m.push(`    <dc:rights>${g(f)}</dc:rights>`),m.push(`    <meta property="dcterms:modified">${g(p)}</meta>`),i&&m.push(`    <meta name="cover" content="${_(i)}"/>`);let h=[`    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,`    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,`    <item id="css" href="styles.css" media-type="text/css"/>`];for(let e of n){let t=[/<math[\s>]/.test(e.xhtml||``)&&`mathml`,/<svg[\s>]/.test(e.xhtml||``)&&`svg`].filter(Boolean),n=t.length?` properties="${t.join(` `)}"`:``;h.push(`    <item id="${_(e.id)}" href="${_(e.path)}" media-type="application/xhtml+xml"${n}/>`)}for(let e of r){let t=e.id===i?` properties="cover-image"`:``;h.push(`    <item id="${_(e.id)}" href="${_(e.path)}" media-type="${_(e.mime)}"${t}/>`)}let v=n.map(e=>`    <itemref${e.id===a?` idref="${_(e.id)}" linear="no"`:` idref="${_(e.id)}"`}/>`);return v.push(`    <itemref idref="nav" linear="no"/>`),`<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="pub-id" xml:lang="${_(s)}">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
${m.join(`
`)}
  </metadata>
  <manifest>
${h.join(`
`)}
  </manifest>
  <spine toc="ncx">
${v.join(`
`)}
  </spine>
</package>
`}function y({language:e,title:t,chapters:n,coverPage:r}){let i=n.map(e=>`        <li><a href="${_(e.path)}">${g(e.title)}</a></li>`).join(`
`),a=[];r&&a.push(`        <li><a epub:type="cover" href="${_(r.path)}">Cover</a></li>`),a.push(`        <li><a epub:type="toc" href="nav.xhtml#toc">Table of Contents</a></li>`),n.length&&a.push(`        <li><a epub:type="bodymatter" href="${_(n[0].path)}">Start of Content</a></li>`);let o=`    <nav epub:type="landmarks" id="landmarks" hidden="hidden">
      <h2>Landmarks</h2>
      <ol>
${a.join(`
`)}
      </ol>
    </nav>`;return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${_(e)}">
  <head>
    <meta charset="utf-8"/>
    <title>${g(t)}</title>
  </head>
  <body>
    <nav epub:type="toc" id="toc">
      <h1>${g(t)}</h1>
      <ol>
${i}
      </ol>
    </nav>
${o}
  </body>
</html>
`}function b({id:e,title:t,chapters:n}){let r=n.map((e,t)=>`    <navPoint id="${_(e.id)}" playOrder="${t+1}">
      <navLabel><text>${g(e.title)}</text></navLabel>
      <content src="${_(e.path)}"/>
    </navPoint>`).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${_(e)}"/>
    <meta name="dtb:depth" content="1"/>
  </head>
  <docTitle><text>${g(t)}</text></docTitle>
  <navMap>
${r}
  </navMap>
</ncx>
`}function x({language:e,title:t,imagePath:n,alt:r}){return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${_(e)}">
  <head>
    <meta charset="utf-8"/>
    <title>${g(t)}</title>
    <style type="text/css">
      body { margin: 0; padding: 0; text-align: center; }
      img { max-width: 100%; max-height: 100vh; height: auto; }
    </style>
  </head>
  <body epub:type="cover">
    <div><img src="${_(n)}" alt="${_(r)}"/></div>
  </body>
</html>
`}function S({title:e,language:t,body:n,stylesheetHref:r}){let i=r?`    <link rel="stylesheet" type="text/css" href="${_(r)}"/>
`:``;return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${_(t)}">
  <head>
    <meta charset="utf-8"/>
    <title>${g(e)}</title>
${i}  </head>
  <body>
${n}
  </body>
</html>
`}function C(e){return String(e).padStart(2,`0`)}function w(){if(globalThis.crypto?.randomUUID)return`urn:uuid:`+globalThis.crypto.randomUUID();let e=()=>Math.floor(Math.random()*65536).toString(16).padStart(4,`0`);return`urn:uuid:${e()}${e()}-${e()}-4${e().slice(1)}-a${e().slice(1)}-${e()}${e()}${e()}`}var T=`/* Minimal EPUB3 stylesheet — foundations can override via options.stylesheet. */
body {
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.5;
  margin: 0 5%;
}
h1, h2, h3, h4, h5, h6 {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  line-height: 1.2;
  page-break-after: avoid;
}
h1 { font-size: 1.8em; margin-top: 2em; }
h2 { font-size: 1.4em; margin-top: 1.5em; }
h3 { font-size: 1.15em; margin-top: 1em; }
p { margin: 0 0 0.8em; text-indent: 1.25em; }
p:first-child, p.lead { text-indent: 0; }
img { max-width: 100%; height: auto; }
figure { margin: 1em 0; text-align: center; }
figcaption { font-size: 0.9em; color: #555; }
blockquote {
  margin: 1em 1.5em;
  padding-left: 1em;
  border-left: 3px solid #ccc;
  color: #444;
}
code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.92em; }
pre {
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 0.9em;
  background: #f5f5f5;
  padding: 0.75em;
  overflow: auto;
  white-space: pre-wrap;
}
`;export{T as DEFAULT_STYLESHEET,x as buildCoverXhtml,y as buildNav,b as buildNcx,v as buildOpf,s as compileEpub,m as serializeXhtml,S as wrapChapterXhtml};