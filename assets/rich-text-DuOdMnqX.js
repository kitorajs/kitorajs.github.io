var e=[`json`,`html`],t=new Set([`paragraph`,`heading`,`blockquote`,`codeBlock`,`listItem`,`horizontalRule`]),n=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function r(e){return n(e)&&e.type===`doc`}function i(e){return n(e)&&typeof e.type==`string`&&(e.text===void 0||typeof e.text==`string`)&&(e.content===void 0||Array.isArray(e.content))}function a(e){if(e.type===`text`)return e.text??``;if(e.type===`hardBreak`)return`
`;let n=(e.content??[]).filter(i).map(a).join(``);return t.has(e.type)&&!n.endsWith(`
`)?`${n}\n`:n}var o={amp:`&`,lt:`<`,gt:`>`,quot:`"`,"#39":`'`,nbsp:` `};function s(e){return r(e)?a(e).replace(/\n+$/,``):typeof e==`string`?e.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|h[1-6]|li|blockquote|pre)>/gi,`
`).replace(/<[^>]*>/g,``).replace(/&(amp|lt|gt|quot|#39|nbsp);/g,(e,t)=>o[t]??``).replace(/\n+$/,``):``}function c(e){return s(e).replace(/\n/g,``).length}function l(e){if(e.type===`hardBreak`)return`  
`;if(e.type!==`text`)return(e.content??[]).filter(i).map(l).join(``);let t=e.text??``;for(let n of e.marks??[])n.type===`bold`?t=`**${t}**`:n.type===`italic`?t=`_${t}_`:n.type===`strike`?t=`~~${t}~~`:n.type===`code`?t=`\`${t}\``:n.type===`link`&&typeof n.attrs?.href==`string`&&(t=`[${t}](${n.attrs.href})`);return t}function u(e,t){let n=`  `.repeat(t);return e.filter(i).flatMap(e=>{let r=()=>(e.content??[]).filter(i).map(l).join(``);switch(e.type){case`paragraph`:return[r()];case`heading`:{let t=typeof e.attrs?.level==`number`?e.attrs.level:1;return[`${`#`.repeat(t)} ${r()}`]}case`blockquote`:return[u(e.content??[],0).join(`

`).replace(/^/gm,`> `)];case`codeBlock`:return[`\`\`\`${typeof e.attrs?.language==`string`?e.attrs.language:``}\n${a(e).replace(/\n$/,``)}\n\`\`\``];case`horizontalRule`:return[`---`];case`bulletList`:case`orderedList`:{let r=typeof e.attrs?.start==`number`?e.attrs.start:1;return[(e.content??[]).filter(i).map((i,a)=>{let o=e.type===`bulletList`?`-`:`${r+a}.`,[s=``,...c]=u(i.content??[],t+1);return[`${n}${o} ${s}`,...c].join(`
`)}).join(`
`)]}default:return[r()]}})}function d(e){return r(e)?u(e.content??[],0).join(`

`):``}export{d as i,r as n,c as r,e as t};