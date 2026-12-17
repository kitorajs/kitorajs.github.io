import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./slider-YODtQOHU.js";import{s as n}from"./kit-docs-DLDtsxw6.js";import{c as r,d as i,l as a,r as o,s,t as c,u as l}from"./progress-RyRjcwsu.js";import{i as u,n as d,r as f}from"./stepper-BHu8-LEy.js";import{i as p,n as m,o as h,r as g}from"./check-list-BjuTbSnd.js";import{t as ee}from"./stepper-CLxmHK54.js";import{Qc as _,mi as v,nl as y,zc as b}from"./index-5_MGVkUx.js";import{r as x,t as S}from"./alerts-BSEgIgxC.js";import{n as C}from"./meter-pvxqD9Jz.js";import{t as w}from"./loading-overlay-CvzKwPfe.js";import"./kit-gallery-ZaD_2SPh.js";import{t as T}from"./example-KPV710Y1.js";import{t as E}from"./-kits.feedback.shared-Rl3RZ_3q.js";var D=e(y(),1),O=_();function k(){let[e,t]=(0,D.useState)(!0);return(0,O.jsxs)(`div`,{className:`flex h-full flex-col`,children:[e?(0,O.jsxs)(S,{tone:`warning`,onDismiss:()=>t(!1),actions:(0,O.jsx)(v,{size:`xs`,variant:`outline`,children:`Upgrade`}),children:[`Your trial ends in `,(0,O.jsx)(`b`,{children:`3 days`}),`. Upgrade to keep your projects.`]}):(0,O.jsxs)(`div`,{className:`flex h-9 items-center border-b px-3 text-[12px] text-muted-foreground`,children:[`Banner dismissed. `,(0,O.jsx)(v,{size:`xs`,variant:`link`,className:`ml-1 h-auto px-0`,onClick:()=>t(!0),children:`Show again`})]}),(0,O.jsxs)(`div`,{className:`grid items-start gap-2 p-4 sm:grid-cols-2`,children:[(0,O.jsx)(x,{tone:`info`,title:`Scheduled maintenance`,children:`The API is read-only on Sunday from 02:00 to 03:00 UTC.`}),(0,O.jsx)(x,{tone:`success`,title:`Domain verified`,children:`acme.dev is ready to send email.`}),(0,O.jsx)(x,{tone:`error`,title:`2 fields need attention`,actions:(0,O.jsx)(v,{size:`xs`,variant:`outline`,children:`Review`}),children:`Fix the highlighted fields before you publish.`}),(0,O.jsx)(x,{tone:`warning`,compact:!0,children:`This API key expires in 7 days.`})]})]})}var A=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Banner, InlineAlert } from "@kitora/feedback"

