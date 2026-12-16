import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./truncate-DN_IsaqE.js";import{Kc as n,Nc as r,ci as i}from"./index-CHmuHawV.js";var a=e({TruncatedTextDefault:()=>s}),o=n();function s(){return(0,o.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 rounded-md border p-3 text-sm`,children:[(0,o.jsx)(t,{children:`Short label`}),(0,o.jsx)(t,{children:`Quarterly revenue reconciliation for every region and product line`})]})}var c=e({TruncatedTextHost:()=>u}),l=[`Inbox`,`Quarterly revenue reconciliation for every region`,`Settings`];function u(){return(0,o.jsx)(`div`,{role:`listbox`,"aria-label":`Pages`,className:`flex w-56 flex-col gap-0.5 rounded-md border p-1 text-sm`,children:l.map((e,n)=>(0,o.jsx)(`div`,{role:`option`,"aria-selected":n===0,tabIndex:n===0?0:-1,"data-row":``,className:`flex h-7 items-center rounded px-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring`,children:(0,o.jsx)(t,{host:`[data-row]`,side:`inline-end`,children:e})},e))})}var d=e({TruncatedTextInAControl:()=>f});function f(){return(0,o.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 text-sm`,children:[(0,o.jsx)(`a`,{href:`#reports`,className:`flex min-w-0 rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring`,children:(0,o.jsx)(t,{children:`Reports for the north region, every quarter since launch`})}),(0,o.jsx)(i,{variant:`outline`,size:`sm`,className:`max-w-full justify-start`,children:(0,o.jsx)(t,{children:`Export the whole reconciliation table`})})]})}var p=e({TruncatedTextLines:()=>m});function m(){return(0,o.jsxs)(`div`,{className:`flex w-72 flex-col gap-1 rounded-md border p-3`,children:[(0,o.jsx)(t,{render:e=>(0,o.jsx)(`h3`,{...e,children:e.children}),lines:2,className:`text-base leading-6 font-semibold`,children:`Probe job with a deliberately long name that runs on and on to test how a heading clamps to two lines`}),(0,o.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`Copies the orders table into the warehouse every hour.`})]})}var h=`import { TruncatedText } from "@kitora/ui/truncate"

export function TruncatedTextDefault() {
  return (
    <div className="flex w-56 flex-col gap-2 rounded-md border p-3 text-sm">
      <TruncatedText>Short label</TruncatedText>
      <TruncatedText>Quarterly revenue reconciliation for every region and product line</TruncatedText>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(h,()=>r(()=>import(`./default-CQP4syc7.js`),[]));var g=`import { TruncatedText } from "@kitora/ui/truncate"

const ROWS = ["Inbox", "Quarterly revenue reconciliation for every region", "Settings"]

/** Rows that take focus themselves while the text sits in an inert link: \`host\` names the row. */
export function TruncatedTextHost() {
  return (
    <div role="listbox" aria-label="Pages" className="flex w-56 flex-col gap-0.5 rounded-md border p-1 text-sm">
      {ROWS.map((label, i) => (
        <div key={label} role="option" aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} data-row="" className="flex h-7 items-center rounded px-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
          <TruncatedText host="[data-row]" side="inline-end">
            {label}
          </TruncatedText>
        </div>
      ))}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(g,()=>r(()=>import(`./host-CHOVS5Ds.js`),[]));var _=`import { Button } from "@kitora/ui/button"
import { TruncatedText } from "@kitora/ui/truncate"

export function TruncatedTextInAControl() {
  return (
    <div className="flex w-56 flex-col gap-2 text-sm">
      <a href="#reports" className="flex min-w-0 rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
        <TruncatedText>Reports for the north region, every quarter since launch</TruncatedText>
      </a>
      <Button variant="outline" size="sm" className="max-w-full justify-start">
        <TruncatedText>Export the whole reconciliation table</TruncatedText>
      </Button>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(_,()=>r(()=>import(`./in-a-control-Dnix8MpO.js`),[]));var v=`import { TruncatedText } from "@kitora/ui/truncate"

export function TruncatedTextLines() {
  return (
    <div className="flex w-72 flex-col gap-1 rounded-md border p-3">
      <TruncatedText render={(props) => <h3 {...props}>{props.children}</h3>} lines={2} className="text-base leading-6 font-semibold">
        Probe job with a deliberately long name that runs on and on to test how a heading clamps to two lines
      </TruncatedText>
      <p className="text-[13px] text-muted-foreground">Copies the orders table into the warehouse every hour.</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>r(()=>import(`./lines-Dat_ViQg.js`),[]));var y={"./demos/truncate/default.tsx":a,"./demos/truncate/host.tsx":c,"./demos/truncate/in-a-control.tsx":d,"./demos/truncate/lines.tsx":p},b={"./demos/truncate/default.tsx":h,"./demos/truncate/host.tsx":g,"./demos/truncate/in-a-control.tsx":_,"./demos/truncate/lines.tsx":v};export{y as modules,b as sources};