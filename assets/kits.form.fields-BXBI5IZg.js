import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{g as t,s as n}from"./kit-docs-DmW6vOgb.js";import{Gc as r,Oc as i,Vc as a}from"./index-CMNIWte0.js";import{G as o,n as s}from"./messages-B0CNbOTs.js";import{A as c,E as l,c as u,h as d,r as f}from"./field-config-BR3PhX-T.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./fields-CR3IdAWn.js";import{a as y,c as b,d as x,r as S,s as C,t as w}from"./field-options-CAlHnpWw.js";import{t as T}from"./option-select-CndWvi_Q.js";import{i as E}from"./overlay-yMB1nydA.js";import{a as D,i as O,n as k,o as A,r as j,t as M}from"./fields-extra-BhXvOKWh.js";import{t as N}from"./tags-Bpb8fE18.js";import"./demos-BlAT6xjl.js";var P=a(),F={text:``,num:0,password:``,token:``,textarea:``,select:``,radio:`free`,checkbox:!1,toggle:!0,slider:40,otp:``,combobox:``,tags:[]},I=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`team`,label:`Team`}];function L(){let e=c({defaultValues:F});return(0,P.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,P.jsx)(u,{form:e,children:(0,P.jsxs)(x,{cols:{base:1,md:2},children:[(0,P.jsx)(p,{name:`text`,label:`Text`,placeholder:`Type…`}),(0,P.jsx)(h,{name:`num`,label:`Number`}),(0,P.jsx)(j,{name:`password`,label:`Password`}),(0,P.jsx)(D,{name:`token`,label:`API token`,placeholder:`tok_demo_…`,pasteButton:!0}),(0,P.jsx)(_,{name:`select`,label:`Select`,options:I,placeholder:`Pick a plan`}),(0,P.jsx)(M,{name:`combobox`,label:`Combobox`,options:I,placeholder:`Search plan`}),(0,P.jsx)(k,{name:`otp`,label:`OTP`,length:6}),(0,P.jsx)(O,{name:`radio`,label:`Radio`,options:I}),(0,P.jsx)(A,{name:`slider`,label:`Slider`,min:0,max:100,span:{base:`full`,md:2}}),(0,P.jsx)(N,{name:`tags`,label:`Tags`,placeholder:`Add a tag…`,span:{base:`full`,md:2}}),(0,P.jsx)(g,{name:`textarea`,label:`Textarea`,rows:3,span:{base:`full`,md:2}}),(0,P.jsx)(v,{name:`checkbox`,label:`Checkbox`}),(0,P.jsx)(m,{name:`toggle`,label:`Switch`})]})}),(0,P.jsx)(R,{form:e})]})}function R({form:e}){let t=d(e,e=>e.serialize(),o);return(0,P.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,children:[(0,P.jsx)(`div`,{className:`border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium`,children:`Live payload`}),(0,P.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)})]})}var z=`import { CheckboxField, ComboboxField, FormGrid, NumberField, OTPField, PasswordField, RadioGroupField, SecretField, SelectField, SliderField, SwitchField, TagsField, TextareaField, TextField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"
import { deepEqual } from "@kitora/form/core"

type AllFields = {
  text: string; num: number; password: string; token: string; textarea: string; select: string; radio: string
  checkbox: boolean; toggle: boolean; slider: number; otp: string; combobox: string; tags: string[]
}

const defaultValues: AllFields = {
  text: "", num: 0, password: "", token: "", textarea: "", select: "", radio: "free",
  checkbox: false, toggle: true, slider: 40, otp: "", combobox: "", tags: [],
}
const plans = [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }, { value: "team", label: "Team" }]

// Every field shares one FieldShell (label · required · description · error ·
// validating · disabled — the 8 states) + a11y wiring + grid span. Same API:
export function FieldGallery() {
  const form = useForm<AllFields>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form}>
        <FormGrid cols={{ base: 1, md: 2 }}>
          <TextField name="text" label="Text" placeholder="Type…" />
          <NumberField name="num" label="Number" />
          <PasswordField name="password" label="Password" />
          <SecretField name="token" label="API token" placeholder="tok_demo_…" pasteButton />
          <SelectField name="select" label="Select" options={plans} placeholder="Pick a plan" />
          <ComboboxField name="combobox" label="Combobox" options={plans} placeholder="Search plan" />
          <OTPField name="otp" label="OTP" length={6} />
          <RadioGroupField name="radio" label="Radio" options={plans} />
          <SliderField name="slider" label="Slider" min={0} max={100} span={{ base: "full", md: 2 }} />
          <TagsField name="tags" label="Tags" placeholder="Add a tag…" span={{ base: "full", md: 2 }} />
          <TextareaField name="textarea" label="Textarea" rows={3} span={{ base: "full", md: 2 }} />
          <CheckboxField name="checkbox" label="Checkbox" />
          <SwitchField name="toggle" label="Switch" />
        </FormGrid>
      </Form>
      <Payload form={form} />
    </div>
  )
}

/** What the form would submit, live: a readout beside the form, not part of it. */
function Payload({ form }: { form: SnapshotSource & { serialize(): unknown } }) {
  const payload = useFormSnapshot(form, (s) => s.serialize(), deepEqual)
  return (
    <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card">
      <div className="border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium">Live payload</div>
      <pre dir="ltr" tabIndex={0} className="max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed">
        {JSON.stringify(payload, null, 2)}
      </pre>
    </aside>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>i(()=>import(`./fields-BPuAo5ag.js`),[]));var B=e(r(),1),V=[`TypeScript`,`Go`,`Rust`,`Python`,`Kotlin`,`Swift`,`Elixir`,`Ruby`].map(e=>({value:e.toLowerCase(),label:e}));function H({name:e,label:t}){let n=s(),[r,i]=(0,B.useState)(!1),a=l(e,w({label:t,required:!0},`select`,{options:V})),o=r?V.filter(e=>[`typescript`,`go`,`rust`,`kotlin`,`swift`].includes(e.value)):V;return(0,P.jsx)(S,{hidden:!a.active,readOnly:a.readOnly,htmlFor:a.id,error:a.error,label:t,description:`Pick the language the service is written in.`,required:a.required,readOnlyContent:(0,P.jsx)(f,{value:o.find(e=>e.value===a.value)?.label}),submitAs:{name:a.name,value:a.value},children:(0,P.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,P.jsx)(T,{id:a.id,"aria-labelledby":a.labelledBy??b(a.id),"aria-describedby":C(a.id,a.error,`Pick the language the service is written in.`),options:o,value:a.value,onChange:e=>a.setValue(e),placeholder:n.t(`picker.choose`),emptyText:n.t(`picker.noResults`),invalid:!!a.error,onFocus:a.onFocus,onBlur:a.onBlur,className:`h-7 w-full text-[13px]`}),(0,P.jsxs)(`label`,{className:`flex shrink-0 items-center gap-1 text-xs text-muted-foreground`,children:[(0,P.jsx)(`input`,{type:`checkbox`,checked:r,onChange:e=>i(e.target.checked)}),`Statically typed`]}),(0,P.jsx)(y,{count:o.length})]})})}function U(){return(0,P.jsx)(E,{children:(0,P.jsx)(u,{form:c({defaultValues:{language:``}}),className:`grid w-full max-w-sm gap-3`,children:(0,P.jsx)(H,{name:`language`,label:`Language`})})})}var W=`import { useState } from "react"
