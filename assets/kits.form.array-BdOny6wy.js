import{s as e}from"./kit-docs-DAOjTKRV.js";import{Kc as t,Nc as n,Vi as r,ci as i,li as ee}from"./index-CHmuHawV.js";import{U as a}from"./messages-BKcJ4t7R.js";import{D as o,T as s,U as c,W as l,d as u,g as d,i as f,n as p,r as m,u as h}from"./components-BE1ZxIrL.js";import{a as g,n as _,r as v,t as te}from"./fields-QojnKFho.js";import{t as y}from"./field-array-Bwgwpmse.js";import{t as b}from"./example-11SmEooN.js";import"./demos-C_iNGQ6N.js";var x=r(`grip-horizontal`,[[`circle`,{cx:`12`,cy:`9`,r:`1`,key:`124mty`}],[`circle`,{cx:`19`,cy:`9`,r:`1`,key:`1ruzo2`}],[`circle`,{cx:`5`,cy:`9`,r:`1`,key:`1a8b28`}],[`circle`,{cx:`12`,cy:`15`,r:`1`,key:`1e56xg`}],[`circle`,{cx:`19`,cy:`15`,r:`1`,key:`1a92ep`}],[`circle`,{cx:`5`,cy:`15`,r:`1`,key:`5r1jwy`}]]),S=t(),C={customer:``,taxRate:.1,items:[{sku:`WIDGET`,qty:1,price:100}]},w=e=>typeof e==`number`?new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e):`—`,ne=c()(({e})=>({fields:[],derived:{total:e.mul(e.sum(`items`,e=>e.mul(e.ref(`qty`),e.ref(`price`))),e.add(1,e.ref(`taxRate`)))}}));function re(){return(0,S.jsxs)(m,{form:s({defaultValues:C,model:ne}),children:[(0,S.jsx)(g,{name:`customer`,label:`Customer`}),(0,S.jsxs)(y,{name:`items`,label:`Line items`,rowLabel:`Line`,newRow:{sku:``,qty:1,price:0},min:1,layout:`table`,children:[(0,S.jsx)(g,{name:`.sku`,label:`SKU`}),`      `,(0,S.jsx)(_,{name:`.qty`,label:`Qty`}),(0,S.jsx)(_,{name:`.price`,label:`Price`}),(0,S.jsx)(y.RowActions,{move:!0,remove:!0}),`       `]}),(0,S.jsx)(y.Add,{to:`items`,children:`Add line`}),(0,S.jsx)(p.Display,{name:`total`,label:`Total (incl. 10% tax)`,render:w,live:!0})]})}var T=`import { defineForm } from "@kitora/form/core"
import { FieldArray, NumberField, TextField } from "@kitora/form/fields"
import { Field, Form, useForm } from "@kitora/form/react"

type Invoice = { customer: string; taxRate: number; total?: number; items: Array<{ sku: string; qty: number; price: number }> }

const defaultValues: Invoice = { customer: "", taxRate: 0.1, items: [{ sku: "WIDGET", qty: 1, price: 100 }] }
const usd = (v: unknown) => (typeof v === "number" ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v) : "—")

// total = Σ qty × price, plus tax: a model derived value, recomputed in the core and sent in the payload
const model = defineForm<Invoice>()(({ e }) => ({
  fields: [],
  derived: { total: e.mul(e.sum("items", (r) => r.mul(r.ref("qty"), r.ref("price"))), e.add(1, e.ref("taxRate"))) },
}))

export function InvoiceForm() {
  const form = useForm<Invoice>({ defaultValues, model })
  return (
    <Form form={form}>
      <TextField name="customer" label="Customer" />
      <FieldArray name="items" label="Line items" rowLabel="Line" newRow={{ sku: "", qty: 1, price: 0 }} min={1} layout="table">
        <TextField name=".sku" label="SKU" />      {/* row-relative name; label = the column header, every row labelled */}
        <NumberField name=".qty" label="Qty" />
        <NumberField name=".price" label="Price" />
        <FieldArray.RowActions move remove />       {/* honours min; contextual aria labels */}
      </FieldArray>
      <FieldArray.Add to="items">Add line</FieldArray.Add>
      <Field.Display name="total" label="Total (incl. 10% tax)" render={usd} live />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(T,()=>n(()=>import(`./invoice-eWmfkJls.js`),[]));var E={emails:[`ada@example.com`]},{v:D}=l();function O(){return(0,S.jsxs)(m,{form:s({defaultValues:E}),children:[(0,S.jsxs)(y,{name:`emails`,label:`Recipients`,rowLabel:`Recipient`,newRow:``,children:[(0,S.jsx)(g,{name:`.`,label:`Email`,type:`email`,rules:[D.email()]}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsx)(y.Add,{to:`emails`,children:`Add recipient`})]})}var k=`import { kit } from "@kitora/form/core"