/** A dismissible banner above the page, and inline alerts inside it. */
export function BasicBanners() {
  const [banner, setBanner] = useState(true)
  return (
    <div className="flex h-full flex-col">
      {banner ? (
        <Banner tone="warning" onDismiss={() => setBanner(false)} actions={<Button size="xs" variant="outline">Upgrade</Button>}>
          Your trial ends in <b>3 days</b>. Upgrade to keep your projects.
        </Banner>
      ) : (
        <div className="flex h-9 items-center border-b px-3 text-[12px] text-muted-foreground">
          Banner dismissed. <Button size="xs" variant="link" className="ml-1 h-auto px-0" onClick={() => setBanner(true)}>Show again</Button>
        </div>
      )}
      <div className="grid items-start gap-2 p-4 sm:grid-cols-2">
        <InlineAlert tone="info" title="Scheduled maintenance">The API is read-only on Sunday from 02:00 to 03:00 UTC.</InlineAlert>
        <InlineAlert tone="success" title="Domain verified">acme.dev is ready to send email.</InlineAlert>
        <InlineAlert tone="error" title="2 fields need attention" actions={<Button size="xs" variant="outline">Review</Button>}>Fix the highlighted fields before you publish.</InlineAlert>
        <InlineAlert tone="warning" compact>This API key expires in 7 days.</InlineAlert>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(A,()=>b(()=>import(`./banners-DYWOuAWW.js`),[]));function j(){return(0,O.jsxs)(`div`,{className:`grid gap-5 p-4 sm:grid-cols-2`,children:[(0,O.jsxs)(`div`,{className:`flex items-center gap-4 text-muted-foreground`,children:[(0,O.jsx)(i,{size:`xs`}),(0,O.jsx)(i,{size:`sm`}),(0,O.jsx)(i,{size:`md`}),(0,O.jsx)(i,{size:`lg`,className:`text-primary`}),(0,O.jsx)(i,{variant:`dots`,label:`Typing`}),(0,O.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 text-[13px]`,children:[(0,O.jsx)(i,{size:`xs`}),` Saving…`]})]}),(0,O.jsxs)(a,{label:`Loading members`,className:`space-y-3`,children:[[0,1].map(e=>(0,O.jsxs)(`div`,{className:`flex items-center gap-2.5`,children:[(0,O.jsx)(r,{rounded:`full`,className:`size-8`}),(0,O.jsxs)(`div`,{className:`flex-1 space-y-1.5`,children:[(0,O.jsx)(r,{className:`h-3 w-1/3`,rounded:`sm`}),(0,O.jsx)(r,{className:`h-2.5 w-2/3`,rounded:`sm`})]})]},e)),(0,O.jsx)(l,{lines:3})]})]})}var M=`import { Skeleton, SkeletonGroup, SkeletonText, Spinner } from "@kitora/feedback"

/** Spinners in four sizes and the dots variant, and a skeleton for a list row and a card. */
export function BasicLoading() {
  return (
    <div className="grid gap-5 p-4 sm:grid-cols-2">
      <div className="flex items-center gap-4 text-muted-foreground">
        <Spinner size="xs" />
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" className="text-primary" />
        <Spinner variant="dots" label="Typing" />
        <span className="inline-flex items-center gap-1.5 text-[13px]"><Spinner size="xs" /> Saving…</span>
      </div>
      <SkeletonGroup label="Loading members" className="space-y-3">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <Skeleton rounded="full" className="size-8" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-1/3" rounded="sm" />
              <Skeleton className="h-2.5 w-2/3" rounded="sm" />
            </div>
          </div>
        ))}
        <SkeletonText lines={3} />
      </SkeletonGroup>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>b(()=>import(`./loading-CZOMOz-Y.js`),[]));var N=e=>`${e.value.toFixed(1)} GB of ${e.max} GB`;function P(){let[e,n]=(0,D.useState)(42);return(0,O.jsxs)(`div`,{className:`grid gap-4 p-4`,children:[(0,O.jsx)(t,{value:[e],onValueChange:e=>n(typeof e==`number`?e:e[0]??0),"aria-label":`Reading`,className:`max-w-xs`}),(0,O.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-3`,children:[(0,O.jsx)(C,{label:`Disk used`,value:e/10,max:10,low:6,high:8.5,optimum:0,format:N}),(0,O.jsx)(C,{label:`Battery`,value:e,low:20,high:60,optimum:100}),(0,O.jsx)(C,{label:`Focus`,value:e,low:30,high:70})]})]})}var F=`import { useState } from "react"
import { Slider } from "@kitora/ui/slider"
import { Meter, type MeterFormatter } from "@kitora/feedback"

/** "7.2 GB of 10 GB": the formatter is both the visible value and the aria-valuetext. */
const gigabytes: MeterFormatter = (s) => \`\${s.value.toFixed(1)} GB of \${s.max} GB\`

/**
 * Three meters, three optimum placements. Disk: less is better (optimum 0), so
 * past \`high\` it turns critical. Battery: more is better (optimum at max), so
 * below \`low\` it turns critical. Focus: the middle band is best, either side
 * is only suboptimal. Drag the slider (or focus it and press End / Home).
 */
export function BasicMeter() {
  const [value, setValue] = useState(42)
  return (
    <div className="grid gap-4 p-4">
      <Slider value={[value]} onValueChange={(v) => setValue(typeof v === "number" ? v : (v[0] ?? 0))} aria-label="Reading" className="max-w-xs" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Meter label="Disk used" value={value / 10} max={10} low={6} high={8.5} optimum={0} format={gigabytes} />
        <Meter label="Battery" value={value} low={20} high={60} optimum={100} />
        <Meter label="Focus" value={value} low={30} high={70} />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>b(()=>import(`./meter-C39U-iDk.js`),[]));var I=e=>`${e.value} of ${e.max} seats`,L=50,R=80;function z(){let[e,t]=(0,D.useState)(4);return(0,O.jsxs)(`div`,{className:`grid gap-3 p-4`,children:[(0,O.jsxs)(C.Root,{value:e,max:10,low:L/10,high:R/10,optimum:0,format:I,tones:{critical:`default`},size:`lg`,className:`max-w-sm grid-cols-1`,children:[(0,O.jsx)(C.Label,{className:`font-medium`,children:`Team seats`}),(0,O.jsxs)(C.Track,{className:`rounded-sm`,children:[(0,O.jsx)(C.Indicator,{className:`rounded-sm`}),[L,R].map(e=>(0,O.jsx)(`span`,{"aria-hidden":!0,className:`absolute inset-y-0 w-px bg-background`,style:{left:`${e}%`}},e))]}),(0,O.jsx)(C.Value,{className:`justify-self-start`,children:(e,t)=>e.zone===`optimum`?t:`${t} · ${e.zone===`critical`?`upgrade to add more`:`getting full`}`})]}),(0,O.jsxs)(`div`,{className:`flex gap-2`,children:[(0,O.jsx)(v,{size:`sm`,variant:`outline`,onClick:()=>t(e=>Math.max(0,e-1)),children:`Remove seat`}),(0,O.jsx)(v,{size:`sm`,variant:`outline`,onClick:()=>t(e=>Math.min(10,e+1)),children:`Add seat`})]})]})}var B=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Meter, type MeterFormatter } from "@kitora/feedback"

/** Seats in use on a plan: "8 of 10 seats". */
const seats: MeterFormatter = (s) => \`\${s.value} of \${s.max} seats\`

/** Where the thresholds sit on the track, as percents. */
const LOW = 50
const HIGH = 80

/**
 * \`<Meter>\` rebuilt from its parts: the value moves under the label, the track
 * gets tick marks at \`low\` and \`high\`, the critical zone uses the brand tone
 * instead of red, and the Value part takes a render function to add a hint.
 */
export function BasicMeterCompose() {
  const [used, setUsed] = useState(4)
  return (
    <div className="grid gap-3 p-4">
      <Meter.Root value={used} max={10} low={LOW / 10} high={HIGH / 10} optimum={0} format={seats} tones={{ critical: "default" }} size="lg" className="max-w-sm grid-cols-1">
        <Meter.Label className="font-medium">Team seats</Meter.Label>
        <Meter.Track className="rounded-sm">
          <Meter.Indicator className="rounded-sm" />
          {[LOW, HIGH].map((at) => (
            <span key={at} aria-hidden className="absolute inset-y-0 w-px bg-background" style={{ left: \`\${at}%\` }} />
          ))}
        </Meter.Track>
        <Meter.Value className="justify-self-start">{(state, text) => (state.zone === "optimum" ? text : \`\${text} · \${state.zone === "critical" ? "upgrade to add more" : "getting full"}\`)}</Meter.Value>
      </Meter.Root>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setUsed((n) => Math.max(0, n - 1))}>
          Remove seat
        </Button>
        <Button size="sm" variant="outline" onClick={() => setUsed((n) => Math.min(10, n + 1))}>
          Add seat
        </Button>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(B,()=>b(()=>import(`./meter-compose-CNXb5-RV.js`),[]));var V=[{label:`Account`},{label:`Workspace`},{label:`Invite`},{label:`Done`}];function H(){let[e,t]=(0,D.useState)(20);return(0,D.useEffect)(()=>{let e=setInterval(()=>t(e=>e>=100?0:e+5),400);return()=>clearInterval(e)},[]),(0,O.jsxs)(`div`,{className:`grid gap-5 p-4`,children:[(0,O.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-3`,children:[(0,O.jsx)(o,{value:e,label:`Uploading`,showValue:!0}),(0,O.jsx)(o,{value:e,buffer:Math.min(100,e+25),label:`Streaming`,showValue:!0,tone:`info`}),(0,O.jsx)(o,{label:`Indexing`,showValue:!0})]}),(0,O.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,O.jsx)(c,{value:e,showValue:!0,label:`Uploading`}),(0,O.jsx)(c,{value:e,size:28,thickness:3,tone:`success`,label:`Sync`}),(0,O.jsx)(c,{size:28,thickness:3,label:`Working`})]}),(0,O.jsx)(d,{steps:V,current:Math.floor(e/34)})]})}var U=`import { useEffect, useState } from "react"
import { CircularProgress, LinearProgress, StepProgress } from "@kitora/feedback"

const STEPS = [{ label: "Account" }, { label: "Workspace" }, { label: "Invite" }, { label: "Done" }]

/** Linear (determinate, buffered, indeterminate), circular, and steps. */
export function BasicProgress() {
  const [value, setValue] = useState(20)
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 5)), 400)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="grid gap-5 p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <LinearProgress value={value} label="Uploading" showValue />
        <LinearProgress value={value} buffer={Math.min(100, value + 25)} label="Streaming" showValue tone="info" />
        <LinearProgress label="Indexing" showValue />
      </div>
      <div className="flex items-center gap-4">
        <CircularProgress value={value} showValue label="Uploading" />
        <CircularProgress value={value} size={28} thickness={3} tone="success" label="Sync" />
        <CircularProgress size={28} thickness={3} label="Working" />
      </div>
      <StepProgress steps={STEPS} current={Math.floor(value / 34)} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(U,()=>b(()=>import(`./progress-DWBFncWS.js`),[]));var W=[{title:`Account`,description:`Email and password`},{title:`Workspace`,description:`Name and URL`},{title:`Invite`},{title:`Done`}];function G(){let e=ee({count:W.length});return(0,O.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,O.jsx)(u,{stepper:e,steps:W}),(0,O.jsx)(f.Root,{stepper:e,"aria-label":`Setup, compact`,className:`w-auto gap-1.5`,children:W.map((e,t)=>(0,O.jsx)(f.Item,{index:t,className:`flex-none`,children:(0,O.jsx)(f.Trigger,{"aria-label":e.title,children:(0,O.jsx)(f.Indicator,{className:`size-5 text-[11px]`})})},e.title))}),(0,O.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,O.jsx)(v,{size:`sm`,variant:`outline`,disabled:e.active===0,onClick:e.back,children:`Back`}),(0,O.jsx)(v,{size:`sm`,disabled:e.active===W.length-1,onClick:e.next,children:`Next`})]})]})}var K=`import { Button } from "@kitora/ui/button"
import { Stepper, Steps, useStepper } from "@kitora/feedback"

const STEPS = [{ title: "Account", description: "Email and password" }, { title: "Workspace", description: "Name and URL" }, { title: "Invite" }, { title: "Done" }]

/** The clickable stepper for a wizard: \`Steps\` with linear navigation, then the same state drawn from \`Stepper.*\` parts as a compact dot row. */
export function BasicStepper() {
  const stepper = useStepper({ count: STEPS.length })
  return (
    <div className="flex flex-col gap-4">
      <Steps stepper={stepper} steps={STEPS} />
      <Stepper.Root stepper={stepper} aria-label="Setup, compact" className="w-auto gap-1.5">
        {STEPS.map((step, i) => (
          <Stepper.Item key={step.title} index={i} className="flex-none">
            <Stepper.Trigger aria-label={step.title}>
              <Stepper.Indicator className="size-5 text-[11px]" />
            </Stepper.Trigger>
          </Stepper.Item>
        ))}
      </Stepper.Root>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" disabled={stepper.active === 0} onClick={stepper.back}>
          Back
        </Button>
        <Button size="sm" disabled={stepper.active === STEPS.length - 1} onClick={stepper.next}>
          Next
        </Button>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>b(()=>import(`./stepper-D4CSW8sg.js`),[]));function q(){let[e,t]=(0,D.useState)(!0);return(0,O.jsxs)(`div`,{className:`grid gap-4 p-4 sm:grid-cols-2`,children:[(0,O.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,O.jsx)(v,{size:`sm`,variant:`outline`,className:`self-start`,onClick:()=>t(e=>!e),children:e?`Finish loading`:`Reload`}),(0,O.jsx)(w,{visible:e,label:`Loading activity`,className:`rounded-lg`,children:(0,O.jsxs)(`ul`,{className:`divide-y rounded-lg border text-[13px]`,"aria-label":`Activity`,children:[(0,O.jsx)(`li`,{className:`px-3 py-2`,children:`Ada merged #1042`}),(0,O.jsx)(`li`,{className:`px-3 py-2`,children:`Alan opened #1043`}),(0,O.jsx)(`li`,{className:`px-3 py-2`,children:`Grace closed #1039`})]})})]}),(0,O.jsx)(w,{backdrop:`blur`,label:`Saving`,showLabel:!0,className:`rounded-lg`,children:(0,O.jsx)(`div`,{className:`grid h-full min-h-28 place-items-center rounded-lg border p-4 text-[13px]`,children:`Profile form`})})]})}var J=`import { useState } from "react"
import { LoadingOverlay } from "@kitora/feedback"
import { Button } from "@kitora/ui/button"

/** A region that reloads in place: dimmed, inert and aria-busy under a named spinner, its content kept mounted; a blurred variant with a printed label beside it. */
export function BasicLoadingOverlay() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Button size="sm" variant="outline" className="self-start" onClick={() => setLoading((v) => !v)}>
          {loading ? "Finish loading" : "Reload"}
        </Button>
        <LoadingOverlay visible={loading} label="Loading activity" className="rounded-lg">
          <ul className="divide-y rounded-lg border text-[13px]" aria-label="Activity">
            <li className="px-3 py-2">Ada merged #1042</li>
            <li className="px-3 py-2">Alan opened #1043</li>
            <li className="px-3 py-2">Grace closed #1039</li>
          </ul>
        </LoadingOverlay>
      </div>
      <LoadingOverlay backdrop="blur" label="Saving" showLabel className="rounded-lg">
        <div className="grid h-full min-h-28 place-items-center rounded-lg border p-4 text-[13px]">Profile form</div>
      </LoadingOverlay>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>b(()=>import(`./loading-overlay-Dpdin6B52.js`),[]));var Y=[{id:`list`,group:`Storage`,title:`May list the project's buckets`,done:`passed`,description:`Granted.`},{id:`create`,group:`Storage`,title:`May create buckets in the project`,done:`passed`,description:`Granted.`},{id:`jobs`,group:`Warehouse`,title:`May run load jobs in the project`,done:`failed`,description:(0,O.jsxs)(O.Fragment,{children:[`Missing: ask your administrator for the role `,(0,O.jsx)(`code`,{children:`Job User`}),` on the project, then check again. `,(0,O.jsx)(`a`,{href:`https://example.com/docs/roles`,children:`Which roles?`})]})},{id:`region`,group:`Warehouse`,title:`The dataset's region`,done:`skipped`,description:`Not checked yet: choose a dataset first.`},{id:`tokens`,group:`Warehouse`,title:`Each consumer gets a working token`,done:`elsewhere`,description:`Not checked here: each consumer's own test asks for its token.`}],X={run(e){let t=Y.map((t,n)=>setTimeout(()=>e(t.id),500+n*450));return()=>t.forEach(clearTimeout)}};function Z(){let[e,t]=(0,D.useState)(()=>new Set(Y.map(e=>e.id))),[n,r]=(0,D.useState)(0);(0,D.useEffect)(()=>{if(n!==0)return t(new Set),X.run(e=>t(t=>new Set(t).add(e)))},[n]);let i=t=>e.has(t.id)?t.done:`running`,a=h(Y.map(i));return(0,O.jsxs)(`div`,{className:`flex max-w-xl flex-col gap-4 p-5`,children:[(0,O.jsx)(m,{"aria-label":`Access checks`,children:[`Storage`,`Warehouse`].map(t=>(0,O.jsx)(g,{heading:t,children:Y.filter(e=>e.group===t).map(t=>(0,O.jsx)(p,{status:i(t),title:t.title,description:e.has(t.id)?t.description:`Checking…`,action:t.done===`failed`&&e.has(t.id)?(0,O.jsx)(v,{size:`sm`,variant:`outline`,onClick:()=>r(e=>e+1),children:`Check again`}):void 0},t.id))},t))}),(0,O.jsxs)(`p`,{className:`text-[12px] text-muted-foreground`,"data-testid":`check-summary`,children:[a.passed,` passed, `,a.failed,` failed, `,a.neutral,` not counted`,a.pending>0?`, ${a.pending} running`:``]})]})}var Q=`import { useEffect, useState, type ReactNode } from "react"
import { Button } from "@kitora/ui/button"
import { CheckList, CheckListGroup, CheckListItem, summarizeChecks, type CheckStatus } from "@kitora/feedback"

type Check = { id: string; group: "Storage" | "Warehouse"; title: string; done: CheckStatus; description: ReactNode }

const CHECKS: Check[] = [
  { id: "list", group: "Storage", title: "May list the project's buckets", done: "passed", description: "Granted." },
  { id: "create", group: "Storage", title: "May create buckets in the project", done: "passed", description: "Granted." },
  {
    id: "jobs",
    group: "Warehouse",
    title: "May run load jobs in the project",
    done: "failed",
    description: (
      <>
        Missing: ask your administrator for the role <code>Job User</code> on the project, then check again. <a href="https://example.com/docs/roles">Which roles?</a>
      </>
    ),
  },
  { id: "region", group: "Warehouse", title: "The dataset's region", done: "skipped", description: "Not checked yet: choose a dataset first." },
  { id: "tokens", group: "Warehouse", title: "Each consumer gets a working token", done: "elsewhere", description: "Not checked here: each consumer's own test asks for its token." },
]

// stub: replace with your API (each check resolves on its own)
const api = {
  run(onResult: (id: string) => void): () => void {
    const timers = CHECKS.map((c, i) => setTimeout(() => onResult(c.id), 500 + i * 450))
    return () => timers.forEach(clearTimeout)
  },
}

/** Access checks in two sections; "Check again" runs them, and the lines fill in as each one resolves. */
export function BasicCheckList() {
  const [done, setDone] = useState<ReadonlySet<string>>(() => new Set(CHECKS.map((c) => c.id)))
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (run === 0) return
    setDone(new Set())
    return api.run((id) => setDone((prev) => new Set(prev).add(id)))
  }, [run])
  const status = (c: Check): CheckStatus => (done.has(c.id) ? c.done : "running")
  // skipped and elsewhere lines count as neither passed nor failed
  const summary = summarizeChecks(CHECKS.map(status))
  return (
    <div className="flex max-w-xl flex-col gap-4 p-5">
      <CheckList aria-label="Access checks">
        {(["Storage", "Warehouse"] as const).map((group) => (
          <CheckListGroup key={group} heading={group}>
            {CHECKS.filter((c) => c.group === group).map((c) => (
              <CheckListItem
                key={c.id}
                status={status(c)}
                title={c.title}
                description={done.has(c.id) ? c.description : "Checking…"}
                action={
                  c.done === "failed" && done.has(c.id) ? (
                    <Button size="sm" variant="outline" onClick={() => setRun((n) => n + 1)}>
                      Check again
                    </Button>
                  ) : undefined
                }
              />
            ))}
          </CheckListGroup>
        ))}
      </CheckList>
      <p className="text-[12px] text-muted-foreground" data-testid="check-summary">
        {summary.passed} passed, {summary.failed} failed, {summary.neutral} not counted{summary.pending > 0 ? \`, \${summary.pending} running\` : ""}
      </p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>b(()=>import(`./check-list-Cqd6EdeV.js`),[]));function te(){return(0,O.jsxs)(`div`,{className:`grid w-full max-w-sm gap-6`,children:[(0,O.jsxs)(s.Root,{label:`Sprint`,max:40,showValue:!0,showLegend:!0,children:[(0,O.jsx)(s.Section,{value:18,tone:`success`,label:`Done`}),(0,O.jsx)(s.Section,{value:6,tone:`warning`,label:`In review`}),(0,O.jsx)(s.Section,{value:3,tone:`error`,label:`Blocked`})]}),(0,O.jsxs)(s.Root,{label:`Storage`,size:`lg`,valueText:`61 of 100 GB`,showValue:!0,showLegend:!0,children:[(0,O.jsx)(s.Section,{value:34,tone:`info`,label:`Photos`}),(0,O.jsx)(s.Section,{value:19,tone:`default`,label:`Documents`}),(0,O.jsx)(s.Section,{value:8,tone:`success`,label:`Other`})]})]})}var $=`import { SectionedProgress } from "@kitora/feedback"

export function BasicSectionedProgress() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <SectionedProgress.Root label="Sprint" max={40} showValue showLegend>
        <SectionedProgress.Section value={18} tone="success" label="Done" />
        <SectionedProgress.Section value={6} tone="warning" label="In review" />
        <SectionedProgress.Section value={3} tone="error" label="Blocked" />
      </SectionedProgress.Root>
      <SectionedProgress.Root label="Storage" size="lg" valueText="61 of 100 GB" showValue showLegend>
        <SectionedProgress.Section value={34} tone="info" label="Photos" />
        <SectionedProgress.Section value={19} tone="default" label="Documents" />
        <SectionedProgress.Section value={8} tone="success" label="Other" />
      </SectionedProgress.Root>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>b(()=>import(`./sectioned-progress-DMH-eGVm.js`),[]));function ne(){return(0,O.jsxs)(`div`,{children:[(0,O.jsx)(n,{title:`Basics: inline status`,children:`Messages that live in the page rather than float over it: banners, inline alerts, progress, meters and loading placeholders.`}),(0,O.jsx)(T,{n:1,title:`Banners and inline alerts`,blurb:"Four tones. Warnings and errors are `role=alert`, the rest `role=status`.",code:A,children:(0,O.jsx)(E,{testId:`basic-banners`,children:(0,O.jsx)(k,{})})}),(0,O.jsx)(T,{n:2,title:`Progress`,blurb:`Linear with a value, a buffer or none (indeterminate), a circular ring, and numbered steps.`,code:U,children:(0,O.jsx)(E,{testId:`basic-progress`,children:(0,O.jsx)(H,{})})}),(0,O.jsx)(T,{n:3,title:`Meter`,blurb:"A value inside a known range, `role=meter`. `low`, `high` and `optimum` split the range into zones by the HTML `<meter>` rules; the zone sets `data-zone` and the tone, and `format` writes the value text and aria-valuetext.",code:F,children:(0,O.jsx)(E,{testId:`basic-meter`,children:(0,O.jsx)(P,{})})}),(0,O.jsx)(T,{n:4,title:`Meter: compose your own`,blurb:`The preset rebuilt from Meter.Root, Label, Track, Indicator and Value, with threshold ticks, a tone override and a render function for the value.`,code:B,children:(0,O.jsx)(E,{testId:`basic-meter-compose`,children:(0,O.jsx)(z,{})})}),(0,O.jsx)(T,{n:5,title:`Spinners and skeletons`,blurb:`A spinner for a short wait in place; skeletons in the shape of the content that is coming.`,code:M,children:(0,O.jsx)(E,{testId:`basic-loading`,children:(0,O.jsx)(j,{})})}),(0,O.jsx)(T,{n:6,title:`A stepper`,blurb:"`Steps` over `useStepper`: linear navigation lets you click back to a done step, never ahead. Below it the same state drawn from `Stepper.Root`, `Item`, `Trigger` and `Indicator`. `StepProgress` (example 2) is the read-only preset on the same parts.",code:K,children:(0,O.jsx)(E,{testId:`basic-stepper`,children:(0,O.jsx)(G,{})})}),(0,O.jsx)(T,{n:7,title:`Loading overlay`,blurb:"`LoadingOverlay` covers a region while it reloads: the content stays mounted but inert and `aria-busy`, under a dim or blurred cover with a named spinner that fades in and out (no fade under reduced motion).",code:J,children:(0,O.jsx)(E,{testId:`basic-loading-overlay`,children:(0,O.jsx)(q,{})})}),(0,O.jsx)(T,{n:8,title:`Sectioned progress`,blurb:"`SectionedProgress.Root` with `SectionedProgress.Section` parts: one progressbar whose value is the sum of its toned, labelled sections, each listed in the `aria-valuetext`.",code:$,children:(0,O.jsx)(E,{testId:`basic-sectioned-progress`,children:(0,O.jsx)(te,{})})}),(0,O.jsx)(T,{n:9,title:`A check list`,blurb:"`CheckList` with `CheckListGroup` and `CheckListItem`: one line per check result (passed, failed, not checked, running with the spinner, checked elsewhere), a sentence under the title that may hold a link or code, an optional action, and each status spoken, never only a colour or an icon; `summarizeChecks` counts the lines, a line checked elsewhere as neither passed nor failed.",code:Q,children:(0,O.jsx)(E,{testId:`basic-check-list`,children:(0,O.jsx)(Z,{})})})]})}export{ne as component};