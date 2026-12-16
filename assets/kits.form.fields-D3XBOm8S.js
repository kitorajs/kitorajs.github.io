import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{g as t,s as n}from"./kit-docs-DAOjTKRV.js";import{Kc as r,Nc as i,Xc as a,ci as o}from"./index-CHmuHawV.js";import{t as s}from"./badge-CiWiceQm.js";import{t as c}from"./label-9WUr6GNH.js";import{t as ee}from"./checkbox-C9OZgImn.js";import{c as te,f as l,i as ne,l as re,o as u,r as d,t as f}from"./field-options-DEAKDgnx.js";import{U as ie,n as ae}from"./messages-BKcJ4t7R.js";import{T as p,U as m,r as h,u as g,x as _}from"./components-BE1ZxIrL.js";import{r as v,t as y,u as oe}from"./field-config-DC1gjXyp.js";import{a as b,i as x,n as S,o as C,r as w,t as T}from"./fields-QojnKFho.js";import{r as E}from"./auto-form-FVWboXPM.js";import{r as D,t as O}from"./field-help-BP63PkWj.js";import{t as k}from"./option-select-DSBsCVUE.js";import{i as A}from"./overlay-DvSeWcF0.js";import{n as j,t as M}from"./segmented-control-BUDMV96X.js";import{a as N,i as P,n as F,o as I,r as L,t as R}from"./fields-extra-B2MucAat.js";import{t as z}from"./tags-CvTFALiE.js";import{i as B}from"./choice-D9zJ3PM7.js";import"./demos-C_iNGQ6N.js";var V=r(),H={text:``,num:0,password:``,token:``,textarea:``,select:``,radio:`free`,checkbox:!1,toggle:!0,slider:40,otp:``,combobox:``,tags:[]},U=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`team`,label:`Team`}];function W(){let e=p({defaultValues:H});return(0,V.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,V.jsx)(h,{form:e,children:(0,V.jsxs)(l,{cols:{base:1,md:2},children:[(0,V.jsx)(b,{name:`text`,label:`Text`,placeholder:`Type…`}),(0,V.jsx)(S,{name:`num`,label:`Number`}),(0,V.jsx)(L,{name:`password`,label:`Password`}),(0,V.jsx)(N,{name:`token`,label:`API token`,placeholder:`tok_demo_…`,pasteButton:!0}),(0,V.jsx)(w,{name:`select`,label:`Select`,options:U,placeholder:`Pick a plan`}),(0,V.jsx)(R,{name:`combobox`,label:`Combobox`,options:U,placeholder:`Search plan`}),(0,V.jsx)(F,{name:`otp`,label:`OTP`,length:6}),(0,V.jsx)(P,{name:`radio`,label:`Radio`,options:U}),(0,V.jsx)(I,{name:`slider`,label:`Slider`,min:0,max:100,span:{base:`full`,md:2}}),(0,V.jsx)(z,{name:`tags`,label:`Tags`,placeholder:`Add a tag…`,span:{base:`full`,md:2}}),(0,V.jsx)(C,{name:`textarea`,label:`Textarea`,rows:3,span:{base:`full`,md:2}}),(0,V.jsx)(T,{name:`checkbox`,label:`Checkbox`}),(0,V.jsx)(x,{name:`toggle`,label:`Switch`})]})}),(0,V.jsx)(G,{form:e})]})}function G({form:e}){let t=g(e,e=>e.serialize(),ie);return(0,V.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,children:[(0,V.jsx)(`div`,{className:`border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium`,children:`Live payload`}),(0,V.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)})]})}var K=`import { CheckboxField, ComboboxField, FormGrid, NumberField, OTPField, PasswordField, RadioGroupField, SecretField, SelectField, SliderField, SwitchField, TagsField, TextareaField, TextField } from "@kitora/form/fields"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>i(()=>import(`./fields-Bh1NFQ-T.js`),[]));var q=e(a(),1),J=[`TypeScript`,`Go`,`Rust`,`Python`,`Kotlin`,`Swift`,`Elixir`,`Ruby`].map(e=>({value:e.toLowerCase(),label:e}));function se({name:e,label:t}){let n=ae(),[r,i]=(0,q.useState)(!1),a=_(e,f({label:t,required:!0},`select`,{options:J})),o=r?J.filter(e=>[`typescript`,`go`,`rust`,`kotlin`,`swift`].includes(e.value)):J;return(0,V.jsx)(d,{hidden:!a.active,readOnly:a.readOnly,htmlFor:a.id,error:a.error,label:t,description:`Pick the language the service is written in.`,required:a.required,readOnlyContent:(0,V.jsx)(v,{value:o.find(e=>e.value===a.value)?.label}),submitAs:{name:a.name,value:a.value},children:(0,V.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,V.jsx)(k,{id:a.id,"aria-labelledby":a.labelledBy??re(a.id),"aria-describedby":te(a.id,a.error,`Pick the language the service is written in.`),options:o,value:a.value,onChange:e=>a.setValue(e),placeholder:n.t(`picker.choose`),emptyText:n.t(`picker.noResults`),invalid:!!a.error,onFocus:a.onFocus,onBlur:a.onBlur,className:`h-7 w-full text-[13px]`}),(0,V.jsxs)(`label`,{className:`flex shrink-0 items-center gap-1 text-xs text-muted-foreground`,children:[(0,V.jsx)(`input`,{type:`checkbox`,checked:r,onChange:e=>i(e.target.checked)}),`Statically typed`]}),(0,V.jsx)(u,{count:o.length})]})})}function ce(){return(0,V.jsx)(A,{children:(0,V.jsx)(h,{form:p({defaultValues:{language:``}}),className:`grid w-full max-w-sm gap-3`,children:(0,V.jsx)(se,{name:`language`,label:`Language`})})})}var le={bucket:``,prefix:``,region:`eu`,password:``,tier:`standard`,encrypt:!0},ue=[{value:`eu`,label:`Europe`},{value:`us`,label:`United States`}],de=[{value:`standard`,label:`Standard`,description:`Read often`},{value:`cold`,label:`Cold`,description:`Kept for years`}],fe={title:`Bucket`,body:`A storage bucket you own. The workspace writes exports to it and never deletes anything.`,sections:[{title:`Example`,body:`acme-exports`},{title:`Cannot be changed later`,body:`A new bucket starts empty; the old files stay where they are.`}],links:[{label:`Storage guide`,href:`https://example.com/docs/storage`}]};function pe(){return(0,V.jsx)(y,{helpProps:{arrow:!0},children:(0,V.jsx)(h,{form:p({defaultValues:le}),children:(0,V.jsxs)(l,{cols:{base:1,md:2},children:[(0,V.jsx)(b,{name:`bucket`,label:`Bucket`,required:!0,help:fe,placeholder:`acme-exports`}),(0,V.jsx)(w,{name:`region`,label:`Region`,options:ue,labelAddon:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(O,{help:{title:`Region`,body:`Where the files are stored.`},fieldLabel:`Region`}),(0,V.jsx)(s,{variant:`secondary`,children:`Beta`})]})}),(0,V.jsx)(L,{name:`password`,label:`Password`,labelEnd:(0,V.jsx)(`a`,{href:`#reset`,className:`text-primary underline-offset-2 hover:underline`,children:`Forgot password?`})}),(0,V.jsx)(b,{name:`prefix`,label:`Folder prefix`,placeholder:`exports/`,help:{title:`Folder prefix`,body:`Files land under this folder of the bucket.`,sections:[{title:`Example`,body:`exports/daily/`}]},helpDisplay:`inline`}),(0,V.jsx)(B,{name:`tier`,label:`Storage tier`,options:de,help:{title:`Storage tier`,body:`Cold storage costs less and takes a few hours to read back.`},span:{base:`full`,md:2}}),(0,V.jsx)(x,{name:`encrypt`,label:`Encrypt files`,help:{title:`Encryption`,body:`Files are encrypted with a key only this workspace holds.`},renderHelp:e=>(0,V.jsx)(o,{type:`button`,variant:`link`,size:`xs`,className:`h-auto px-0`,onClick:()=>window.alert(String(e.help?.body??``)),children:`Why?`})})]})})})}var Y=`import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"
import { FieldConfigProvider, FieldHelpButton, FormGrid, PasswordField, RadioCardsField, SelectField, SwitchField, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import type { FieldHelp } from "@kitora/form/core"

type Storage = { bucket: string; prefix: string; region: string; password: string; tier: string; encrypt: boolean }
const defaultValues: Storage = { bucket: "", prefix: "", region: "eu", password: "", tier: "standard", encrypt: true }
const REGIONS = [{ value: "eu", label: "Europe" }, { value: "us", label: "United States" }]
const TIERS = [{ value: "standard", label: "Standard", description: "Read often" }, { value: "cold", label: "Cold", description: "Kept for years" }]

// Help as data: the same shape a definition's node takes (strings, or { t, default } for a translation key).
const BUCKET_HELP: FieldHelp = {
  title: "Bucket",
  body: "A storage bucket you own. The workspace writes exports to it and never deletes anything.",
  sections: [
    { title: "Example", body: "acme-exports" },
    { title: "Cannot be changed later", body: "A new bucket starts empty; the old files stay where they are." },
  ],
  links: [{ label: "Storage guide", href: "https://example.com/docs/storage" }],
}

// \`help\` fills the label slot with a "?" (outside the <label>, so the field's name stays "Bucket"); \`labelAddon\` takes any
// node (here \`FieldHelpButton\`, the same "?" drawn by hand, and a badge), \`labelEnd\` sits at the far end of the label row, \`helpDisplay="inline"\` draws the help under the field,
// and \`renderHelp\` draws one field's help yourself. \`FieldConfigProvider helpProps\` sets app-wide defaults for every "?".
export function FieldHelpDemo() {
  const form = useForm<Storage>({ defaultValues })
  return (
    <FieldConfigProvider helpProps={{ arrow: true }}>
      <Form form={form}>
        <FormGrid cols={{ base: 1, md: 2 }}>
          <TextField name="bucket" label="Bucket" required help={BUCKET_HELP} placeholder="acme-exports" />
          <SelectField
            name="region"
            label="Region"
            options={REGIONS}
            labelAddon={
              <>
                <FieldHelpButton help={{ title: "Region", body: "Where the files are stored." }} fieldLabel="Region" />
                <Badge variant="secondary">Beta</Badge>
              </>
            }
          />
          <PasswordField name="password" label="Password" labelEnd={<a href="#reset" className="text-primary underline-offset-2 hover:underline">Forgot password?</a>} />
          <TextField
            name="prefix"
            label="Folder prefix"
            placeholder="exports/"
            help={{ title: "Folder prefix", body: "Files land under this folder of the bucket.", sections: [{ title: "Example", body: "exports/daily/" }] }}
            helpDisplay="inline"
          />
          <RadioCardsField name="tier" label="Storage tier" options={TIERS} help={{ title: "Storage tier", body: "Cold storage costs less and takes a few hours to read back." }} span={{ base: "full", md: 2 }} />
          <SwitchField
            name="encrypt"
            label="Encrypt files"
            help={{ title: "Encryption", body: "Files are encrypted with a key only this workspace holds." }}
            renderHelp={(ctx) => (
              <Button type="button" variant="link" size="xs" className="h-auto px-0" onClick={() => window.alert(String(ctx.help?.body ?? ""))}>
                Why?
              </Button>
            )}
          />
        </FormGrid>
      </Form>
    </FieldConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>i(()=>import(`./field-help-CycPivex.js`),[]));var X=m()(({f:e})=>({fields:[e.text(`name`,{label:`Name`,required:!0,help:{title:`Name`,body:`How this source shows in lists. Change it any time.`}}),e.secret(`token`,{label:`Token`,required:!0,help:{title:`Token`,body:`The platform's access token. It is stored encrypted and never shown again.`,sections:[{title:`Example`,body:`tok_demo_4f8a2c91`}],links:[{label:`Where to find it`,href:`https://example.com/docs/tokens`}],width:`18rem`}}),e.text(`account`,{label:`Account id`,help:{title:`Account id`,body:`Optional; the source lists every account the token can see.`}})]}));function me(){let[e,t]=(0,q.useState)(`popover`);return(0,V.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,V.jsxs)(M,{value:e,onValueChange:e=>t(e===`inline`?`inline`:`popover`),"aria-label":`Where help shows`,children:[(0,V.jsx)(j,{value:`popover`,children:`Help button`}),(0,V.jsx)(j,{value:`inline`,children:`Inline`})]}),(0,V.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]`,children:[(0,V.jsx)(y,{helpProps:{closeButton:!0},children:(0,V.jsx)(E,{def:X,defaultValues:{name:``,token:``,account:``},helpDisplay:e,renderHelp:t=>t.node?.name===`account`&&e===`popover`?null:t.defaultRender(),submitLabel:`Add source`})}),(0,V.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[360px] overflow-auto rounded-lg border bg-card p-3 text-[11px] leading-relaxed`,children:JSON.stringify(oe(X).def,null,2)})]})]})}var Z=`import { useState } from "react"
import { AutoForm } from "@kitora/form/auto"
import { defineForm, toJSON, type HelpDisplay } from "@kitora/form/core"
import { FieldConfigProvider } from "@kitora/form/fields"
import { SegmentedControl, SegmentedControlItem } from "@kitora/ui/segmented-control"

type Source = { name: string; token: string; account: string }

// A server-described form: each node carries \`help\` as plain data, so the definition stays JSON (see toJSON below).
const sourceDef = defineForm<Source>()(({ f }) => ({
  fields: [
    f.text("name", { label: "Name", required: true, help: { title: "Name", body: "How this source shows in lists. Change it any time." } }),
    f.secret("token", {
      label: "Token",
      required: true,
      help: {
        title: "Token",
        body: "The platform's access token. It is stored encrypted and never shown again.",
        sections: [{ title: "Example", body: "tok_demo_4f8a2c91" }],
        links: [{ label: "Where to find it", href: "https://example.com/docs/tokens" }],
        width: "18rem",
      },
    }),
    f.text("account", { label: "Account id", help: { title: "Account id", body: "Optional; the source lists every account the token can see." } }),
  ],
}))

// Three levels: the node's \`help\` (per field), \`helpDisplay\` / \`renderHelp\` on AutoForm (per form), FieldConfigProvider (app).
export function FieldHelpAutoDemo() {
  const [display, setDisplay] = useState<HelpDisplay>("popover")
  return (
    <div className="flex flex-col gap-4">
      <SegmentedControl value={display} onValueChange={(v) => setDisplay(v === "inline" ? "inline" : "popover")} aria-label="Where help shows">
        <SegmentedControlItem value="popover">Help button</SegmentedControlItem>
        <SegmentedControlItem value="inline">Inline</SegmentedControlItem>
      </SegmentedControl>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <FieldConfigProvider helpProps={{ closeButton: true }}>
          <AutoForm<Source>
            def={sourceDef}
            defaultValues={{ name: "", token: "", account: "" }}
            helpDisplay={display}
            // per form: hide the help of the optional field, keep the others as drawn by default
            renderHelp={(ctx) => (ctx.node?.name === "account" && display === "popover" ? null : ctx.defaultRender())}
            submitLabel="Add source"
          />
        </FieldConfigProvider>
        <pre dir="ltr" tabIndex={0} className="max-h-[360px] overflow-auto rounded-lg border bg-card p-3 text-[11px] leading-relaxed">
          {JSON.stringify(toJSON(sourceDef).def, null, 2)}
        </pre>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>i(()=>import(`./field-help-auto-DsjMP_U4.js`),[]));var he=[`Email`,`Push`,`SMS`];function ge(){return(0,V.jsxs)(`div`,{className:`grid gap-6 sm:grid-cols-2`,children:[(0,V.jsxs)(`fieldset`,{"aria-labelledby":`notify-title`,className:`flex flex-col gap-2`,children:[(0,V.jsx)(`legend`,{className:`mb-1 text-[13px] font-medium`,children:(0,V.jsx)(ne,{textId:`notify-title`,addon:(0,V.jsx)(s,{variant:`secondary`,children:`New`}),children:`Notify me by`})}),he.map(e=>(0,V.jsxs)(c,{className:`gap-2 font-normal`,children:[(0,V.jsx)(ee,{defaultChecked:e===`Email`}),e]},e))]}),(0,V.jsxs)(`section`,{className:`flex flex-col gap-1 text-[13px]`,children:[(0,V.jsx)(D,{name:`usage`,label:`Usage this month`,className:`font-medium`,help:{title:`Usage`,body:`Counted from the 1st, in the workspace's time zone.`}}),(0,V.jsx)(`output`,{className:`tabular-nums`,children:`1,284 exports`})]})]})}var Q=`import { Badge } from "@kitora/ui/badge"
