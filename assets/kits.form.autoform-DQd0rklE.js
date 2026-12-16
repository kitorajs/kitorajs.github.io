import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./cloud-kYnE_84b.js";import{s as n}from"./kit-docs-DAOjTKRV.js";import{t as r}from"./folder-29cVRQlt.js";import{Kc as i,Nc as a,Xc as o,li as s}from"./index-CHmuHawV.js";import{d as c,f as l}from"./field-options-DEAKDgnx.js";import{N as u,T as d,U as f,r as p}from"./components-BE1ZxIrL.js";import{u as m}from"./field-config-DC1gjXyp.js";import{a as h,i as g,n as _,r as v,t as y}from"./auto-form-FVWboXPM.js";import{n as b}from"./wizard-C3NWMEUl.js";import{n as x,t as S}from"./wizard-chrome-CY3C7p56.js";import{i as C}from"./choice-D9zJ3PM7.js";import{n as w}from"./question-flow-DJ_pbvAn.js";import{t as T}from"./example-11SmEooN.js";import"./demos-C_iNGQ6N.js";import{t as ee}from"./json-schema-bUgB11vy.js";var E=e(o(),1),D=i(),O={plan:`solo`,email:``},k=[{value:`solo`,label:`Solo`},{value:`team`,label:`Team`}],A=f()(({f:e,c:t,v:n})=>({fields:[e.radio(`plan`,{label:`Plan`,required:!0,options:k}),e.email(`email`,{label:`Work email`,required:!0}),e.when(t.eq(`plan`,`team`),[e.text(`company`,{label:`Company`,required:!0}),e.number(`seats`,{label:`Seats`,rules:[n.min(2)]})])]}));function j(){let[e,t]=(0,E.useState)(null);return(0,D.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]`,children:[(0,D.jsx)(v,{def:A,defaultValues:O,cols:1,submitLabel:`Start trial`,onSubmit:e=>t(e)}),(0,D.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card lg:sticky lg:top-[4.5rem]`,children:[(0,D.jsxs)(`div`,{className:`flex h-8 items-center justify-between gap-2 border-b bg-muted/40 px-3 text-[12px]`,children:[(0,D.jsx)(`span`,{className:`font-medium`,children:e?`Submitted payload`:`The definition (toJSON)`}),e?(0,D.jsx)(`span`,{className:`text-muted-foreground`,children:`✓`}):null]}),(0,D.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[360px] overflow-auto p-3 text-[11px] leading-relaxed focus-visible:outline-2 focus-visible:outline-ring`,children:JSON.stringify(e??m(A).def,null,2)})]})]})}var M=`import { useState } from "react"
import { AutoForm } from "@kitora/form/auto"
import { defineForm, toJSON } from "@kitora/form/core"

type Signup = { plan: string; email: string; company?: string; seats?: number }

const defaultValues: Signup = { plan: "solo", email: "" }
const PLANS = [{ value: "solo", label: "Solo" }, { value: "team", label: "Team" }]

const signupDef = defineForm<Signup>()(({ f, c, v }) => ({
  fields: [
    f.radio("plan", { label: "Plan", required: true, options: PLANS }),
    f.email("email", { label: "Work email", required: true }),
    // shown only for the Team plan
    f.when(c.eq("plan", "team"), [f.text("company", { label: "Company", required: true }), f.number("seats", { label: "Seats", rules: [v.min(2)] })]),
  ],
}))