import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Recipients = { emails: string[] }

const defaultValues: Recipients = { emails: ["ada@example.com"] }
const { v } = kit<Recipients>()

export function RecipientsForm() {
  const form = useForm<Recipients>({ defaultValues })
  return (
    <Form form={form}>
      <FieldArray name="emails" label="Recipients" rowLabel="Recipient" newRow="">
        {/* arrays of primitives: "." is the row itself (emails.0, emails.1, …) */}
        <TextField name="." label="Email" type="email" rules={[v.email()]} />
        <FieldArray.RowActions remove />
      </FieldArray>
      <FieldArray.Add to="emails">Add recipient</FieldArray.Add>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>n(()=>import(`./emails-DX9xjmD7.js`),[]));var A={phones:[``]},j=1,M=4;function N({form:e}){return(0,S.jsxs)(`span`,{className:`text-[11px] text-muted-foreground`,children:[u(e,`phones`).length,` / `,M,` — keep at least `,j]})}function P(){let e=s({defaultValues:A});return(0,S.jsxs)(m,{form:e,children:[(0,S.jsxs)(y,{name:`phones`,label:`Phone numbers`,rowLabel:`Phone`,newRow:``,min:j,max:M,maxMessage:`Up to {n} phone numbers`,children:[(0,S.jsx)(g,{name:`.`,label:`Phone`,placeholder:`+1 555 0100`}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,S.jsx)(y.Add,{to:`phones`,children:`Add phone`}),(0,S.jsx)(N,{form:e})]})]})}var F=`import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, useForm, useFormValue } from "@kitora/form/react"

type Phones = { phones: string[] }

const defaultValues: Phones = { phones: [""] }
const MIN = 1
const MAX = 4

/** The row count beside the Add button, read live from the form value. */
function PhoneCount({ form }: { form: ReturnType<typeof useForm<Phones>> }) {
  const phones = useFormValue(form, "phones")
  return (
    <span className="text-[11px] text-muted-foreground">
      {phones.length} / {MAX} — keep at least {MIN}
    </span>
  )
}

// at max, Add stays focusable with aria-disabled + a described reason; at min, Remove does the same
export function PhonesForm() {
  const form = useForm<Phones>({ defaultValues })
  return (
    <Form form={form}>
      <FieldArray name="phones" label="Phone numbers" rowLabel="Phone" newRow="" min={MIN} max={MAX} maxMessage="Up to {n} phone numbers">
        <TextField name="." label="Phone" placeholder="+1 555 0100" />
        <FieldArray.RowActions remove />
      </FieldArray>
      <div className="flex items-center gap-3">
        <FieldArray.Add to="phones">Add phone</FieldArray.Add>
        <PhoneCount form={form} />
      </div>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>n(()=>import(`./bounded-B9WyZnJd.js`),[]));var I={photos:[{url:`https://picsum.photos/id/10/320/200`,caption:`Lake`,cover:!0},{url:`https://picsum.photos/id/11/320/200`,caption:`Ridge`,cover:!0},{url:`https://picsum.photos/id/12/320/200`,caption:`Lake`,cover:!1}]},{v:L}=l(),R=[L.exactlyOne(`.cover`,{message:`Mark exactly one photo as the cover`}),L.unique(`.caption`,`Captions must be unique`)],z={async save(e){console.log(`saved`,e)}};function B(){let e=s({defaultValues:I,validateOn:`mount`});return(0,S.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,S.jsxs)(m,{form:e,onSubmit:z.save,children:[(0,S.jsxs)(y,{name:`photos`,label:`Photos`,rowLabel:`Photo`,layout:`table`,newRow:{url:``,caption:``,cover:!1},rules:R,children:[(0,S.jsx)(g,{name:`.url`,label:`Image URL`}),(0,S.jsx)(g,{name:`.caption`,label:`Caption`}),(0,S.jsx)(te,{name:`.cover`,label:`Cover`}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsx)(y.Add,{to:`photos`,children:`Add photo`}),(0,S.jsx)(m.Submit,{className:ee({size:`sm`,className:`w-fit`}),children:`Publish gallery`})]}),(0,S.jsx)(ie,{form:e})]})}function ie({form:e}){let{payload:t,dirty:n,status:r,issues:i}=h(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),a);return(0,S.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,S.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,S.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,S.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,S.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,S.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,S.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var V=`import { buttonVariants } from "@kitora/ui/button"
import { deepEqual, type Issue, kit, type SubmitStatus } from "@kitora/form/core"
import { CheckboxField, FieldArray, TextField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"

type Gallery = { photos: Array<{ url: string; caption: string; cover: boolean }> }

const defaultValues: Gallery = {
  photos: [
    // two covers and two "Lake" captions: both rules fire until you fix them
    { url: "https://picsum.photos/id/10/320/200", caption: "Lake", cover: true },
    { url: "https://picsum.photos/id/11/320/200", caption: "Ridge", cover: true },
    { url: "https://picsum.photos/id/12/320/200", caption: "Lake", cover: false },
  ],
}
const { v } = kit<Gallery>()
// cross-row rules live in the model (JSON-serializable, so the server runs the same check):
// the array gets one issue, and each conflicting row's field gets its own
const rules = [v.exactlyOne(".cover", { message: "Mark exactly one photo as the cover" }), v.unique(".caption", "Captions must be unique")]

// stub: replace with your API (PUT /galleries/1)
const api = {
  async save(payload: Gallery): Promise<void> {
    console.log("saved", payload)
  },
}

export function GalleryForm() {
  // validate on mount, so the seeded conflicts show straight away
  const form = useForm<Gallery>({ defaultValues, validateOn: "mount" })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form} onSubmit={api.save}>
        <FieldArray name="photos" label="Photos" rowLabel="Photo" layout="table" newRow={{ url: "", caption: "", cover: false }} rules={rules}>
          <TextField name=".url" label="Image URL" />
          <TextField name=".caption" label="Caption" />
          <CheckboxField name=".cover" label="Cover" />
          <FieldArray.RowActions remove />
        </FieldArray>
        <FieldArray.Add to="photos">Add photo</FieldArray.Add>
        <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })}>Publish gallery</Form.Submit>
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
    <aside className="w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card">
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>n(()=>import(`./gallery-J5uC-bMY.js`),[]));var H={members:[{name:`Ada`,role:`Lead`},{name:`Grace`,role:`Engineer`},{name:`Linus`,role:`Reviewer`}]},U=`[&_[data-exiting-row]]:animate-out [&_[data-exiting-row]]:fade-out-0 [&_[data-exiting-row]]:duration-700`;function W(){let e=o();return(0,S.jsx)(i,{className:`w-fit`,type:`button`,variant:`outline`,size:`sm`,disabled:!e.canUndo,onClick:e.undo,children:`Undo`})}function G(){let e=s({defaultValues:H});return(0,S.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,S.jsxs)(m,{form:e,className:U,children:[(0,S.jsxs)(y,{name:`members`,label:`Team`,rowLabel:`Member`,newRow:{name:``,role:``},layout:`cards`,exit:!0,children:[(0,S.jsx)(g,{name:`.name`,label:`Name`}),(0,S.jsx)(g,{name:`.role`,label:`Role`}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsxs)(`div`,{className:`flex gap-2`,children:[(0,S.jsx)(y.Add,{to:`members`,children:`Add member`}),(0,S.jsx)(W,{})]})]}),(0,S.jsx)(K,{form:e})]})}function K({form:e}){let{payload:t,dirty:n,status:r,issues:i}=h(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),a);return(0,S.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,S.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,S.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,S.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,S.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,S.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,S.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var q=`import { Button } from "@kitora/ui/button"
import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormHistory, useFormSnapshot } from "@kitora/form/react"
import { deepEqual, type Issue, type SubmitStatus } from "@kitora/form/core"

type Team = { members: Array<{ name: string; role: string }> }

const defaultValues: Team = { members: [{ name: "Ada", role: "Lead" }, { name: "Grace", role: "Engineer" }, { name: "Linus", role: "Reviewer" }] }

// the engine keeps a removed row on screen as data-exiting-row + data-state="exiting" (inert, its last
// values, no names) until its animation ends; this CSS (the enter / exit utilities in @kitora/primitives/styles.css) is the animation
const rowExit = "[&_[data-exiting-row]]:animate-out [&_[data-exiting-row]]:fade-out-0 [&_[data-exiting-row]]:duration-700"

function UndoButton() {
  const h = useFormHistory()
  return <Button className="w-fit" type="button" variant="outline" size="sm" disabled={!h.canUndo} onClick={h.undo}>Undo</Button>
}

// The row leaves the store at once (payload, validation, undo); only its picture lingers.
// Undo mid-animation brings the real row back immediately.
export function TeamForm() {
  const form = useForm<Team>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form} className={rowExit}>
        <FieldArray name="members" label="Team" rowLabel="Member" newRow={{ name: "", role: "" }} layout="cards" exit>
          <TextField name=".name" label="Name" />
          <TextField name=".role" label="Role" />
          <FieldArray.RowActions remove />
        </FieldArray>
        <div className="flex gap-2">
          <FieldArray.Add to="members">Add member</FieldArray.Add>
          <UndoButton />
        </div>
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
    <aside className="w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card">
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>n(()=>import(`./exit-rows-DlByjamj.js`),[]));var J={routes:[{channel:`email`,target:`support@example.com`},{channel:``,target:``}]},Y=c()(()=>({fields:[],data:{channels:[{value:`email`,label:`Email`},{value:`chat`,label:`Chat`},{value:`sms`,label:`SMS`},{value:`webhook`,label:`Webhook`}]}})),{e:X}=l(),ae=X.filter(X.lookup(`channels`),e=>e.c.or(e.c.eq(`value`,e.ref(`.channel`)),e.c.notIn(`value`,X.map(`/routes`,e=>e.ref(`channel`)))));function oe(){let e=s({defaultValues:J,model:Y});return(0,S.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,S.jsxs)(m,{form:e,children:[(0,S.jsxs)(y,{name:`routes`,label:`Routes`,rowLabel:`Route`,layout:`table`,newRow:{channel:``,target:``},children:[(0,S.jsx)(v,{name:`.channel`,label:`Channel`,options:ae,placeholder:`Pick a channel`}),(0,S.jsx)(g,{name:`.target`,label:`Target`}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsx)(y.Add,{to:`routes`,children:`Add route`})]}),(0,S.jsx)(Z,{form:e})]})}function Z({form:e}){let{payload:t,dirty:n,status:r,issues:i}=h(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),a);return(0,S.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,S.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,S.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,S.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,S.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,S.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,S.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var Q=`import { deepEqual, defineForm, type Issue, kit, type SubmitStatus } from "@kitora/form/core"
import { FieldArray, SelectField, TextField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"

type Routing = { routes: Array<{ channel: string; target: string }> }

const defaultValues: Routing = { routes: [{ channel: "email", target: "support@example.com" }, { channel: "", target: "" }] }

// the option table is model data, so the same filter runs on a server
const model = defineForm<Routing>()(() => ({
  fields: [],
  data: {
    channels: [
      { value: "email", label: "Email" },
      { value: "chat", label: "Chat" },
      { value: "sms", label: "SMS" },
      { value: "webhook", label: "Webhook" },
    ],
  },
}))
const { e } = kit<Routing>()
// e.filter over an expression: the channels no other row picked, plus this row's own
const freeChannels = e.filter(e.lookup("channels"), (o) =>
  o.c.or(o.c.eq("value", o.ref(".channel")), o.c.notIn("value", e.map("/routes", (x) => x.ref("channel")))),
)

export function RoutingForm() {
  const form = useForm<Routing>({ defaultValues, model })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form}>
        <FieldArray name="routes" label="Routes" rowLabel="Route" layout="table" newRow={{ channel: "", target: "" }}>
          <SelectField name=".channel" label="Channel" options={freeChannels} placeholder="Pick a channel" />
          <TextField name=".target" label="Target" />
          <FieldArray.RowActions remove />
        </FieldArray>
        <FieldArray.Add to="routes">Add route</FieldArray.Add>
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
    <aside className="w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card">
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>n(()=>import(`./exclusive-YVUXEDuk.js`),[]));var se={steps:[{task:`Pack the laptop`},{task:`Book the train`},{task:`Print the tickets`}]};function ce(){let e=s({defaultValues:se}),t=u(e,`steps`);return(0,S.jsxs)(m,{form:e,children:[(0,S.jsxs)(y,{name:`steps`,label:`Steps`,rowLabel:`Step`,reorder:!0,newRow:{task:``},handle:(0,S.jsx)(d,{className:`inline-flex size-7 cursor-grab items-center justify-center rounded-md text-muted-foreground hover:bg-muted aria-pressed:bg-muted aria-pressed:ring-2 aria-pressed:ring-ring`,children:(0,S.jsx)(x,{className:`size-4`,"aria-hidden":!0})}),children:[(0,S.jsx)(g,{name:`.task`,label:`Task`}),(0,S.jsx)(y.RowActions,{remove:!0})]}),(0,S.jsx)(y.Add,{to:`steps`,children:`Add step`}),(0,S.jsxs)(f,{className:`text-[12px] text-muted-foreground tabular-nums`,children:[t.length,` steps`]})]})}var $=`import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, LiveRegion, ReorderHandle, useForm, useFormValue } from "@kitora/form/react"
import { GripHorizontal } from "lucide-react"

type Checklist = { steps: Array<{ task: string }> }

const defaultValues: Checklist = { steps: [{ task: "Pack the laptop" }, { task: "Book the train" }, { task: "Print the tickets" }] }

export function ChecklistReorder() {
  const form = useForm<Checklist>({ defaultValues })
  const steps = useFormValue(form, "steps")
  return (
    <Form form={form}>
      {/* handle: your own grip; the headless ReorderHandle keeps Space-grab, arrow moves and announcements */}
      <FieldArray
        name="steps"
        label="Steps"
        rowLabel="Step"
        reorder
        newRow={{ task: "" }}
        handle={
          <ReorderHandle className="inline-flex size-7 cursor-grab items-center justify-center rounded-md text-muted-foreground hover:bg-muted aria-pressed:bg-muted aria-pressed:ring-2 aria-pressed:ring-ring">
            <GripHorizontal className="size-4" aria-hidden />
          </ReorderHandle>
        }
      >
        <TextField name=".task" label="Task" />
        <FieldArray.RowActions remove />
      </FieldArray>
      <FieldArray.Add to="steps">Add step</FieldArray.Add>
      {/* a polite live region: screen readers hear the new count once typing settles */}
      <LiveRegion className="text-[12px] text-muted-foreground tabular-nums">{steps.length} steps</LiveRegion>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>n(()=>import(`./reorder-handle-BuADF9jq.js`),[]));function le(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(e,{title:`Field arrays`,children:`Repeatable rows with stable ids (no reorder tearing), object- or primitive-valued, with a model-derived rollup and min/max bounds and cross-row rules. The row template is plain JSX with row-relative names. Four recipes:`}),(0,S.jsx)(b,{n:1,title:`Invoice line items + reorder + total`,blurb:`A table of object rows you can add, remove and reorder, plus a derived total that recomputes from every row, is announced, and lands in the payload.`,code:T,children:(0,S.jsx)(re,{})}),(0,S.jsx)(b,{n:2,title:`Simple repeatable list`,blurb:`Arrays of primitives — the row is the value (emails.0, emails.1, …).`,code:k,children:(0,S.jsx)(O,{})}),(0,S.jsx)(b,{n:3,title:`Bounded (min / max rows)`,blurb:`min/max on the array: Add and Remove explain why they are unavailable instead of silently disabling.`,code:F,children:(0,S.jsx)(P,{})}),(0,S.jsx)(b,{n:4,title:`Cross-row rules: exactly one cover, unique captions`,blurb:`Two serializable array rules. The list gets one message, and each conflicting row is marked: both covers, both “Lake” captions. Untick a cover and rename a caption to clear them.`,code:V,children:(0,S.jsx)(B,{})}),(0,S.jsx)(b,{n:5,title:`Animated row removal`,blurb:`exit on the array: a removed card slides out still showing its values, while the payload already lost it. Press Undo during the animation — the real row is back at once.`,code:q,children:(0,S.jsx)(G,{})}),(0,S.jsx)(b,{n:6,title:`Options that exclude sibling rows' picks`,blurb:`e.filter over an expression: each row's channel list drops what other rows chose (its own stays), so a channel cannot be picked twice; change a row and its old channel comes back.`,code:Q,children:(0,S.jsx)(oe,{})}),(0,S.jsx)(b,{n:7,title:`Your own reorder grip and a live row count`,blurb:`handle takes a custom ReorderHandle (keyboard grab and announcements kept); LiveRegion reads the new count to screen readers.`,code:$,children:(0,S.jsx)(ce,{})})]})}export{le as component};