import { Checkbox } from "@kitora/ui/checkbox"
import { Label } from "@kitora/ui/label"
import { GroupTitle, LegendWithAddon } from "@kitora/form/fields"

const CHANNELS = ["Email", "Push", "SMS"]

// The same label row on a group of your own: \`LegendWithAddon\` inside a <legend> keeps the group named by its title
// alone (the fieldset points aria-labelledby at the title span); \`GroupTitle\` puts the row, with \`help\` resolved like a
// field's, on a heading that is not a label (here a read-only summary).
export function FieldHelpParts() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <fieldset aria-labelledby="notify-title" className="flex flex-col gap-2">
        <legend className="mb-1 text-[13px] font-medium">
          <LegendWithAddon textId="notify-title" addon={<Badge variant="secondary">New</Badge>}>
            Notify me by
          </LegendWithAddon>
        </legend>
        {CHANNELS.map((c) => (
          <Label key={c} className="gap-2 font-normal">
            <Checkbox defaultChecked={c === "Email"} />
            {c}
          </Label>
        ))}
      </fieldset>
      <section className="flex flex-col gap-1 text-[13px]">
        <GroupTitle name="usage" label="Usage this month" className="font-medium" help={{ title: "Usage", body: "Counted from the 1st, in the workspace's time zone." }} />
        <output className="tabular-nums">1,284 exports</output>
      </section>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>i(()=>import(`./field-help-parts-C4E2LXFq.js`),[]));var $=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>i(()=>import(`./compose-field-DTPSf9Cf.js`),[]));function _e(){return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(n,{title:`Field gallery`,children:[`Every styled field — all on the same `,(0,V.jsx)(`code`,{children:`FieldShell`}),` (label/required/error/validating = the 8 states), a11y wiring, and layout span. Built on the repo's `,(0,V.jsx)(`code`,{children:`ui/*`}),` components, which render `,(0,V.jsx)(`code`,{children:`@kitora/primitives`}),`.`]}),(0,V.jsx)(t,{code:K,children:(0,V.jsx)(W,{})}),(0,V.jsxs)(n,{title:`Help beside the label`,children:[(0,V.jsx)(`code`,{children:`help`}),` (data) draws a "?" after the label and the required marker, outside the `,(0,V.jsx)(`code`,{children:`<label>`}),`; `,(0,V.jsx)(`code`,{children:`labelAddon`}),` takes any node,`,` `,(0,V.jsx)(`code`,{children:`labelEnd`}),` sits at the end of the label row, `,(0,V.jsx)(`code`,{children:`helpDisplay="inline"`}),` draws the help under the field, `,(0,V.jsx)(`code`,{children:`renderHelp`}),` draws it yourself.`]}),(0,V.jsx)(t,{code:Y,children:(0,V.jsx)(pe,{})}),(0,V.jsxs)(n,{title:`Help from a definition`,children:[`A node's `,(0,V.jsx)(`code`,{children:`help`}),` is plain data in the definition; `,(0,V.jsx)(`code`,{children:`AutoForm`}),` draws it. The form chooses `,(0,V.jsx)(`code`,{children:`helpDisplay`}),` and `,(0,V.jsx)(`code`,{children:`renderHelp`}),`, the app sets defaults in`,` `,(0,V.jsx)(`code`,{children:`FieldConfigProvider`}),`.`]}),(0,V.jsx)(t,{code:Z,children:(0,V.jsx)(me,{})}),(0,V.jsxs)(n,{title:`The label row on a group of your own`,children:[(0,V.jsx)(`code`,{children:`LegendWithAddon`}),` keeps a fieldset named by its title alone; `,(0,V.jsx)(`code`,{children:`GroupTitle`}),` puts the row and the resolved help on a heading that is not a label.`]}),(0,V.jsx)(t,{code:Q,children:(0,V.jsx)(ge,{})}),(0,V.jsxs)(n,{title:`A field of your own`,children:[`The pieces `,(0,V.jsx)(`code`,{children:`SelectField`}),` is built from: `,(0,V.jsx)(`code`,{children:`useField`}),`, `,(0,V.jsx)(`code`,{children:`FieldShell`}),`, `,(0,V.jsx)(`code`,{children:`OptionSelect`}),` named through `,(0,V.jsx)(`code`,{children:`labelIdOf`}),`,`,` `,(0,V.jsx)(`code`,{children:`ResultCount`}),` for the spoken count, inside an `,(0,V.jsx)(`code`,{children:`OverlayBoundary`}),`.`]}),(0,V.jsx)(t,{code:$,children:(0,V.jsx)(ce,{})})]})}export{_e as component};