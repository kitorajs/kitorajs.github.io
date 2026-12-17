import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-RTRzvQ44.js";import{Qc as n,lr as r,mi as i,zc as a}from"./index-5_MGVkUx.js";var o=e({TruncatedTextDefault:()=>c}),s=n();function c(){return(0,s.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 rounded-md border p-3 text-sm`,children:[(0,s.jsx)(t,{children:`Short label`}),(0,s.jsx)(t,{children:`Quarterly revenue reconciliation for every region and product line`})]})}var l=e({TruncatedTextHost:()=>d}),u=[`Inbox`,`Quarterly revenue reconciliation for every region`,`Settings`];function d(){return(0,s.jsx)(`div`,{role:`listbox`,"aria-label":`Pages`,className:`flex w-56 flex-col gap-0.5 rounded-md border p-1 text-sm`,children:u.map((e,n)=>(0,s.jsx)(`div`,{role:`option`,"aria-selected":n===0,tabIndex:n===0?0:-1,"data-row":``,className:`flex h-7 items-center rounded px-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring`,children:(0,s.jsx)(t,{host:`[data-row]`,side:`inline-end`,children:e})},e))})}var f=e({TruncatedTextInAControl:()=>p});function p(){return(0,s.jsxs)(`div`,{className:`flex w-56 flex-col gap-2 text-sm`,children:[(0,s.jsx)(`a`,{href:`#reports`,className:`flex min-w-0 rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring`,children:(0,s.jsx)(t,{children:`Reports for the north region, every quarter since launch`})}),(0,s.jsx)(i,{variant:`outline`,size:`sm`,className:`max-w-full justify-start`,children:(0,s.jsx)(t,{children:`Export the whole reconciliation table`})})]})}var m=e({TruncatedTextLines:()=>h});function h(){return(0,s.jsxs)(`div`,{className:`flex w-72 flex-col gap-1 rounded-md border p-3`,children:[(0,s.jsx)(t,{render:e=>(0,s.jsx)(`h3`,{...e,children:e.children}),lines:2,className:`text-base leading-6 font-semibold`,children:`Probe job with a deliberately long name that runs on and on to test how a heading clamps to two lines`}),(0,s.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`Copies the orders table into the warehouse every hour.`})]})}var g=e({TruncatedTextLongList:()=>v}),_=Array.from({length:200},(e,t)=>`Nightly copy of the widgets warehouse, region ${t+1}, from the acme-storage bucket to the reporting dataset`);function v(){return(0,s.jsx)(r,{truncatedText:{measure:`rest`},children:(0,s.jsx)(`ul`,{"aria-label":`Copy jobs`,className:`h-48 w-72 overflow-y-auto rounded-md border text-sm`,children:_.map(e=>(0,s.jsx)(`li`,{tabIndex:-1,className:`flex min-w-0 px-3 py-1.5 outline-none hover:bg-muted focus-visible:bg-muted`,children:(0,s.jsx)(t,{children:e})},e))})})}var y=e({TruncatedTextReveal:()=>x}),b=[{reveal:`tooltip`,title:`tooltip (default)`},{reveal:`popover`,title:`popover`},{reveal:`none`,title:`none`}];function x(){return(0,s.jsx)(`div`,{className:`flex flex-col gap-3 text-sm`,children:b.map(({reveal:e,title:n})=>(0,s.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,s.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:n}),(0,s.jsx)(`div`,{className:`flex w-56 items-center`,children:(0,s.jsx)(t,{reveal:e,children:`Quarterly revenue reconciliation for every region and product line`})})]},e))})}var S=`import { TruncatedText } from "@kitora/ui/truncate"

export function TruncatedTextDefault() {
  return (
    <div className="flex w-56 flex-col gap-2 rounded-md border p-3 text-sm">
      <TruncatedText>Short label</TruncatedText>
      <TruncatedText>Quarterly revenue reconciliation for every region and product line</TruncatedText>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>a(()=>import(`./default-BBRfBPsY.js`),[]));var C=`import { TruncatedText } from "@kitora/ui/truncate"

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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(C,()=>a(()=>import(`./host-C4FXNrjb.js`),[]));var w=`import { Button } from "@kitora/ui/button"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(w,()=>a(()=>import(`./in-a-control-C6phvp_V.js`),[]));var T=`import { TruncatedText } from "@kitora/ui/truncate"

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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(T,()=>a(()=>import(`./lines-TkC_W3r_.js`),[]));var E=`import { UIDefaultsProvider } from "@kitora/ui/defaults"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>a(()=>import(`./long-list-CXgu74nw.js`),[]));var D=`import { TruncatedText, type TruncationReveal } from "@kitora/ui/truncate"

const WAYS: readonly { reveal: TruncationReveal; title: string }[] = [
  { reveal: "tooltip", title: "tooltip (default)" },
  { reveal: "popover", title: "popover" },
  { reveal: "none", title: "none" },
]

/** The three ways to reach the rest of a cut text; \`UIDefaultsProvider truncatedText={{ reveal }}\` sets one app-wide. */
export function TruncatedTextReveal() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      {WAYS.map(({ reveal, title }) => (
        <div key={reveal} className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{title}</span>
          <div className="flex w-56 items-center">
            <TruncatedText reveal={reveal}>Quarterly revenue reconciliation for every region and product line</TruncatedText>
          </div>
        </div>
      ))}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>a(()=>import(`./reveal-YwoN9QJr.js`),[]));var O={"./demos/truncate/default.tsx":o,"./demos/truncate/host.tsx":l,"./demos/truncate/in-a-control.tsx":f,"./demos/truncate/lines.tsx":m,"./demos/truncate/long-list.tsx":g,"./demos/truncate/reveal.tsx":y},k={"./demos/truncate/default.tsx":S,"./demos/truncate/host.tsx":C,"./demos/truncate/in-a-control.tsx":w,"./demos/truncate/lines.tsx":T,"./demos/truncate/long-list.tsx":E,"./demos/truncate/reveal.tsx":D};export{O as modules,k as sources};