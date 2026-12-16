import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{n,t as r}from"./italic-LEk5GWme.js";import{t as i}from"./download-DktA9Lrw.js";import{t as a}from"./pin-BcevSwHi.js";import{t as o}from"./redo-2-CXGUo9lv.js";import{t as s}from"./refresh-cw-CN-XZLoY.js";import{t as c}from"./settings-BFvilkJm.js";import{t as l}from"./star-o2LT3FXt.js";import{t as u}from"./trash-2-D0dGtaAo.js";import{t as d}from"./undo-2-TimV_M5J.js";import{t as f}from"./underline-DBKICL0P.js";import{En as p,Ii as m,Kc as h,Nc as g,Tn as _,Xc as v,wn as y}from"./index-CHmuHawV.js";import{t as b}from"./separator-BTwCxF9h.js";var x=e({IconButtonAppWideName:()=>C}),S=h();function C(){return(0,S.jsx)(p,{iconButton:{name:`tooltip`},children:(0,S.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,S.jsx)(y,{label:`Bold`,children:(0,S.jsx)(n,{})}),(0,S.jsx)(y,{label:`Italic`,children:(0,S.jsx)(r,{})}),(0,S.jsx)(_,{label:`Delete row`,children:(0,S.jsx)(`button`,{type:`button`,className:`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,S.jsx)(u,{className:`size-4`})})})]})})}var w=e({IconButtonCompose:()=>D}),T=t(v(),1),E=[{mark:`bold`,label:`Bold`,icon:(0,S.jsx)(n,{})},{mark:`italic`,label:`Italic`,icon:(0,S.jsx)(r,{})},{mark:`underline`,label:`Underline`,icon:(0,S.jsx)(f,{})}];function D(){let[e,t]=(0,T.useState)(new Set([`bold`])),n=e=>t(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n});return(0,S.jsxs)(`div`,{role:`toolbar`,"aria-label":`Formatting`,className:`inline-flex items-center gap-0.5 rounded-lg border bg-card p-1 shadow-xs`,children:[(0,S.jsx)(y,{label:`Undo`,children:(0,S.jsx)(d,{})}),(0,S.jsx)(y,{label:`Redo`,disabled:!0,children:(0,S.jsx)(o,{})}),(0,S.jsx)(b,{orientation:`vertical`,className:`mx-1 data-vertical:h-5 data-vertical:self-center`}),E.map(t=>(0,S.jsx)(y,{label:t.label,pressed:e.has(t.mark),onClick:()=>n(t.mark),children:t.icon},t.mark))]})}var O=e({IconButtonLoadingAndToggle:()=>k});function k(){let[e,t]=(0,T.useState)(!1),[i,a]=(0,T.useState)(!1);return(0,S.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[(0,S.jsx)(y,{label:`Refresh`,variant:`outline`,size:`default`,loading:e,onClick:()=>{t(!0),window.setTimeout(()=>t(!1),1500)},children:(0,S.jsx)(s,{})}),(0,S.jsx)(`span`,{className:`mx-1 h-5 w-px bg-border`,"aria-hidden":`true`}),(0,S.jsx)(y,{label:`Bold`,defaultPressed:!0,tooltip:!0,children:(0,S.jsx)(n,{})}),(0,S.jsx)(y,{label:`Italic`,pressed:i,onPressedChange:a,tooltip:!0,children:(0,S.jsx)(r,{})})]})}var A=e({IconButtonSizesAndStates:()=>j});function j(){let[e,t]=(0,T.useState)(!0),[n,r]=(0,T.useState)(!1);return(0,S.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[(0,S.jsx)(y,{label:`Settings`,size:`xs`,children:(0,S.jsx)(c,{})}),(0,S.jsx)(y,{label:`Settings`,children:(0,S.jsx)(c,{})}),(0,S.jsx)(y,{label:`Settings`,size:`default`,variant:`outline`,children:(0,S.jsx)(c,{})}),(0,S.jsx)(y,{label:`Settings`,size:`lg`,variant:`outline`,children:(0,S.jsx)(c,{})}),(0,S.jsx)(`span`,{className:`mx-1 h-5 w-px bg-border`,"aria-hidden":`true`}),(0,S.jsx)(y,{label:`Star`,pressed:e,onClick:()=>t(e=>!e),children:(0,S.jsx)(l,{})}),(0,S.jsx)(y,{label:`Pin`,pressed:n,onClick:()=>r(e=>!e),children:(0,S.jsx)(a,{})}),(0,S.jsx)(y,{label:`Settings`,disabled:!0,children:(0,S.jsx)(c,{})})]})}var M=e({IconButtonTooltips:()=>N});function N(){return(0,S.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[(0,S.jsx)(y,{label:`Copy link`,tooltip:!0,children:(0,S.jsx)(m,{})}),(0,S.jsx)(y,{label:`Download`,tooltip:(0,S.jsxs)(S.Fragment,{children:[`Download`,(0,S.jsx)(`kbd`,{className:`rounded-sm bg-background/20 px-1 font-mono text-[10px]`,children:`⌘S`})]}),"aria-keyshortcuts":`Meta+S`,children:(0,S.jsx)(i,{})}),(0,S.jsx)(y,{label:`Delete`,tooltip:!1,variant:`destructive-soft`,children:(0,S.jsx)(u,{})})]})}var P=`import { Bold, Italic, Trash2 } from "lucide-react"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconButton, IconName } from "@kitora/ui/icon-button"

/** One app-wide choice for every icon-only control's hover name: here Kitora's tooltip, the kits' own buttons included. */
export function IconButtonAppWideName() {
  return (
    <UIDefaultsProvider iconButton={{ name: "tooltip" }}>
      <div className="flex items-center gap-1">
        <IconButton label="Bold">
          <Bold />
        </IconButton>
        <IconButton label="Italic">
          <Italic />
        </IconButton>
        {/* a kit's own icon button takes the same choice through IconName */}
        <IconName label="Delete row">
          <button type="button" className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            <Trash2 className="size-4" />
          </button>
        </IconName>
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>g(()=>import(`./app-wide-name-CEEGEhxC.js`),[]));var F=`import { useState, type ReactNode } from "react"
import { Bold, Italic, Redo2, Underline, Undo2 } from "lucide-react"
import { IconButton } from "@kitora/ui/icon-button"
import { Separator } from "@kitora/ui/separator"

type Mark = "bold" | "italic" | "underline"

const MARKS: readonly { readonly mark: Mark; readonly label: string; readonly icon: ReactNode }[] = [
  { mark: "bold", label: "Bold", icon: <Bold /> },
  { mark: "italic", label: "Italic", icon: <Italic /> },
  { mark: "underline", label: "Underline", icon: <Underline /> },
]

export function IconButtonCompose() {
  const [on, setOn] = useState<ReadonlySet<Mark>>(new Set(["bold"]))
  const toggle = (mark: Mark) =>
    setOn((prev) => {
      const next = new Set(prev)
      if (next.has(mark)) next.delete(mark)
      else next.add(mark)
      return next
    })
  return (
    <div role="toolbar" aria-label="Formatting" className="inline-flex items-center gap-0.5 rounded-lg border bg-card p-1 shadow-xs">
      <IconButton label="Undo"><Undo2 /></IconButton>
      <IconButton label="Redo" disabled><Redo2 /></IconButton>
      <Separator orientation="vertical" className="mx-1 data-vertical:h-5 data-vertical:self-center" />
      {MARKS.map((m) => (
        <IconButton key={m.mark} label={m.label} pressed={on.has(m.mark)} onClick={() => toggle(m.mark)}>
          {m.icon}
        </IconButton>
      ))}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>g(()=>import(`./compose-CFgvJXGR.js`),[]));var I=`import { useState } from "react"
import { Bold, Italic, RefreshCw } from "lucide-react"
import { IconButton } from "@kitora/ui/icon-button"

/** A loading icon button (the spinner replaces the icon, the label stays its name) and real toggles, uncontrolled and controlled. */
export function IconButtonLoadingAndToggle() {
  const [refreshing, setRefreshing] = useState(false)
  const [italic, setItalic] = useState(false)
  const refresh = () => {
    setRefreshing(true)
    window.setTimeout(() => setRefreshing(false), 1500)
  }
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconButton label="Refresh" variant="outline" size="default" loading={refreshing} onClick={refresh}>
        <RefreshCw />
      </IconButton>
      <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
      <IconButton label="Bold" defaultPressed tooltip>
        <Bold />
      </IconButton>
      <IconButton label="Italic" pressed={italic} onPressedChange={setItalic} tooltip>
        <Italic />
      </IconButton>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(I,()=>g(()=>import(`./loading-and-toggle-CXrIbzPC.js`),[]));var L=`import { useState } from "react"
import { Pin, Settings, Star } from "lucide-react"
import { IconButton } from "@kitora/ui/icon-button"

export function IconButtonSizesAndStates() {
  const [starred, setStarred] = useState(true)
  const [pinned, setPinned] = useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconButton label="Settings" size="xs"><Settings /></IconButton>
      <IconButton label="Settings"><Settings /></IconButton>
      <IconButton label="Settings" size="default" variant="outline"><Settings /></IconButton>
      <IconButton label="Settings" size="lg" variant="outline"><Settings /></IconButton>
      <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
      <IconButton label="Star" pressed={starred} onClick={() => setStarred((v) => !v)}><Star /></IconButton>
      <IconButton label="Pin" pressed={pinned} onClick={() => setPinned((v) => !v)}><Pin /></IconButton>
      <IconButton label="Settings" disabled><Settings /></IconButton>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>g(()=>import(`./sizes-and-states-mwiRlH2e.js`),[]));var R=`import { Copy, Download, Trash2 } from "lucide-react"
import { IconButton } from "@kitora/ui/icon-button"

export function IconButtonTooltips() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconButton label="Copy link" tooltip><Copy /></IconButton>
      <IconButton
        label="Download"
        tooltip={
          <>
            Download
            <kbd className="rounded-sm bg-background/20 px-1 font-mono text-[10px]">⌘S</kbd>
          </>
        }
        aria-keyshortcuts="Meta+S"
      >
        <Download />
      </IconButton>
      <IconButton label="Delete" tooltip={false} variant="destructive-soft"><Trash2 /></IconButton>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>g(()=>import(`./tooltips-S6eTob5F.js`),[]));var z={"./demos/icon-button/app-wide-name.tsx":x,"./demos/icon-button/compose.tsx":w,"./demos/icon-button/loading-and-toggle.tsx":O,"./demos/icon-button/sizes-and-states.tsx":A,"./demos/icon-button/tooltips.tsx":M},B={"./demos/icon-button/app-wide-name.tsx":P,"./demos/icon-button/compose.tsx":F,"./demos/icon-button/loading-and-toggle.tsx":I,"./demos/icon-button/sizes-and-states.tsx":L,"./demos/icon-button/tooltips.tsx":R};export{z as modules,B as sources};