import { describedBy, FieldShell, fieldOptions, labelIdOf, OptionSelect, OverlayBoundary, ReadOnlyValue, ResultCount, type SelectOption } from "@kitora/form/fields"
import { Form, useField, useForm, useMessages } from "@kitora/form/react"

const LANGUAGES: SelectOption[] = ["TypeScript", "Go", "Rust", "Python", "Kotlin", "Swift", "Elixir", "Ruby"].map((label) => ({ value: label.toLowerCase(), label }))

/**
 * A field of your own from the pieces \`SelectField\` is built from: \`useField\` (value, errors, ids), \`FieldShell\` (label, description, error,
 * the read-only view, posting), \`OptionSelect\` named by the shell's label (\`labelIdOf\`: its trigger is not a labelable element), and
 * \`ResultCount\`, the visually hidden "4 results" a filtered list speaks. \`OverlayBoundary\` gives anything the field opens the overlay
 * kit's provider when the page has none.
 */
function LanguageField({ name, label }: { name: string; label: string }) {
  const msg = useMessages()
  const [onlyTyped, setOnlyTyped] = useState(false)
  const f = useField<string>(name, fieldOptions({ label, required: true }, "select", { options: LANGUAGES }))
  const options = onlyTyped ? LANGUAGES.filter((o) => ["typescript", "go", "rust", "kotlin", "swift"].includes(o.value)) : LANGUAGES
  return (
    <FieldShell hidden={!f.active} readOnly={f.readOnly} htmlFor={f.id} error={f.error} label={label} description="Pick the language the service is written in." required={f.required} readOnlyContent={<ReadOnlyValue value={options.find((o) => o.value === f.value)?.label} />} submitAs={{ name: f.name, value: f.value }}>
      <div className="flex items-center gap-2">
        <OptionSelect
          id={f.id}
          aria-labelledby={f.labelledBy ?? labelIdOf(f.id)}
          aria-describedby={describedBy(f.id, f.error, "Pick the language the service is written in.")}
          options={options}
          value={f.value}
          onChange={(v) => f.setValue(v)}
          placeholder={msg.t("picker.choose")}
          emptyText={msg.t("picker.noResults")}
          invalid={!!f.error}
          onFocus={f.onFocus}
          onBlur={f.onBlur}
          className="h-7 w-full text-[13px]"
        />
        <label className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
          <input type="checkbox" checked={onlyTyped} onChange={(e) => setOnlyTyped(e.target.checked)} />
          Statically typed
        </label>
        <ResultCount count={options.length} />
      </div>
    </FieldShell>
  )
}

