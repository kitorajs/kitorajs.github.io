import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-B12PPB-C.js";import{t as n}from"./input-DrtfU4TP.js";import{Gc as r,Oc as i,Vc as a}from"./index-C7oV_IYY.js";import{t as o}from"./inline-edit-BbFiKQSr.js";import{K as s,n as c}from"./messages-BkR4y1uT.js";import{M as l,O as u,c as d,h as f,r as p}from"./field-config-DHwx-EcW.js";import{a as m,i as h}from"./fields-DqXHn67-.js";import{c as g,m as _,r as v,t as y}from"./field-options-D9mKIgpU.js";import{t as b}from"./example-Dj5i6R25.js";import"./demos-C15oYGJ9.js";var x=e(r(),1),S=a();function C({name:e,...t}){let r=c(),i=u(e,y(t,`text`)),[a,s]=(0,x.useState)(!1),l=typeof i.value==`string`?i.value:``,d=g(i.id,i.error,t.description);return(0,S.jsx)(v,{hidden:!i.active,readOnly:i.readOnly,htmlFor:i.id,error:i.error,warning:i.warning,validating:i.validating,label:t.label,..._(t),description:t.description,required:i.required,span:t.span,readOnlyContent:(0,S.jsx)(p,{value:l||void 0}),submitAs:{name:i.name,value:i.value,native:a},children:(0,S.jsxs)(o.Root,{value:l,disabled:t.disabled||i.disabled,placeholder:t.placeholder??r.t(`field.empty`),onEditingChange:s,onSubmit:e=>{i.setValue(e),i.onBlur()},children:[(0,S.jsx)(o.Preview,{id:i.id,"aria-labelledby":i.labelledBy,"aria-describedby":d}),(0,S.jsx)(o.Input,{render:e=>(0,S.jsx)(n,{...e.inputProps,id:i.id,"aria-labelledby":i.labelledBy,"aria-describedby":d,"aria-invalid":i.error?!0:e.inputProps[`aria-invalid`],name:i.name,value:e.value,placeholder:t.placeholder,className:`h-7`,onChange:t=>e.setValue(t.target.value),onFocus:i.onFocus})})]})})}var w={displayName:`Ada`,handle:`ada`,digest:!0,project:`Analytical Engine`},T=500,E={async patchSettings(e){if(await new Promise(e=>setTimeout(e,T)),JSON.stringify(e).includes(`fail`))throw Error(`server rejected the value`)}};function D(){let e=l({defaultValues:w,autosave:{on:`blur`,save:E.patchSettings}});return(0,S.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,S.jsxs)(d,{form:e,layout:`none`,className:`flex flex-col gap-4`,children:[(0,S.jsx)(m,{name:`displayName`,label:`Display name`,description:`Saved when you leave the field. Type “fail” to see the retry.`}),` `,(0,S.jsx)(m,{name:`handle`,label:`Handle`,prefix:`@`}),(0,S.jsx)(h,{name:`digest`,label:`Weekly digest`}),(0,S.jsx)(C,{name:`project`,label:`Project name (inline edit)`,description:`Click or press Enter to edit; Enter saves, Escape restores the saved value.`}),` `]}),(0,S.jsx)(O,{form:e})]})}function O({form:e}){let{payload:t,dirty:n,status:r,issues:i}=f(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),s);return(0,S.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,children:[(0,S.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,S.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,S.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,S.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,S.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,S.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var k=`import { InlineEditField, SwitchField, TextField } from "@kitora/form/fields"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>i(()=>import(`./autosave-BwessBCa.js`),[]));function A(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(t,{title:`Per-field autosave`,children:`No submit button: each field saves as you leave it, shows its own status, and becomes clean once saved. Failures keep the edit with a retry.`}),(0,S.jsx)(b,{n:1,title:`Settings page`,blurb:`Autosave on blur with a 500 ms fake PATCH, plus an inline-edit field.`,code:k,children:(0,S.jsx)(D,{})})]})}export{A as component};