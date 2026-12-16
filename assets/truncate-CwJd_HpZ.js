import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./truncate-DOZNA87k.js";import{Rc as n,Zc as r,lr as i,pi as a}from"./index-D4B7C8-8.js";var o=e({TruncatedTextDefault:()=>c}),s=r();function c(){return(0,s.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 rounded-md border p-3 text-sm`,children:[(0,s.jsx)(t,{children:`Short label`}),(0,s.jsx)(t,{children:`Quarterly revenue reconciliation for every region and product line`})]})}var l=e({TruncatedTextHost:()=>d}),u=[`Inbox`,`Quarterly revenue reconciliation for every region`,`Settings`];function d(){return(0,s.jsx)(`div`,{role:`listbox`,"aria-label":`Pages`,className:`flex w-56 flex-col gap-0.5 rounded-md border p-1 text-sm`,children:u.map((e,n)=>(0,s.jsx)(`div`,{role:`option`,"aria-selected":n===0,tabIndex:n===0?0:-1,"data-row":``,className:`flex h-7 items-center rounded px-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring`,children:(0,s.jsx)(t,{host:`[data-row]`,side:`inline-end`,children:e})},e))})}var f=e({TruncatedTextInAControl:()=>p});function p(){return(0,s.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 text-sm`,children:[(0,s.jsx)(`a`,{href:`#reports`,className:`flex min-w-0 rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring`,children:(0,s.jsx)(t,{children:`Reports for the north region, every quarter since launch`})}),(0,s.jsx)(a,{variant:`outline`,size:`sm`,className:`max-w-full justify-start`,children:(0,s.jsx)(t,{children:`Export the whole reconciliation table`})})]})}var m=e({TruncatedTextLines:()=>h});function h(){return(0,s.jsxs)(`div`,{className:`flex w-72 flex-col gap-1 rounded-md border p-3`,children:[(0,s.jsx)(t,{render:e=>(0,s.jsx)(`h3`,{...e,children:e.children}),lines:2,className:`text-base leading-6 font-semibold`,children:`Probe job with a deliberately long name that runs on and on to test how a heading clamps to two lines`}),(0,s.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`Copies the orders table into the warehouse every hour.`})]})}var g=e({TruncatedTextLongList:()=>v}),_=Array.from({length:200},(e,t)=>`Nightly copy of the widgets warehouse, region ${t+1}, from the acme-storage bucket to the reporting dataset`);function v(){return(0,s.jsx)(i,{truncatedText:{measure:`rest`},children:(0,s.jsx)(`ul`,{"aria-label":`Copy jobs`,className:`h-48 w-72 overflow-y-auto rounded-md border text-sm`,children:_.map(e=>(0,s.jsx)(`li`,{tabIndex:-1,className:`flex min-w-0 px-3 py-1.5 outline-none hover:bg-muted focus-visible:bg-muted`,children:(0,s.jsx)(t,{children:e})},e))})})}var y=`import { TruncatedText } from "@kitora/ui/truncate"

export function TruncatedTextDefault() {
  return (
    <div className="flex w-56 flex-col gap-2 rounded-md border p-3 text-sm">
      <TruncatedText>Short label</TruncatedText>
      <TruncatedText>Quarterly revenue reconciliation for every region and product line</TruncatedText>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(y,()=>n(()=>import(`./default-DWDKGXF1.js`),[]));var b=`import { TruncatedText } from "@kitora/ui/truncate"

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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(b,()=>n(()=>import(`./host-CU3jpZqY.js`),[]));var x=`import { Button } from "@kitora/ui/button"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(x,()=>n(()=>import(`./in-a-control-DMSvydm6.js`),[]));var S=`import { TruncatedText } from "@kitora/ui/truncate"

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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>n(()=>import(`./lines-DxvGMStW.js`),[]));var C=`import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { TruncatedText } from "@kitora/ui/truncate"

const JOBS = Array.from({ length: 200 }, (_, i) => \`Nightly copy of the widgets warehouse, region \${i + 1}, from the acme-storage bucket to the reporting dataset\`)

/** A long list: \`measure: "rest"\` for every row, so no row keeps an observer; a text is measured when it is read. */
export function TruncatedTextLongList() {
  return (
    <UIDefaultsProvider truncatedText={{ measure: "rest" }}>
      <ul aria-label="Copy jobs" className="h-48 w-72 overflow-y-auto rounded-md border text-sm">
        {JOBS.map((job) => (
          <li key={job} tabIndex={-1} className="flex min-w-0 px-3 py-1.5 outline-none hover:bg-muted focus-visible:bg-muted">
            <TruncatedText>{job}</TruncatedText>
          </li>
        ))}
      </ul>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(C,()=>n(()=>import(`./long-list-Dx3pBeb1.js`),[]));var w={"./demos/truncate/default.tsx":o,"./demos/truncate/host.tsx":l,"./demos/truncate/in-a-control.tsx":f,"./demos/truncate/lines.tsx":m,"./demos/truncate/long-list.tsx":g},T={"./demos/truncate/default.tsx":y,"./demos/truncate/host.tsx":b,"./demos/truncate/in-a-control.tsx":x,"./demos/truncate/lines.tsx":S,"./demos/truncate/long-list.tsx":C};export{w as modules,T as sources};