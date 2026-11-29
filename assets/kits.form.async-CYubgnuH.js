import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-Dgh1PVcV.js";import{Gc as n,Oc as r,Vc as i,yi as a}from"./index-8cM3uV-9.js";import{S as o,n as s,q as c}from"./messages-DdgfXVNz.js";import{I as l,M as u,X as d,c as f,h as p}from"./field-config-Du0LbVPC.js";import{a as m,r as h}from"./fields-5MdMUL4A.js";import{r as g}from"./auto-form-COnuj_Dk.js";import{m as _,p as v}from"./field-options-BTHSXXa_.js";import{t as y}from"./async-select-CnOIKlKc.js";import{t as b}from"./async-multi-select-dnq5D7ZF.js";import{i as x,r as ee,t as S}from"./demo-fixtures-DBZjIwRk.js";import{t as C}from"./example-BQFiRdjo.js";import"./demos-DTkegO5j.js";var w=e(n(),1),T=i(),E=`
`,D=e=>e==null||e===``;function te(e,t,n=250){let r=o(),i=s(),a=l(t=>JSON.stringify(e.map(e=>t.getValue(e)??null))),[c,u]=(0,w.useState)({status:`idle`}),d=(0,w.useRef)(t);(0,w.useEffect)(()=>{d.current=t});let f=e.join(E);return(0,w.useEffect)(()=>{let e=f===``?[]:f.split(E),t=Object.fromEntries(e.map(e=>[e,r.getValue(e)]));if(e.some(e=>D(t[e]))){u({status:`idle`});return}let a=new AbortController;u(e=>({status:`loading`,value:e.value}));let o=setTimeout(()=>{d.current(t,{signal:a.signal}).then(e=>{a.signal.aborted||u({status:`ready`,value:e})},e=>{a.signal.aborted||u({status:`error`,error:e instanceof Error?e.message:i.t(`display.loadFailed`)})})},n);return()=>{clearTimeout(o),a.abort()}},[a,f,r,n,i]),c}function O({label:e,deps:t,load:n,render:r,empty:i,debounceMs:o,className:c,...l}){let u=s(),d=te(t,n,o),f=d.status===`idle`?i:d.status===`loading`?u.t(`picker.loading`):d.status===`error`||d.value===void 0?null:r?r(d.value):String(d.value);return(0,T.jsxs)(`div`,{className:a(`flex flex-col gap-1 text-[13px]`,c),"data-async-display":d.status,children:[e?(0,T.jsx)(v,{name:t.join(`,`),label:e,className:`font-medium`,..._(l)}):null,(0,T.jsx)(`output`,{"aria-live":`polite`,"aria-busy":d.status===`loading`||void 0,className:a(d.status===`loading`&&`text-muted-foreground`),children:f}),d.status===`error`?(0,T.jsx)(`small`,{role:`alert`,className:`text-xs text-destructive`,children:d.error}):null]})}var ne={country:`US`,state:``};function re(){return(0,T.jsxs)(f,{form:u({defaultValues:ne}),children:[(0,T.jsx)(h,{name:`country`,label:`Country`,options:S}),(0,T.jsx)(y,{name:`state`,label:`State / region`,dependsOn:[`country`],loadOptions:x})]})}var k=`import { AsyncSelectField, SelectField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import { COUNTRIES, loadStates } from "@/kit/form/demo-fixtures"

// the gallery's mock server: country list, and a state loader that waits like a network call,
// filters by the typed query and honours the abort signal

type Address = { country: string; state: string }

const defaultValues: Address = { country: "US", state: "" }

export function AddressForm() {
  const form = useForm<Address>({ defaultValues })
  return (
    <Form form={form}>
      <SelectField name="country" label="Country" options={COUNTRIES} />
      <AsyncSelectField
        name="state"
        label="State / region"
        // 'country' is the sibling field above: changing it reloads this list and clears the stale state
        dependsOn={["country"]}
        // gets { parent: the current country, query, signal }; a newer load aborts this one
        loadOptions={loadStates}
      />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>r(()=>import(`./dependent-KfsyitwD.js`),[]));var A={country:`US`,state:``,city:``};function j(){return(0,T.jsxs)(f,{form:u({defaultValues:A}),children:[(0,T.jsx)(h,{name:`country`,label:`Country`,options:S}),(0,T.jsx)(y,{name:`state`,label:`State`,dependsOn:[`country`],loadOptions:x}),(0,T.jsx)(y,{name:`city`,label:`City`,dependsOn:[`state`],loadOptions:ee})]})}var M=`import { AsyncSelectField, SelectField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import { COUNTRIES, loadCities, loadStates } from "@/kit/form/demo-fixtures"

// the gallery's mock server: country list, and state / city loaders ({ parent, query, signal } → options)

type Place = { country: string; state: string; city: string }

const defaultValues: Place = { country: "US", state: "", city: "" }

export function PlaceForm() {
  const form = useForm<Place>({ defaultValues })
  return (
    <Form form={form}>
      <SelectField name="country" label="Country" options={COUNTRIES} />
      {/* 'country' is the sibling field above */}
      <AsyncSelectField name="state" label="State" dependsOn={["country"]} loadOptions={loadStates} />
      {/* 'state' is the sibling field above */}
      <AsyncSelectField name="city" label="City" dependsOn={["state"]} loadOptions={loadCities} />
      {/* each level clears + reloads everything beneath it (kernel async-resource cap K8) */}
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>r(()=>import(`./chain-DkddgZKZ.js`),[]));var N={person:``},P=[{id:`u1`,name:`Ada Lovelace`},{id:`u2`,name:`Alan Turing`},{id:`u3`,name:`Grace Hopper`}],F={async search(e){return P.filter(t=>t.name.toLowerCase().includes(e.toLowerCase()))}};function I(){return(0,T.jsx)(f,{form:u({defaultValues:N}),children:(0,T.jsx)(y,{name:`person`,label:`Find a person`,loadOptions:async({query:e,signal:t})=>{if(!e.trim())return[];let n=await F.search(e);return t.aborted?[]:n.map(e=>({value:e.id,label:e.name}))}})})}var L=`import { AsyncSelectField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Assignee = { person: string }
type Person = { id: string; name: string }

const defaultValues: Assignee = { person: "" }

// stub: replace with your API (GET /people?q=…)
const PEOPLE: Person[] = [{ id: "u1", name: "Ada Lovelace" }, { id: "u2", name: "Alan Turing" }, { id: "u3", name: "Grace Hopper" }]
const api = {
  async search(query: string): Promise<Person[]> {
    return PEOPLE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
  },
}

export function AssigneeForm() {
  const form = useForm<Assignee>({ defaultValues })
  return (
    <Form form={form}>
      <AsyncSelectField
        name="person"
        label="Find a person"
        loadOptions={async ({ query, signal }) => {
          if (!query.trim()) return []
          const res = await api.search(query) // debounced by the field
          if (signal.aborted) return []       // the last keystroke wins
          return res.map((p) => ({ value: p.id, label: p.name }))
        }}
      />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>r(()=>import(`./search--oOJOVJT.js`),[]));var R={actionId:`a-999`,secondaryIds:[`a-101`,`a-998`]},z={async actions(){return[{id:`a-101`,name:`Purchase`},{id:`a-102`,name:`Add to cart`}]}};function B(){let e=u({defaultValues:R});return(0,T.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,T.jsxs)(f,{form:e,children:[(0,T.jsx)(y,{name:`actionId`,label:`Conversion action`,loadOptions:async()=>(await z.actions()).map(e=>({value:e.id,label:e.name})),onStale:{set:`0`}}),(0,T.jsx)(b,{name:`secondaryIds`,label:`Secondary actions`,loadOptions:async()=>({options:(await z.actions()).map(e=>({value:e.id,label:e.name}))}),onStale:`clear`})]}),(0,T.jsx)(V,{form:e})]})}function V({form:e}){let t=p(e,e=>e.serialize(),c);return(0,T.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,T.jsx)(`div`,{className:`border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium`,children:`Live payload`}),(0,T.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)})]})}var H=`import { AsyncMultiSelectField, AsyncSelectField } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"
import { deepEqual } from "@kitora/form/core"

type Goal = { actionId: string; secondaryIds: string[] }
type Action = { id: string; name: string }

// the saved ids may belong to an account that is no longer connected
const defaultValues: Goal = { actionId: "a-999", secondaryIds: ["a-101", "a-998"] }

// stub: replace with your API (GET /accounts/:id/actions)
const api = {
  async actions(): Promise<Action[]> {
    return [{ id: "a-101", name: "Purchase" }, { id: "a-102", name: "Add to cart" }]
  },
}

export function GoalForm() {
  const form = useForm<Goal>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form}>
        {/* after a successful, unsearched load without the saved id: write "0" (dirty); a failed load keeps it */}
        <AsyncSelectField
          name="actionId"
          label="Conversion action"
          loadOptions={async () => (await api.actions()).map((a) => ({ value: a.id, label: a.name }))}
          onStale={{ set: "0" }}
        />
        {/* the multi twin: "clear" drops only the ids the complete, unsearched list lacks */}
        <AsyncMultiSelectField
          name="secondaryIds"
          label="Secondary actions"
          loadOptions={async () => ({ options: (await api.actions()).map((a) => ({ value: a.id, label: a.name })) })}
          onStale="clear"
        />
      </Form>
      <Payload form={form} />
    </div>
  )
}

/** What the form would submit, live: a readout beside the form, not part of it. */
function Payload({ form }: { form: SnapshotSource & { serialize(): unknown } }) {
  const payload = useFormSnapshot(form, (s) => s.serialize(), deepEqual)
  return (
    <aside className="w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card">
      <div className="border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium">Live payload</div>
      <pre dir="ltr" tabIndex={0} className="max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed">
        {JSON.stringify(payload, null, 2)}
      </pre>
    </aside>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>r(()=>import(`./on-stale-ClVgJ9VA.js`),[]));var U={apiKey:``},W=350,G=[{value:`k_8f2a91`,label:`Production`},{value:`k_3c77d0`,label:`Staging`}],K={async keys(e,t){return await new Promise(e=>setTimeout(e,W)),t.aborted?[]:G.filter(t=>t.label.toLowerCase().includes(e.toLowerCase())).map(e=>({...e,hint:e.value}))},async generate(){await new Promise(e=>setTimeout(e,W));let e={value:`k_${Math.random().toString(16).slice(2,8)}`,label:`Generated ${G.length+1}`};return G.push(e),e}};function q(){let e=u({defaultValues:U});return(0,T.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,T.jsx)(f,{form:e,children:(0,T.jsx)(y,{name:`apiKey`,label:`API key`,loadOptions:({query:e,signal:t})=>K.keys(e,t),freeText:!0,action:{label:`Generate a key`,run:K.generate},placeholder:`Pick a key or paste one…`,required:!0})}),(0,T.jsx)(J,{form:e})]})}function J({form:e}){let{payload:t,dirty:n,status:r,issues:i}=p(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),c);return(0,T.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,T.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,T.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,T.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,T.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,T.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,T.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var Y=`import { deepEqual, type Issue, type SubmitStatus } from "@kitora/form/core"
