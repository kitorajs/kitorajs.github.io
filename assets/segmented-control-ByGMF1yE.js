import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{r as n,t as r}from"./radio-group-aNCP7Qir.js";import{t as i}from"./toggle-group-CaQzERIy.js";import{t as a}from"./monitor-W4MDydX6.js";import{t as o}from"./moon-hEabbLu-.js";import{t as s}from"./sun-BBB5UwPG.js";import{n as c,t as l}from"./text-align-end-_WAa4CVh.js";import{t as u}from"./text-align-start-llfgmnn8.js";import{Po as d,Qc as f,ci as p,di as m,li as h,nl as g,zc as _}from"./index-DU0w7Kkl.js";import{t as v}from"./badge-CJ7llGb3.js";import{n as y,t as b}from"./card-RgwmCa8p.js";import{n as x,t as S}from"./segmented-control-DYVCXh-G.js";var C=e({SegmentedControlBasic:()=>D}),w=t(g(),1),T=f(),E=[{value:`day`,label:`Day`},{value:`week`,label:`Week`},{value:`month`,label:`Month`}];function D(){let[e,t]=(0,w.useState)(`week`);return(0,T.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,T.jsx)(S,{"aria-label":`Calendar view`,value:e,onValueChange:t,options:E}),(0,T.jsxs)(`p`,{className:`text-[13px] text-muted-foreground`,children:[`View: `,e,` (pressing it again keeps it)`]}),(0,T.jsx)(S,{"aria-label":`Calendar view, uncontrolled`,options:E,indicator:!0})]})}var O=e({SegmentedControlBuildYourOwn:()=>M}),k=[{value:`day`,label:`Day`},{value:`week`,label:`Week`},{value:`month`,label:`Month`},{value:`year`,label:`Year`,disabled:!0}],A=`inline-flex w-fit items-center gap-0.5 rounded-[var(--dk-toggle-group-radius,calc(var(--radius)*0.75))] border bg-muted/60 p-0.5 data-disabled:opacity-50`,j=`h-7 rounded-[max(0px,calc(var(--dk-toggle-group-radius,calc(var(--radius)*0.75))-2px))] px-2 text-[13px] font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm data-checked:bg-background data-checked:text-foreground data-checked:shadow-sm data-disabled:pointer-events-none data-disabled:opacity-50`;function M({semantics:e=`toggle`,value:t,defaultValue:a,onValueChange:o,disabled:s=!1}){let[c,l]=(0,w.useState)(a),u=t??c??k[0]?.value??``,f=e=>{e!==u&&(l(e),o?.(e))};return e===`radio`?(0,T.jsx)(r,{"aria-label":`Calendar view`,value:u,onValueChange:f,disabled:s,enableHomeAndEndKeys:!0,"data-orientation":`horizontal`,className:A,children:k.map(e=>(0,T.jsx)(n,{value:e.value,disabled:e.disabled,nativeButton:!0,render:(0,T.jsx)(`button`,{type:`button`}),className:j,children:e.label},e.value))}):(0,T.jsx)(i,{"aria-label":`Calendar view`,value:[u],onValueChange:e=>{let t=e[0];t!==void 0&&f(t)},disallowEmptySelection:!0,disabled:s,className:A,children:k.map(e=>(0,T.jsx)(d,{value:e.value,disabled:e.disabled,className:j,children:e.label},e.value))})}var N=e({SegmentedControlComposeIssueFilter:()=>F}),P=[{id:41,title:`Calendar drops the time zone on save`,open:!0},{id:38,title:`Export skips hidden columns`,open:!1},{id:35,title:`Tooltip covers the last menu item`,open:!0},{id:29,title:`Dark mode badge contrast`,open:!1}];function F(){let[e,t]=(0,w.useState)(`all`),n=P.filter(t=>e===`all`||e===`open`===t.open);return(0,T.jsxs)(`div`,{className:`grid w-full max-w-md gap-3`,children:[(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,T.jsx)(`span`,{className:`text-sm font-medium`,children:`Issues`}),(0,T.jsx)(S,{"aria-label":`Show issues`,size:`sm`,value:e,onValueChange:t,indicator:!0,options:[{value:`all`,label:`All`},{value:`open`,label:`Open`},{value:`closed`,label:`Closed`}]})]}),(0,T.jsx)(`div`,{className:`grid gap-2`,children:n.map(e=>(0,T.jsx)(b,{children:(0,T.jsxs)(y,{className:`flex items-center justify-between gap-2 text-sm`,children:[(0,T.jsxs)(`span`,{className:`min-w-0 truncate`,children:[(0,T.jsxs)(`span`,{className:`text-muted-foreground`,children:[`#`,e.id]}),` `,e.title]}),(0,T.jsx)(v,{variant:e.open?`default`:`secondary`,children:e.open?`Open`:`Closed`})]})},e.id))})]})}var I=e({SegmentedControlRadio:()=>L});function L(){let[e,t]=(0,w.useState)(`month`);return(0,T.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,T.jsxs)(S,{semantics:`radio`,"aria-label":`Billing period`,value:e,onValueChange:t,indicator:!0,children:[(0,T.jsx)(x,{value:`month`,children:`Monthly`}),(0,T.jsxs)(x,{value:`year`,className:`gap-1.5`,children:[`Yearly`,(0,T.jsx)(`span`,{className:`rounded bg-emerald-500/12 px-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400`,children:`−20%`})]}),(0,T.jsx)(x,{value:`lifetime`,disabled:!0,children:`Lifetime`})]}),(0,T.jsxs)(`p`,{className:`text-[13px] text-muted-foreground`,children:[`Arrow keys move and select: `,e]})]})}var R=e({SegmentedControlSizesAndIcons:()=>V}),z=[{value:`light`,label:(0,T.jsx)(s,{}),title:`Light`},{value:`dark`,label:(0,T.jsx)(o,{}),title:`Dark`},{value:`system`,label:(0,T.jsx)(a,{}),title:`System`}],B=[{value:`start`,label:(0,T.jsx)(u,{}),title:`Align start`},{value:`center`,label:(0,T.jsx)(c,{}),title:`Align centre`},{value:`end`,label:(0,T.jsx)(l,{}),title:`Align end`}];function V(){return(0,T.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,T.jsx)(S,{"aria-label":`Density, extra small`,size:`xs`,options:[{value:`compact`,label:`Compact`},{value:`comfortable`,label:`Comfortable`}]}),(0,T.jsx)(S,{"aria-label":`Density, small`,size:`sm`,options:[{value:`compact`,label:`Compact`},{value:`comfortable`,label:`Comfortable`}]}),(0,T.jsx)(S,{"aria-label":`Density`,options:[{value:`compact`,label:`Compact`},{value:`comfortable`,label:`Comfortable`}]}),(0,T.jsx)(S,{"aria-label":`Colour mode`,size:`sm`,defaultValue:`system`,options:z,indicator:!0}),(0,T.jsx)(S,{"aria-label":`Colour mode, with tooltips`,size:`sm`,defaultValue:`system`,children:z.map(e=>(0,T.jsxs)(p,{children:[(0,T.jsx)(m,{render:(0,T.jsx)(x,{value:e.value,"aria-label":e.title,children:e.label})}),(0,T.jsx)(h,{children:e.title})]},e.value))}),(0,T.jsx)(S,{"aria-label":`Text alignment`,options:B,disabled:!0})]})}var H=`import { useState } from "react"
import { SegmentedControl } from "@kitora/ui/segmented-control"

const VIEWS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

export function SegmentedControlBasic() {
  const [view, setView] = useState("week")

  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl aria-label="Calendar view" value={view} onValueChange={setView} options={VIEWS} />
      <p className="text-[13px] text-muted-foreground">View: {view} (pressing it again keeps it)</p>
      <SegmentedControl aria-label="Calendar view, uncontrolled" options={VIEWS} indicator />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>_(()=>import(`./basic-Bf3Nsktq.js`),[]));var U=`import { useState } from "react"