export function ComposeField() {
  const form = useForm<{ language: string }>({ defaultValues: { language: "" } })
  return (
    <OverlayBoundary>
      <Form form={form} className="grid w-full max-w-sm gap-3">
        <LanguageField name="language" label="Language" />
      </Form>
    </OverlayBoundary>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>i(()=>import(`./compose-field-D5T2tLRy.js`),[]));function G(){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(n,{title:`Field gallery`,children:[`Every styled field — all on the same `,(0,P.jsx)(`code`,{children:`FieldShell`}),` (label/required/error/validating = the 8 states), a11y wiring, and layout span. Built on the repo's `,(0,P.jsx)(`code`,{children:`ui/*`}),` components, which render `,(0,P.jsx)(`code`,{children:`@kitora/primitives`}),`.`]}),(0,P.jsx)(t,{code:z,children:(0,P.jsx)(L,{})}),(0,P.jsxs)(n,{title:`A field of your own`,children:[`The pieces `,(0,P.jsx)(`code`,{children:`SelectField`}),` is built from: `,(0,P.jsx)(`code`,{children:`useField`}),`, `,(0,P.jsx)(`code`,{children:`FieldShell`}),`, `,(0,P.jsx)(`code`,{children:`OptionSelect`}),` named through `,(0,P.jsx)(`code`,{children:`labelIdOf`}),`,`,` `,(0,P.jsx)(`code`,{children:`ResultCount`}),` for the spoken count, inside an `,(0,P.jsx)(`code`,{children:`OverlayBoundary`}),`.`]}),(0,P.jsx)(t,{code:W,children:(0,P.jsx)(U,{})})]})}export{G as component};