import { AsyncSelectField, type ComboOption } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"

type Settings = { apiKey: string }

const defaultValues: Settings = { apiKey: "" }

// stub: replace with your API (GET /keys?q=…, POST /keys). 350 ms latency, like a real round trip.
const LATENCY_MS = 350
const KEYS = [
  { value: "k_8f2a91", label: "Production" },
  { value: "k_3c77d0", label: "Staging" },
]
const api = {
  async keys(query: string, signal: AbortSignal): Promise<ComboOption[]> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    if (signal.aborted) return []
    return KEYS.filter((k) => k.label.toLowerCase().includes(query.toLowerCase())).map((k) => ({ ...k, hint: k.value }))
  },
  async generate(): Promise<ComboOption> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    const key = { value: \`k_\${Math.random().toString(16).slice(2, 8)}\`, label: \`Generated \${KEYS.length + 1}\` }
    KEYS.push(key)
    return key
  },
}

export function SettingsForm() {
  const form = useForm<Settings>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form}>
        {/* pick (stores the id, shows the name), paste any text (stored as typed), or generate one */}
        <AsyncSelectField
          name="apiKey"
          label="API key"
          loadOptions={({ query, signal }) => api.keys(query, signal)}
          freeText
          action={{ label: "Generate a key", run: api.generate }} // selected, then the list is fetched again
          placeholder="Pick a key or paste one…"
          required
        />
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>r(()=>import(`./free-text-DgEw8T0Z.js`),[]));var X={bannerId:``},ie=350,ae=new Set([`cb-1001`,`cb-2002`]),oe={async snippet(e,t){if(await new Promise(e=>setTimeout(e,ie)),t.aborted)return``;if(!ae.has(e))throw Error(`No banner with id ${e}`);return`<script src="https://cdn.example.com/banner/${e}.js" async><\/script>`}};function se(){let e=u({defaultValues:X});return(0,T.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,T.jsxs)(f,{form:e,children:[(0,T.jsx)(m,{name:`bannerId`,label:`Banner id`,placeholder:`cb-1001`,description:`Try cb-1001, cb-2002 or anything else`}),(0,T.jsx)(O,{label:`Install snippet`,deps:[`bannerId`],load:(e,{signal:t})=>oe.snippet(String(e.bannerId),t),empty:`Enter a banner id`,render:e=>(0,T.jsx)(`code`,{className:`break-all text-xs`,children:e})})]}),(0,T.jsx)(ce,{form:e})]})}function ce({form:e}){let{payload:t,dirty:n,status:r,issues:i}=p(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),c);return(0,T.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,T.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,T.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,T.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,T.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,T.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,T.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var Z=`import { deepEqual, type Issue, type SubmitStatus } from "@kitora/form/core"
import { AsyncDisplayField, TextField, type DependentValues } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"

type Banner = { bannerId: string }

const defaultValues: Banner = { bannerId: "" }

// stub: replace with your API (GET /banners/:id/snippet). Banner ids the mock knows; any other id fails like a 404.
const LATENCY_MS = 350
const BANNERS = new Set(["cb-1001", "cb-2002"])
const api = {
  async snippet(id: string, signal: AbortSignal): Promise<string> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    if (signal.aborted) return ""
    if (!BANNERS.has(id)) throw new Error(\`No banner with id \${id}\`)
    return \`<script src="https://cdn.example.com/banner/\${id}.js" async><\/script>\`
  },
}

export function BannerForm() {
  const form = useForm<Banner>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form}>
        <TextField name="bannerId" label="Banner id" placeholder="cb-1001" description="Try cb-1001, cb-2002 or anything else" />
        {/* loads when bannerId changes (debounced, the stale load aborted); never part of the submitted values */}
        <AsyncDisplayField
          label="Install snippet"
          deps={["bannerId"]} // reads the sibling bannerId field
          load={(v: DependentValues, { signal }) => api.snippet(String(v.bannerId), signal)}
          empty="Enter a banner id"
          render={(code) => <code className="break-all text-xs">{code}</code>}
        />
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>r(()=>import(`./loaded-BSL3yDCu.js`),[]));var le=d()(({f:e})=>({fields:[e.text(`bannerId`,{label:`Banner id`,placeholder:`cb-1001`,description:`Try cb-1001, cb-2002 or anything else`}),e.display(`snippet`,{label:`Install snippet`,value:{resource:`bannerSnippet`,deps:[`bannerId`]}})]})),ue=350,Q=new Set([`cb-1001`,`cb-2002`]),de={async snippet(e,t){if(await new Promise(e=>setTimeout(e,ue)),t.aborted)return``;if(!Q.has(e))throw Error(`No banner with id ${e}`);return`<script src="https://cdn.example.com/banner/${e}.js" async><\/script>`}},fe=async({deps:e,signal:t})=>({value:await de.snippet(String(e[0]),t)});function pe(){let[e,t]=(0,w.useState)(null);return(0,T.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,T.jsx)(g,{def:le,defaultValues:{bannerId:``},loaders:{bannerSnippet:fe},onStore:t,hideSubmit:!0}),e?(0,T.jsx)(me,{form:e}):(0,T.jsx)(`div`,{})]})}function me({form:e}){let{payload:t,dirty:n,status:r,issues:i}=p(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),c);return(0,T.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,T.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,T.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,T.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,T.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,T.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,T.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var $=`import { deepEqual, type Issue, type SubmitStatus, defineForm, type FormStore, type ModelLoader } from "@kitora/form/core"
import { useState } from "react"
import { AutoForm } from "@kitora/form/auto"
import { type SnapshotSource, useFormSnapshot } from "@kitora/form/react"

type Banner = { bannerId: string; snippet?: string }

// the display's value is LOADED from the sibling bannerId by a named loader: never in the values, never sent
const def = defineForm<Banner>()(({ f }) => ({
  fields: [
    f.text("bannerId", { label: "Banner id", placeholder: "cb-1001", description: "Try cb-1001, cb-2002 or anything else" }),
    // deps names the sibling field the loader reads
    f.display("snippet", { label: "Install snippet", value: { resource: "bannerSnippet", deps: ["bannerId"] } }),
  ],
}))

// stub: replace with your API (GET /banners/:id/snippet); an empty bannerId never reaches it. Unknown ids fail like a 404.
const LATENCY_MS = 350
const BANNERS = new Set(["cb-1001", "cb-2002"])
const api = {
  async snippet(id: string, signal: AbortSignal): Promise<string> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    if (signal.aborted) return ""
    if (!BANNERS.has(id)) throw new Error(\`No banner with id \${id}\`)
    return \`<script src="https://cdn.example.com/banner/\${id}.js" async><\/script>\`
  },
}
/** The named loader the model's \`value: { resource: "bannerSnippet" }\` runs (a JSON model names it; code supplies it). */
const bannerSnippet: ModelLoader = async ({ deps, signal }) => ({ value: await api.snippet(String(deps[0]), signal) })

export function BannerForm() {
  const [store, setStore] = useState<FormStore<Banner> | null>(null)
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <AutoForm<Banner> def={def} defaultValues={{ bannerId: "" }} loaders={{ bannerSnippet }} onStore={setStore} hideSubmit />
      {store ? <Payload form={store} /> : <div />}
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>r(()=>import(`./model-loaded-DJ7xfv0x.js`),[]));function he(){return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(t,{title:`Async / dependent select (K8)`,children:`Server-loaded options with debounce, race-cancellation, cache-by-key, and clear-downstream — all from the kernel's async-resource capability. Three recipes:`}),(0,T.jsx)(C,{n:1,title:`Dependent select`,blurb:`State options load from a (mock) server keyed on country; switching country reloads + clears the stale state.`,code:k,children:(0,T.jsx)(re,{})}),(0,T.jsx)(C,{n:2,title:`Three-level chain`,blurb:`country → state → city — each level cascades, clearing and reloading everything beneath it.`,code:M,children:(0,T.jsx)(j,{})}),(0,T.jsx)(C,{n:3,title:`Debounced server search`,blurb:`A free-text search select with no parent — type to query; the field debounces and the last keystroke wins.`,code:L,children:(0,T.jsx)(I,{})}),(0,T.jsx)(C,{n:4,title:`Saved value no longer offered`,blurb:`onStale writes a sentinel (or clears) once a settled list lacks the saved id; a failed load or a search never does. The multi select drops only the missing id. The payload shows 0, [a-101] and dirty.`,code:H,children:(0,T.jsx)(B,{})}),(0,T.jsx)(C,{n:5,title:`Pick, paste or generate`,blurb:`freeText stores typed text as the value (an exact name stores that key's id); the action creates a key, selects it and refetches the list.`,code:Y,children:(0,T.jsx)(q,{})}),(0,T.jsx)(C,{n:6,title:`Value loaded from a field`,blurb:`AsyncDisplayField loads a read-only value keyed by other fields: loading, error and value states; the payload never carries it.`,code:Z,children:(0,T.jsx)(se,{})}),(0,T.jsx)(C,{n:7,title:`Value loaded from a field, in the model`,blurb:`f.display with value: { resource, deps } — the same loaded value from a serializable definition: AutoForm shows loading, error and value; the payload never carries it.`,code:$,children:(0,T.jsx)(pe,{})})]})}export{he as component};