import { Radio, RadioGroup, Toggle, ToggleGroup } from "@kitora/primitives/react"

/** One segment: the value it picks, its text and whether it can be picked. */
interface Option {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

const VIEWS: readonly Option[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year", disabled: true },
]

/** The muted track and its segments, the chosen one raised (\`data-pressed\` for a toggle, \`data-checked\` for a radio). */
const TRACK = "inline-flex w-fit items-center gap-0.5 rounded-[var(--dk-toggle-group-radius,calc(var(--radius)*0.75))] border bg-muted/60 p-0.5 data-disabled:opacity-50"
const SEGMENT = "h-7 rounded-[max(0px,calc(var(--dk-toggle-group-radius,calc(var(--radius)*0.75))-2px))] px-2 text-[13px] font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm data-checked:bg-background data-checked:text-foreground data-checked:shadow-sm data-disabled:pointer-events-none data-disabled:opacity-50"

/**
 * A segmented control built from the primitives' parts only: exactly one value of a few, never empty. \`semantics="toggle"\` is a
 * \`ToggleGroup\` of \`Toggle\`s with \`disallowEmptySelection\` (arrows move focus, Space or Enter picks); \`semantics="radio"\` is a
 * \`RadioGroup\` of \`Radio.Root\`s rendered as buttons (arrows, Home and End move and pick). Pass \`value\` / \`onValueChange\` to hold it.
 */
export function SegmentedControlBuildYourOwn({
  semantics = "toggle",
  value,
  defaultValue,
  onValueChange,
  disabled = false,
}: {
  semantics?: "toggle" | "radio"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
}) {
  const [own, setOwn] = useState(defaultValue)
  // Never empty: the caller's value, else the last pick, else the first segment.
  const current = value ?? own ?? VIEWS[0]?.value ?? ""
  const choose = (next: string) => {
    if (next === current) return
    setOwn(next)
    onValueChange?.(next)
  }

  if (semantics === "radio") {
    return (
      <RadioGroup<string> aria-label="Calendar view" value={current} onValueChange={choose} disabled={disabled} enableHomeAndEndKeys data-orientation="horizontal" className={TRACK}>
        {VIEWS.map((view) => (
          <Radio.Root key={view.value} value={view.value} disabled={view.disabled} nativeButton render={<button type="button" />} className={SEGMENT}>
            {view.label}
          </Radio.Root>
        ))}
      </RadioGroup>
    )
  }
  return (
    <ToggleGroup
      aria-label="Calendar view"
      value={[current]}
      onValueChange={(next) => {
        const picked = next[0]
        if (picked !== undefined) choose(picked)
      }}
      disallowEmptySelection
      disabled={disabled}
      className={TRACK}
    >
      {VIEWS.map((view) => (
        <Toggle key={view.value} value={view.value} disabled={view.disabled} className={SEGMENT}>
          {view.label}
        </Toggle>
      ))}
    </ToggleGroup>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(U,()=>_(()=>import(`./build-your-own-jUlKbXdN.js`),[]));var W=`import { useState } from "react"
import { Badge } from "@kitora/ui/badge"
import { Card, CardContent } from "@kitora/ui/card"
import { SegmentedControl } from "@kitora/ui/segmented-control"

type Filter = "all" | "open" | "closed"

const ISSUES = [
  { id: 41, title: "Calendar drops the time zone on save", open: true },
  { id: 38, title: "Export skips hidden columns", open: false },
  { id: 35, title: "Tooltip covers the last menu item", open: true },
  { id: 29, title: "Dark mode badge contrast", open: false },
]

export function SegmentedControlComposeIssueFilter() {
  const [filter, setFilter] = useState<Filter>("all")
  const shown = ISSUES.filter((i) => filter === "all" || (filter === "open") === i.open)
  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium">Issues</span>
        <SegmentedControl<Filter>
          aria-label="Show issues"
          size="sm"
          value={filter}
          onValueChange={setFilter}
          indicator
          options={[
            { value: "all", label: "All" },
            { value: "open", label: "Open" },
            { value: "closed", label: "Closed" },
          ]}
        />
      </div>
      <div className="grid gap-2">
        {shown.map((issue) => (
          <Card key={issue.id}>
            <CardContent className="flex items-center justify-between gap-2 text-sm">
              <span className="min-w-0 truncate">
                <span className="text-muted-foreground">#{issue.id}</span> {issue.title}
              </span>
              <Badge variant={issue.open ? "default" : "secondary"}>{issue.open ? "Open" : "Closed"}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>_(()=>import(`./compose-D6BrfMHb.js`),[]));var G=`import { useState } from "react"
import { SegmentedControl, SegmentedControlItem } from "@kitora/ui/segmented-control"

export function SegmentedControlRadio() {
  const [period, setPeriod] = useState("month")

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl semantics="radio" aria-label="Billing period" value={period} onValueChange={setPeriod} indicator>
        <SegmentedControlItem value="month">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="year" className="gap-1.5">
          Yearly
          <span className="rounded bg-emerald-500/12 px-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">−20%</span>
        </SegmentedControlItem>
        <SegmentedControlItem value="lifetime" disabled>
          Lifetime
        </SegmentedControlItem>
      </SegmentedControl>
      <p className="text-[13px] text-muted-foreground">Arrow keys move and select: {period}</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>_(()=>import(`./radio-DR1C0E36.js`),[]));var K=`import { AlignCenter, AlignLeft, AlignRight, Monitor, Moon, Sun } from "lucide-react"
import { SegmentedControl, SegmentedControlItem } from "@kitora/ui/segmented-control"
import { Tooltip, TooltipContent, TooltipTrigger } from "@kitora/ui/tooltip"

const MODES = [
  { value: "light", label: <Sun />, title: "Light" },
  { value: "dark", label: <Moon />, title: "Dark" },
  { value: "system", label: <Monitor />, title: "System" },
]

const ALIGN = [
  { value: "start", label: <AlignLeft />, title: "Align start" },
  { value: "center", label: <AlignCenter />, title: "Align centre" },
  { value: "end", label: <AlignRight />, title: "Align end" },
]

export function SegmentedControlSizesAndIcons() {
  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl aria-label="Density, extra small" size="xs" options={[{ value: "compact", label: "Compact" }, { value: "comfortable", label: "Comfortable" }]} />
      <SegmentedControl aria-label="Density, small" size="sm" options={[{ value: "compact", label: "Compact" }, { value: "comfortable", label: "Comfortable" }]} />
      <SegmentedControl aria-label="Density" options={[{ value: "compact", label: "Compact" }, { value: "comfortable", label: "Comfortable" }]} />
      <SegmentedControl aria-label="Colour mode" size="sm" defaultValue="system" options={MODES} indicator />
      {/* A tooltip of your own (room for a shortcut or a key cap): each segment is its trigger's render target, named by aria-label. */}
      <SegmentedControl aria-label="Colour mode, with tooltips" size="sm" defaultValue="system">
        {MODES.map((m) => (
          <Tooltip key={m.value}>
            <TooltipTrigger render={<SegmentedControlItem value={m.value} aria-label={m.title}>{m.label}</SegmentedControlItem>} />
            <TooltipContent>{m.title}</TooltipContent>
          </Tooltip>
        ))}
      </SegmentedControl>
      <SegmentedControl aria-label="Text alignment" options={ALIGN} disabled />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>_(()=>import(`./sizes-and-icons-IC7uG3Nd.js`),[]));var q={"./demos/segmented-control/basic.tsx":C,"./demos/segmented-control/build-your-own.tsx":O,"./demos/segmented-control/compose.tsx":N,"./demos/segmented-control/radio.tsx":I,"./demos/segmented-control/sizes-and-icons.tsx":R},J={"./demos/segmented-control/basic.tsx":H,"./demos/segmented-control/build-your-own.tsx":U,"./demos/segmented-control/compose.tsx":W,"./demos/segmented-control/radio.tsx":G,"./demos/segmented-control/sizes-and-icons.tsx":K};export{q as modules,J as sources};