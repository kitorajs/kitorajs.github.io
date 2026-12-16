import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-9lSF5cW1.js";import{t as n}from"./input-DMDy_SAK.js";import{Qc as r,nl as i,zc as a}from"./index-yhgc1Js5.js";import{c as o,r as s,t as c}from"./field-options-DQK3aLp5.js";import{U as l,n as u}from"./messages-DFaDPTlw.js";import{T as d,r as f,u as p,x as m}from"./components-DenRtMxx.js";import{r as h}from"./field-config-Dy69LPq7.js";import{a as g,i as _}from"./fields-CpXSepcy.js";import{i as v}from"./field-help-D-s-aeOo.js";import{t as y}from"./inline-edit-BRYBwPvz.js";import{t as b}from"./example-Bi8I4KFX.js";import"./demos-D6hBYER0.js";var x=e(i(),1),S=r();function C({name:e,...t}){let r=u(),i=m(e,c(t,`text`)),[a,l]=(0,x.useState)(!1),d=typeof i.value==`string`?i.value:``,f=o(i.id,i.error,t.description);return(0,S.jsx)(s,{hidden:!i.active,readOnly:i.readOnly,htmlFor:i.id,error:i.error,warning:i.warning,validating:i.validating,label:t.label,...v(t),description:t.description,required:i.required,span:t.span,readOnlyContent:(0,S.jsx)(h,{value:d||void 0}),submitAs:{name:i.name,value:i.value,native:a},children:(0,S.jsxs)(y.Root,{value:d,disabled:t.disabled||i.disabled,placeholder:t.placeholder??r.t(`field.empty`),onEditingChange:l,onSubmit:e=>{i.setValue(e),i.onBlur()},children:[(0,S.jsx)(y.Preview,{id:i.id,"aria-labelledby":i.labelledBy,"aria-describedby":f}),(0,S.jsx)(y.Input,{render:e=>(0,S.jsx)(n,{...e.inputProps,id:i.id,"aria-labelledby":i.labelledBy,"aria-describedby":f,"aria-invalid":i.error?!0:e.inputProps[`aria-invalid`],name:i.name,value:e.value,placeholder:t.placeholder,className:`h-7`,onChange:t=>e.setValue(t.target.value),onFocus:i.onFocus})})]})})}var w={displayName:`Ada`,handle:`ada`,digest:!0,project:`Analytical Engine`},T=500,E={async patchSettings(e){if(await new Promise(e=>setTimeout(e,T)),JSON.stringify(e).includes(`fail`))throw Error(`server rejected the value`)}};function D(){let e=d({defaultValues:w,autosave:{on:`blur`,save:E.patchSettings}});return(0,S.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,S.jsxs)(f,{form:e,layout:`none`,className:`flex flex-col gap-4`,children:[(0,S.jsx)(g,{name:`displayName`,label:`Display name`,description:`Saved when you leave the field. Type “fail” to see the retry.`}),` `,(0,S.jsx)(g,{name:`handle`,label:`Handle`,prefix:`@`}),(0,S.jsx)(_,{name:`digest`,label:`Weekly digest`}),(0,S.jsx)(C,{name:`project`,label:`Project name (inline edit)`,description:`Click or press Enter to edit; Enter saves, Escape restores the saved value.`}),` `]}),(0,S.jsx)(O,{form:e})]})}function O({form:e}){let{payload:t,dirty:n,status:r,issues:i}=p(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),l);return(0,S.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,children:[(0,S.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,S.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,S.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,S.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,S.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,S.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var k=`import { InlineEditField, SwitchField, TextField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"
import { deepEqual, type Issue, type SubmitStatus } from "@kitora/form/core"

type Settings = { displayName: string; handle: string; digest: boolean; project: string }

const defaultValues: Settings = { displayName: "Ada", handle: "ada", digest: true, project: "Analytical Engine" }

const LATENCY_MS = 500

// stub: replace with your API (PATCH /settings) — reject to show "Couldn't save · Retry"; the fake request takes 500 ms
const api = {
  async patchSettings(patch: Record<string, unknown>): Promise<void> {
    await new Promise((res) => setTimeout(res, LATENCY_MS))
    if (JSON.stringify(patch).includes("fail")) throw new Error("server rejected the value")
  },
}

export function SettingsForm() {
  const form = useForm<Settings>({
    defaultValues,
    autosave: { on: "blur", save: api.patchSettings }, // or on: "change", debounceMs: 600
  })
  // the saved field is committed (clean); a newer edit of the same field wins; fields save in parallel
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form} layout="none" className="flex flex-col gap-4">
        <TextField name="displayName" label="Display name" description="Saved when you leave the field. Type “fail” to see the retry." /> {/* Saving… / Saved / Couldn't save · Retry */}
        <TextField name="handle" label="Handle" prefix="@" />
        <SwitchField name="digest" label="Weekly digest" />
        <InlineEditField name="project" label="Project name (inline edit)" description="Click or press Enter to edit; Enter saves, Escape restores the saved value." /> {/* click to edit, Enter saves, Esc restores */}
      </Form>
      <Payload form={form} />
    </div>
  )
}

interface LiveSource extends SnapshotSource {
  serialize(): unknown
  isDirty(): boolean
  getStatus(): SubmitStatus
  getIssues(): Issue[]
}

/** What the form would submit, live, with its state and issues: a readout beside the form, not part of it. */
function Payload({ form }: { form: LiveSource }) {
  const { payload, dirty, status, issues } = useFormSnapshot(
    form,
    (s: LiveSource) => ({ payload: s.serialize(), dirty: s.isDirty(), status: s.getStatus(), issues: s.getIssues() }),
    deepEqual,
  )
  return (
    <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card">
      <div className="flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]">
        <span className="font-medium">Live payload</span>
        <span className="tabular-nums text-muted-foreground">{dirty ? "● dirty" : "clean"} · {status}</span>
      </div>
      <pre dir="ltr" tabIndex={0} className="max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed">
        {JSON.stringify(payload, null, 2)}
      </pre>
      {issues.length > 0 ? (
        <ul className="space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive">
          {issues.map((i) => (
            <li key={i.path}>{i.path || "(form)"}: {i.message}</li>
          ))}
        </ul>
      ) : null}
    </aside>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>a(()=>import(`./autosave-CnFhpRMs.js`),[]));function A(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(t,{title:`Per-field autosave`,children:`No submit button: each field saves as you leave it, shows its own status, and becomes clean once saved. Failures keep the edit with a retry.`}),(0,S.jsx)(b,{n:1,title:`Settings page`,blurb:`Autosave on blur with a 500 ms fake PATCH, plus an inline-edit field.`,code:k,children:(0,S.jsx)(D,{})})]})}export{A as component};