export function SignupForm() {
  // stub: replace setSubmitted with your API (POST /signups); here the last payload shows beside the form
  const [submitted, setSubmitted] = useState<unknown>(null)
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <AutoForm<Signup> def={signupDef} defaultValues={defaultValues} cols={1} submitLabel="Start trial" onSubmit={(p) => setSubmitted(p)} />
      <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card lg:sticky lg:top-[4.5rem]">
        <div className="flex h-8 items-center justify-between gap-2 border-b bg-muted/40 px-3 text-[12px]">
          <span className="font-medium">{submitted ? "Submitted payload" : "The definition (toJSON)"}</span>
          {submitted ? <span className="text-muted-foreground">✓</span> : null}
        </div>
        <pre dir="ltr" tabIndex={0} className="max-h-[360px] overflow-auto p-3 text-[11px] leading-relaxed focus-visible:outline-2 focus-visible:outline-ring">
          {JSON.stringify(submitted ?? toJSON(signupDef).def, null, 2)}
        </pre>
      </aside>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>a(()=>import(`./def-DfxALqmN.js`),[]));var N={},{def:P}=ee({type:`object`,required:[`name`,`email`],properties:{name:{type:`string`,title:`Name`,minLength:2},email:{type:`string`,title:`Email`,format:`email`},topic:{type:`string`,title:`Topic`,enum:[`sales`,`support`,`press`]},message:{type:`string`,title:`Message`,maxLength:500}}},{ui:{message:{"ui:widget":`textarea`}}});function F(){let[e,t]=(0,E.useState)(null);return(0,D.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]`,children:[(0,D.jsx)(v,{def:P,defaultValues:N,cols:1,submitLabel:`Send`,onSubmit:e=>t(e)}),(0,D.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card lg:sticky lg:top-[4.5rem]`,children:[(0,D.jsxs)(`div`,{className:`flex h-8 items-center justify-between gap-2 border-b bg-muted/40 px-3 text-[12px]`,children:[(0,D.jsx)(`span`,{className:`font-medium`,children:e?`Submitted payload`:`The definition (toJSON)`}),e?(0,D.jsx)(`span`,{className:`text-muted-foreground`,children:`✓`}):null]}),(0,D.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[360px] overflow-auto p-3 text-[11px] leading-relaxed focus-visible:outline-2 focus-visible:outline-ring`,children:JSON.stringify(e??m(P).def,null,2)})]})]})}var I=`import { useState } from "react"
import { AutoForm } from "@kitora/form/auto"
import { toJSON } from "@kitora/form/core"
import { fromJSONSchema, type JSONSchema } from "@kitora/form/sources"

type Contact = Record<string, unknown>

const defaultValues: Contact = {}

// as your backend publishes it
const CONTACT_SCHEMA: JSONSchema = {
  type: "object",
  required: ["name", "email"],
  properties: {
    name: { type: "string", title: "Name", minLength: 2 },
    email: { type: "string", title: "Email", format: "email" },
    topic: { type: "string", title: "Topic", enum: ["sales", "support", "press"] },
    message: { type: "string", title: "Message", maxLength: 500 },
  },
}

// required / minLength / maxLength / format / enum become field rules (messages per field);
// the result's "schema" is a whole-value Standard Schema to attach as well (e.g. on the server)
const { def } = fromJSONSchema<Contact>(CONTACT_SCHEMA, { ui: { message: { "ui:widget": "textarea" } } })

export function ContactForm() {
  // stub: replace setSubmitted with your API (POST /contact); here the last payload shows beside the form
  const [submitted, setSubmitted] = useState<unknown>(null)
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <AutoForm<Contact> def={def} defaultValues={defaultValues} cols={1} submitLabel="Send" onSubmit={(p) => setSubmitted(p)} />
      <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card lg:sticky lg:top-[4.5rem]">
        <div className="flex h-8 items-center justify-between gap-2 border-b bg-muted/40 px-3 text-[12px]">
          <span className="font-medium">{submitted ? "Submitted payload" : "The definition (toJSON)"}</span>
          {submitted ? <span className="text-muted-foreground">✓</span> : null}
        </div>
        <pre dir="ltr" tabIndex={0} className="max-h-[360px] overflow-auto p-3 text-[11px] leading-relaxed focus-visible:outline-2 focus-visible:outline-ring">
          {JSON.stringify(submitted ?? toJSON(def).def, null, 2)}
        </pre>
      </aside>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(I,()=>a(()=>import(`./json-schema-Cy4GfSYl.js`),[]));var L={first:``,last:``,email:``,notes:``},R=f()(({f:e,v:t})=>({fields:[e.text(`first`,{label:`First name`,required:!0}),e.text(`last`,{label:`Last name`,required:!0}),e.text(`email`,{label:`Email`,rules:[t.email()]}),e.textarea(`notes`,{label:`Notes`})]})),z={async save(e){console.log(`saved`,e)}};function B(){return(0,D.jsxs)(g,{def:R,defaultValues:L,onSubmit:z.save,children:[(0,D.jsxs)(l,{cols:{base:1,md:2},children:[(0,D.jsx)(y,{name:`first`}),(0,D.jsx)(y,{name:`last`}),(0,D.jsx)(c,{span:`full`,children:(0,D.jsx)(y,{name:`email`})}),(0,D.jsx)(c,{span:`full`,children:(0,D.jsx)(y,{name:`notes`})})]}),(0,D.jsx)(p.Submit,{className:s({size:`sm`,className:`w-fit`}),children:`Save contact`})]})}var V=`import { AutoField, AutoFormProvider } from "@kitora/form/auto"
import { defineForm } from "@kitora/form/core"
import { Cell, FormGrid } from "@kitora/form/fields"
import { Form } from "@kitora/form/react"
import { buttonVariants } from "@kitora/ui/button"

type Contact = { first: string; last: string; email: string; notes: string }

const defaultValues: Contact = { first: "", last: "", email: "", notes: "" }

// the rules live in the definition; the layout below is plain JSX
const contactDef = defineForm<Contact>()(({ f, v }) => ({
  fields: [
    f.text("first", { label: "First name", required: true }),
    f.text("last", { label: "Last name", required: true }),
    f.text("email", { label: "Email", rules: [v.email()] }),
    f.textarea("notes", { label: "Notes" }),
  ],
}))

// stub: replace with your API (POST /contacts)
const api = {
  async save(values: Contact): Promise<void> {
    console.log("saved", values)
  },
}

export function AutoFieldLayout() {
  return (
    <AutoFormProvider<Contact> def={contactDef} defaultValues={defaultValues} onSubmit={api.save}>
      <FormGrid cols={{ base: 1, md: 2 }}>
        <AutoField name="first" />
        <AutoField name="last" />
        {/* Cell: a grid cell that spans both columns from md up */}
        <Cell span="full">
          <AutoField name="email" />
        </Cell>
        <Cell span="full">
          <AutoField name="notes" />
        </Cell>
      </FormGrid>
      <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })}>Save contact</Form.Submit>
    </AutoFormProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>a(()=>import(`./auto-field-CaALxfi2.js`),[]));var H={name:``,score:8,comment:``},U=f()(({f:e,v:t})=>({fields:[e.text(`name`,{label:`Your name`}),e.number(`score`,{label:`How likely are you to recommend us (0-10)?`,rules:[t.min(0),t.max(10)]}),e.textarea(`comment`,{label:`Anything else?`})]})),W=w(U.fields),G={async send(e){console.log(`sent`,e)}};function K(){let[e,t]=(0,E.useState)(0),n=W[e],r=e>=W.length-1;return(0,D.jsxs)(g,{def:U,defaultValues:H,onSubmit:G.send,children:[(0,D.jsxs)(`p`,{className:`text-[12px] text-muted-foreground tabular-nums`,children:[`Question `,e+1,` of `,W.length]}),n?(0,D.jsx)(h,{node:n},n.name):null,(0,D.jsxs)(`div`,{className:`flex gap-2`,children:[(0,D.jsx)(`button`,{type:`button`,disabled:e<1,onClick:()=>t(e-1),className:s({size:`sm`,variant:`outline`}),children:`Back`}),r?(0,D.jsx)(p.Submit,{className:s({size:`sm`}),children:`Send`}):(0,D.jsx)(`button`,{type:`button`,onClick:()=>t(e+1),className:s({size:`sm`}),children:`Next`})]})]})}var q=`import { AutoFormProvider, AutoQuestion, flowQuestions } from "@kitora/form/auto"
import { defineForm } from "@kitora/form/core"
import { Form } from "@kitora/form/react"
import { buttonVariants } from "@kitora/ui/button"
import { useState } from "react"

type Feedback = { name: string; score: number; comment: string }

const defaultValues: Feedback = { name: "", score: 8, comment: "" }

const feedbackDef = defineForm<Feedback>()(({ f, v }) => ({
  fields: [
    f.text("name", { label: "Your name" }),
    f.number("score", { label: "How likely are you to recommend us (0-10)?", rules: [v.min(0), v.max(10)] }),
    f.textarea("comment", { label: "Anything else?" }),
  ],
}))
// every field node of the definition, in order: one per screen
const questions = flowQuestions(feedbackDef.fields)

// stub: replace with your API (POST /feedback)
const api = {
  async send(values: Feedback): Promise<void> {
    console.log("sent", values)
  },
}

export function OneQuestionAtATime() {
  const [step, setStep] = useState(0)
  const node = questions[step]
  const last = step >= questions.length - 1
  return (
    <AutoFormProvider<Feedback> def={feedbackDef} defaultValues={defaultValues} onSubmit={api.send}>
      <p className="text-[12px] text-muted-foreground tabular-nums">
        Question {step + 1} of {questions.length}
      </p>
      {/* AutoQuestion renders one field node of the definition (its rules and widget included) */}
      {node ? <AutoQuestion key={node.name} node={node} /> : null}
      <div className="flex gap-2">
        <button type="button" disabled={step < 1} onClick={() => setStep(step - 1)} className={buttonVariants({ size: "sm", variant: "outline" })}>
          Back
        </button>
        {last ? (
          <Form.Submit className={buttonVariants({ size: "sm" })}>Send</Form.Submit>
        ) : (
          <button type="button" onClick={() => setStep(step + 1)} className={buttonVariants({ size: "sm" })}>
            Next
          </button>
        )}
      </div>
    </AutoFormProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>a(()=>import(`./auto-question-CoyEtKkP.js`),[]));var J={type:``,values:{}},Y={types:new Map([[`bucket`,[{name:`bucket`,label:`Bucket`,help:`Lower-case letters, digits and dashes.`,type:`text`,required:!0,pattern:[`^[a-z0-9-]+$`,`Use lower-case letters, digits and dashes`]},{name:`region`,label:`Region`,type:`select`,choices:[`eu-west`,`us-east`],required:!0},{name:`key`,label:`Access key`,type:`secret`,required:!0}]],[`folder`,[{name:`path`,label:`Folder`,help:`A folder on this machine that already exists.`,type:`text`,required:!0}]]]),async create(e){console.log(`created`,e)}};function X(e){return f()(({f:t,v:n})=>({fields:e.map(e=>{let r={label:e.label,description:e.help,required:e.required,rules:e.pattern?[n.pattern(e.pattern[0],e.pattern[1])]:void 0};return e.type===`select`?t.select(e.name,{...r,options:(e.choices??[]).map(e=>({value:e,label:e}))}):e.type===`secret`?t.secret(e.name,{...r,props:{pasteButton:!0}}):t.text(e.name,r)})}))}function Z(){let e=u(`type`),t=Y.types.get(e);return t?(0,D.jsx)(_,{def:X(t),scope:`values`}):(0,D.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`Choose a type first.`})}function Q(){return(0,D.jsx)(p,{form:d({defaultValues:J}),onSubmit:Y.create,children:(0,D.jsxs)(b,{progress:(0,D.jsx)(x,{}),nav:(0,D.jsx)(S,{}),children:[(0,D.jsx)(b.Step,{id:`type`,label:`Type`,children:(0,D.jsx)(C,{name:`type`,label:`Type of storage`,required:!0,columns:2,options:[{value:`bucket`,label:`Cloud bucket`,description:`A bucket in your cloud project.`,icon:(0,D.jsx)(t,{})},{value:`folder`,label:`Folder on this machine`,description:`For development only.`,icon:(0,D.jsx)(r,{})}]})}),(0,D.jsx)(b.Step,{id:`details`,label:`Details`,children:(0,D.jsx)(Z,{})})]})})}var $=`import { Cloud, Folder } from "lucide-react"
import { defineForm } from "@kitora/form/core"
import { AutoFields } from "@kitora/form/auto"
import { RadioCardsField, WizardNav, WizardProgress } from "@kitora/form/fields"
import { Form, useForm, useValue, Wizard } from "@kitora/form/react"

type Storage = { type: string; values: Record<string, unknown> }

const defaultValues: Storage = { type: "", values: {} }

// What a server says about each type (name, label, help, type, required, pattern with its message, choices). A new
// type on the server needs no change here: the definition is built from it at run time.
type Described = { name: string; label: string; help?: string; type: "text" | "secret" | "select"; required?: boolean; pattern?: [string, string]; choices?: string[] }

// stub: replace with your API (GET /storage-types)
const api = {
  types: new Map<string, Described[]>([
    [
      "bucket",
      [
        { name: "bucket", label: "Bucket", help: "Lower-case letters, digits and dashes.", type: "text", required: true, pattern: ["^[a-z0-9-]+$", "Use lower-case letters, digits and dashes"] },
        { name: "region", label: "Region", type: "select", choices: ["eu-west", "us-east"], required: true },
        { name: "key", label: "Access key", type: "secret", required: true },
      ],
    ],
    ["folder", [{ name: "path", label: "Folder", help: "A folder on this machine that already exists.", type: "text", required: true }]],
  ]),
  async create(values: Storage): Promise<void> {
    console.log("created", values)
  },
}

/** A run-time definition from the server's description of one type. */
function definitionOf(fields: readonly Described[]) {
  return defineForm<Record<string, unknown>>()(({ f, v }) => ({
    fields: fields.map((d) => {
      const common = { label: d.label, description: d.help, required: d.required, rules: d.pattern ? [v.pattern(d.pattern[0], d.pattern[1])] : undefined }
      if (d.type === "select") return f.select(d.name, { ...common, options: (d.choices ?? []).map((c) => ({ value: c, label: c })) })
      // a secret that is not a login password: masked, left alone by password managers, with a paste button
      if (d.type === "secret") return f.secret(d.name, { ...common, props: { pasteButton: true } })
      return f.text(d.name, common)
    }),
  }))
}

/** Step 2: the chosen type's own fields, drawn by the widget registry under \`values\` of the wizard's one form. */
function TypeFields() {
  const type = useValue<string>("type")
  const described = api.types.get(type)
  if (!described) return <p className="text-[13px] text-muted-foreground">Choose a type first.</p>
  return <AutoFields def={definitionOf(described)} scope="values" />
}

export function AutoFieldsInWizard() {
  const form = useForm<Storage>({ defaultValues })
  return (
    <Form form={form} onSubmit={api.create}>
      <Wizard progress={<WizardProgress />} nav={<WizardNav />}>
        <Wizard.Step id="type" label="Type">
          <RadioCardsField
            name="type"
            label="Type of storage"
            required
            columns={2}
            options={[
              { value: "bucket", label: "Cloud bucket", description: "A bucket in your cloud project.", icon: <Cloud /> },
              { value: "folder", label: "Folder on this machine", description: "For development only.", icon: <Folder /> },
            ]}
          />
        </Wizard.Step>
        {/* Next validates these fields like any other; choosing another type replaces them and clears the old values */}
        <Wizard.Step id="details" label="Details">
          <TypeFields />
        </Wizard.Step>
      </Wizard>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>a(()=>import(`./wizard-step-QX5M9jnu.js`),[]));function te(){return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(n,{title:`AutoForm (definition-driven)`,children:[`Describe the form as data → get a styled, validated, isolated form. The model definition (`,(0,D.jsx)(`code`,{children:`defineForm`}),`) is the serializable model JSX also compiles to; a JSON Schema maps to the same definition through `,(0,D.jsx)(`code`,{children:`fromJSONSchema`}),`. (The older field manifest still works through `,(0,D.jsx)(`code`,{children:`fromManifest`}),`, deprecated.) Two recipes:`]}),(0,D.jsx)(T,{n:1,title:`From a definition`,blurb:`defineForm → <AutoForm def>: rules, a conditional block, and the definition's JSON beside it. Pick Team to reveal the company fields.`,code:M,children:(0,D.jsx)(j,{})}),(0,D.jsx)(T,{n:2,title:`From a JSON Schema`,blurb:`A backend's JSON Schema (+ a uiSchema widget hint) mapped by fromJSONSchema; its constraints become field rules.`,code:I,children:(0,D.jsx)(F,{})}),(0,D.jsx)(T,{n:3,title:`Your own layout with AutoField`,blurb:`AutoFormProvider holds the definition; AutoField places each generated field in a FormGrid, and Cell makes a field span both columns.`,code:V,children:(0,D.jsx)(B,{})}),(0,D.jsx)(T,{n:4,title:`One question per screen with AutoQuestion`,blurb:`flowQuestions lists the definition's fields; AutoQuestion renders one at a time with your own Back / Next buttons.`,code:q,children:(0,D.jsx)(K,{})}),(0,D.jsx)(T,{n:5,title:`Auto fields inside a wizard step`,blurb:`AutoFields draws a definition built at run time (from a server's description of the chosen type) inside the wizard's own form, under a scope: Next validates its fields, and choosing another type replaces them and clears the old values.`,code:$,children:(0,D.jsx)(Q,{})})]})}export{te as component};