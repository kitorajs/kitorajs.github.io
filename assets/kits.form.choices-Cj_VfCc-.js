import{t as e}from"./chart-column-DVBw38uc.js";import{s as t}from"./kit-docs-CDnWDvg8.js";import{t as n}from"./search-CvyzVgX8.js";import{t as r}from"./shopping-bag-Czk2GXnm.js";import{t as i}from"./shopping-cart-CSYoaNtM.js";import{t as a}from"./target-ZqJbib4T.js";import{t as o}from"./users-CqcenVnB.js";import{t as s}from"./video-rKNc8_nf.js";import{t as ee}from"./webhook-DLtS1prj.js";import{Qc as c,qi as l,zc as u}from"./index-DU0w7Kkl.js";import{U as d}from"./messages-BxB7aY2y.js";import{T as f,r as p,u as m}from"./components-DNE10GgY.js";import{t as h}from"./fields-extra-CZKnh5Vo.js";import{a as g,i as _,n as v,r as y,t as b}from"./choice-CRoEXeUj.js";import{t as x}from"./stepper-BsYawlH0.js";import{t as S}from"./async-multi-select-DPcWOVNn.js";import{t as C}from"./example-D0Q6_6Nz.js";import{n as w,s as T}from"./demos-Cz_b61pH.js";var E=l(`megaphone`,[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]),D=l(`store`,[[`path`,{d:`M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5`,key:`slp6dd`}],[`path`,{d:`M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244`,key:`o0xfot`}],[`path`,{d:`M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05`,key:`wn3emo`}]]),O=l(`trending-up`,[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]),k=l(`warehouse`,[[`path`,{d:`M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11`,key:`pb2vm6`}],[`path`,{d:`M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z`,key:`doq5xv`}],[`path`,{d:`M6 13h12`,key:`yf64js`}],[`path`,{d:`M6 17h12`,key:`1jwigz`}]]),A=c(),j={languages:[`typescript`],channels:[`email`],plan:`pro`,addons:[`backups`],billing:`monthly`,seats:3,reviewers:[]},M=[`TypeScript`,`Go`,`Rust`,`Python`,`Kotlin`,`Swift`,`Elixir`,`Zig`,`OCaml`,`Haskell`].map(e=>({value:e.toLowerCase(),label:e})),N=[{value:`email`,label:`Email`,description:`A digest once a day`},{value:`sms`,label:`SMS`,description:`Only urgent alerts`},{value:`push`,label:`Push`,description:`On every device you are signed in on`}],P=[{value:`backups`,label:`Daily backups`,description:`Thirty days of restore points`,meta:`+$4`},{value:`domains`,label:`Custom domains`,description:`Serve from your own hostname`,meta:`+$2`},{value:`priority`,label:`Priority support`,description:`A reply within four business hours`,meta:`+$15`}],F=[{value:`hobby`,label:`Hobby`,description:`1 project, community support`,meta:`$0`},{value:`pro`,label:`Pro`,description:`Unlimited projects, email support`,meta:`$12/mo`},{value:`team`,label:`Team`,description:`SSO, audit log, priority support`,meta:`$49/mo`}],I=[{value:`monthly`,label:`Monthly`},{value:`yearly`,label:`Yearly`}],L=[`Ada Lovelace`,`Grace Hopper`,`Linus Torvalds`,`Barbara Liskov`,`Ken Thompson`,`Margaret Hamilton`,`Donald Knuth`,`Frances Allen`,`Edsger Dijkstra`].map((e,t)=>({value:`u${t+1}`,label:e})),R=4,z=150,B={async people({query:e,page:t,signal:n}){if(await new Promise(e=>setTimeout(e,z)),n.aborted)return{options:[],hasMore:!1};let r=L.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()));return{options:r.slice(t*R,(t+1)*R),hasMore:r.length>(t+1)*R}},async createPeople(e){return await new Promise(e=>setTimeout(e,z)),e.split(`,`).map(e=>e.trim()).filter(e=>e!==``).map(e=>{let t=L.find(t=>t.label.toLowerCase()===e.toLowerCase());if(t)return t;let n={value:`u${L.length+1}`,label:e};return L.push(n),n})}};function V(){let e=f({defaultValues:j});return(0,A.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,A.jsxs)(p,{form:e,layout:`none`,className:`flex flex-col gap-4`,children:[(0,A.jsx)(y,{name:`languages`,label:`Languages`,options:M,max:4,description:`Up to four; long lists get a filter and select-all`}),` `,(0,A.jsx)(v,{name:`channels`,label:`Notify me by`,options:N,min:1,other:{name:`channelsOther`,label:`Something else`}}),(0,A.jsx)(_,{name:`plan`,label:`Plan`,options:F}),` `,(0,A.jsx)(b,{name:`addons`,label:`Add-ons`,options:P}),` `,(0,A.jsx)(g,{name:`billing`,label:`Billing`,options:I}),` `,(0,A.jsx)(x,{name:`seats`,label:`Seats`,min:1,max:50}),` `,(0,A.jsx)(S,{name:`reviewers`,label:`Reviewers`,loadOptions:B.people,onCreate:B.createPeople,description:`Server search with paging; type a new name to create it, or several separated by commas`})]}),(0,A.jsx)(H,{form:e})]})}function H({form:e}){let{payload:t,dirty:n,status:r,issues:i}=m(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),d);return(0,A.jsxs)(`aside`,{className:`w-full min-w-0 self-start overflow-hidden rounded-lg border bg-card`,children:[(0,A.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,A.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,A.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,A.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,A.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,A.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var U=`import { deepEqual, type Issue, type SubmitStatus } from "@kitora/form/core"
import { AsyncMultiSelectField, CheckboxCardsField, CheckboxGroupField, MultiSelectField, RadioCardsField, SegmentedField, NumberStepperField, type RemoteOption } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"

type Profile = { languages: string[]; channels: string[]; channelsOther?: string; plan: string; addons: string[]; billing: string; seats?: number; reviewers: string[] }

const defaultValues: Profile = { languages: ["typescript"], channels: ["email"], plan: "pro", addons: ["backups"], billing: "monthly", seats: 3, reviewers: [] }
const LANGUAGES = ["TypeScript", "Go", "Rust", "Python", "Kotlin", "Swift", "Elixir", "Zig", "OCaml", "Haskell"].map((l) => ({ value: l.toLowerCase(), label: l }))
const CHANNELS = [
  { value: "email", label: "Email", description: "A digest once a day" },
  { value: "sms", label: "SMS", description: "Only urgent alerts" },
  { value: "push", label: "Push", description: "On every device you are signed in on" },
]
const ADD_ONS = [
  { value: "backups", label: "Daily backups", description: "Thirty days of restore points", meta: "+$4" },
  { value: "domains", label: "Custom domains", description: "Serve from your own hostname", meta: "+$2" },
  { value: "priority", label: "Priority support", description: "A reply within four business hours", meta: "+$15" },
]
const PLANS = [
  { value: "hobby", label: "Hobby", description: "1 project, community support", meta: "$0" },
  { value: "pro", label: "Pro", description: "Unlimited projects, email support", meta: "$12/mo" },
  { value: "team", label: "Team", description: "SSO, audit log, priority support", meta: "$49/mo" },
]
const BILLING = [{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }]

// stub: replace with your API (GET /people?q=…&page=…, POST /people). Pages of 4, 150 ms latency.
const DIRECTORY: RemoteOption[] = ["Ada Lovelace", "Grace Hopper", "Linus Torvalds", "Barbara Liskov", "Ken Thompson", "Margaret Hamilton", "Donald Knuth", "Frances Allen", "Edsger Dijkstra"].map((name, i) => ({ value: \`u\${i + 1}\`, label: name }))
const PAGE_SIZE = 4
const LATENCY_MS = 150
const api = {
  async people({ query, page, signal }: { query: string; page: number; signal: AbortSignal }): Promise<{ options: RemoteOption[]; hasMore: boolean }> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    if (signal.aborted) return { options: [], hasMore: false }
    const hits = DIRECTORY.filter((p) => p.label.toLowerCase().includes(query.toLowerCase()))
    return { options: hits.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE), hasMore: hits.length > (page + 1) * PAGE_SIZE }
  },
  // "Hedy, Alan" creates both; an existing name is reused, not duplicated
  async createPeople(text: string): Promise<RemoteOption[]> {
    await new Promise((r) => setTimeout(r, LATENCY_MS))
    const names = text.split(",").map((p) => p.trim()).filter((p) => p !== "")
    return names.map((label) => {
      const found = DIRECTORY.find((p) => p.label.toLowerCase() === label.toLowerCase())
      if (found) return found
      const created = { value: \`u\${DIRECTORY.length + 1}\`, label }
      DIRECTORY.push(created)
      return created
    })
  },
}

export function ProfileForm() {
  const form = useForm<Profile>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <Form form={form} layout="none" className="flex flex-col gap-4">
        <MultiSelectField name="languages" label="Languages" options={LANGUAGES} max={4} description="Up to four; long lists get a filter and select-all" /> {/* string[] */}
        {/* string[]; "Something else" writes the text to channelsOther */}
        <CheckboxGroupField name="channels" label="Notify me by" options={CHANNELS} min={1} other={{ name: "channelsOther", label: "Something else" }} />
        <RadioCardsField name="plan" label="Plan" options={PLANS} /> {/* "pro" */}
        <CheckboxCardsField name="addons" label="Add-ons" options={ADD_ONS} /> {/* string[] */}
        <SegmentedField name="billing" label="Billing" options={BILLING} /> {/* "monthly" */}
        <NumberStepperField name="seats" label="Seats" min={1} max={50} /> {/* 3 */}
        <AsyncMultiSelectField
          name="reviewers"
          label="Reviewers"
          loadOptions={api.people} // { options, hasMore }: paged server search
          onCreate={api.createPeople} // type new names (comma-separated) to create them; stores string[] of ids
          description="Server search with paging; type a new name to create it, or several separated by commas"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(U,()=>u(()=>import(`./choices-Vw2tMP0-.js`),[]));var W={type:``,events:[]},G=[{group:`Advertising`,value:`search-ads`,label:`Search ads`,description:`Spend and clicks per campaign.`,meta:`Acme Ads`,icon:(0,A.jsx)(n,{})},{group:`Advertising`,value:`social-ads`,label:`Social ads`,description:`Reach and cost per audience.`,meta:`Widgets Social`,icon:(0,A.jsx)(E,{})},{group:`Advertising`,value:`video-ads`,label:`Video ads`,description:`Views and completion rates.`,meta:`Demo Video`,icon:(0,A.jsx)(s,{})},{group:`Advertising`,value:`retargeting`,label:`Retargeting`,description:`Audiences built from site visits.`,meta:`Acme Ads`,icon:(0,A.jsx)(a,{})},{group:`Analytics`,value:`web-analytics`,label:`Web analytics`,description:`Sessions, pages and goals.`,meta:`Acme Analytics`,icon:(0,A.jsx)(e,{})},{group:`Analytics`,value:`product-analytics`,label:`Product analytics`,description:`Events and funnels from your app.`,meta:`Widgets Insight`,icon:(0,A.jsx)(O,{})},{group:`Analytics`,value:`crm`,label:`CRM`,description:`Contacts, deals and stages.`,meta:`Demo CRM`,icon:(0,A.jsx)(o,{})},{group:`Analytics`,value:`webhooks`,label:`Webhooks`,description:`Any JSON your tools post to a URL.`,meta:`Built in`,icon:(0,A.jsx)(ee,{}),help:{title:`Webhooks`,body:`You get an address to post to. Each post is kept as it arrived; fields are read from its JSON.`,links:[{label:`Webhook guide`,href:`https://example.com/docs/webhooks`}]}},{group:`Commerce`,value:`storefront`,label:`Storefront`,description:`Orders, refunds and products.`,meta:`Acme Shop`,icon:(0,A.jsx)(D,{})},{group:`Commerce`,value:`marketplace`,label:`Marketplace`,description:`Listings and payouts.`,meta:`Widgets Market`,icon:(0,A.jsx)(r,{})},{group:`Commerce`,value:`checkout`,label:`Checkout`,description:`Payments and abandoned carts.`,meta:`Demo Pay`,icon:(0,A.jsx)(i,{})},{group:`Commerce`,value:`inventory`,label:`Inventory`,description:`Stock levels per warehouse.`,meta:`Acme Stock`,icon:(0,A.jsx)(k,{})}],K=[{group:`Orders`,value:`order.created`,label:`Order created`},{group:`Orders`,value:`order.refunded`,label:`Order refunded`},{group:`Customers`,value:`customer.created`,label:`Customer created`},{group:`Customers`,value:`customer.deleted`,label:`Customer deleted`}],q={async create(e){console.log(`created`,e)}};function J(){return(0,A.jsxs)(p,{form:f({defaultValues:W}),onSubmit:q.create,children:[(0,A.jsx)(_,{name:`type`,label:`Type of integration`,options:G,columns:2,required:!0}),(0,A.jsx)(b,{name:`events`,label:`Events to send`,options:K,columns:2})]})}var Y=`import { BarChart3, Megaphone, Search, ShoppingBag, ShoppingCart, Store, Target, TrendingUp, Users, Video, Warehouse, Webhook } from "lucide-react"
import { CheckboxCardsField, RadioCardsField, type ChoiceOption } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Integration = { type: string; events: string[] }

const defaultValues: Integration = { type: "", events: [] }

// Twelve types in three groups: consecutive options of one \`group\` share a heading, and from eight options
// the filter box shows (as the multi-select's does); it matches the label, the description and the group. An option's
// \`help\` draws a "?" beside its card.
const TYPES: ChoiceOption[] = [
  { group: "Advertising", value: "search-ads", label: "Search ads", description: "Spend and clicks per campaign.", meta: "Acme Ads", icon: <Search /> },
  { group: "Advertising", value: "social-ads", label: "Social ads", description: "Reach and cost per audience.", meta: "Widgets Social", icon: <Megaphone /> },
  { group: "Advertising", value: "video-ads", label: "Video ads", description: "Views and completion rates.", meta: "Demo Video", icon: <Video /> },
  { group: "Advertising", value: "retargeting", label: "Retargeting", description: "Audiences built from site visits.", meta: "Acme Ads", icon: <Target /> },
  { group: "Analytics", value: "web-analytics", label: "Web analytics", description: "Sessions, pages and goals.", meta: "Acme Analytics", icon: <BarChart3 /> },
  { group: "Analytics", value: "product-analytics", label: "Product analytics", description: "Events and funnels from your app.", meta: "Widgets Insight", icon: <TrendingUp /> },
  { group: "Analytics", value: "crm", label: "CRM", description: "Contacts, deals and stages.", meta: "Demo CRM", icon: <Users /> },
  {
    group: "Analytics",
    value: "webhooks",
    label: "Webhooks",
    description: "Any JSON your tools post to a URL.",
    meta: "Built in",
    icon: <Webhook />,
    // the "?" sits beside the card, outside the radio: pressing it opens the help and does not pick the card
    help: { title: "Webhooks", body: "You get an address to post to. Each post is kept as it arrived; fields are read from its JSON.", links: [{ label: "Webhook guide", href: "https://example.com/docs/webhooks" }] },
  },
  { group: "Commerce", value: "storefront", label: "Storefront", description: "Orders, refunds and products.", meta: "Acme Shop", icon: <Store /> },
  { group: "Commerce", value: "marketplace", label: "Marketplace", description: "Listings and payouts.", meta: "Widgets Market", icon: <ShoppingBag /> },
  { group: "Commerce", value: "checkout", label: "Checkout", description: "Payments and abandoned carts.", meta: "Demo Pay", icon: <ShoppingCart /> },
  { group: "Commerce", value: "inventory", label: "Inventory", description: "Stock levels per warehouse.", meta: "Acme Stock", icon: <Warehouse /> },
]

const EVENTS: ChoiceOption[] = [
  { group: "Orders", value: "order.created", label: "Order created" },
  { group: "Orders", value: "order.refunded", label: "Order refunded" },
  { group: "Customers", value: "customer.created", label: "Customer created" },
  { group: "Customers", value: "customer.deleted", label: "Customer deleted" },
]

// stub: replace with your API (POST /integrations)
const api = {
  async create(values: Integration): Promise<void> {
    console.log("created", values)
  },
}

export function IntegrationCatalog() {
  const form = useForm<Integration>({ defaultValues })
  return (
    <Form form={form} onSubmit={api.create}>
      {/* one value; a chosen card stays shown while the filter would hide it, so the choice never vanishes */}
      <RadioCardsField name="type" label="Type of integration" options={TYPES} columns={2} required />
      {/* four options: no filter unless asked (searchable), the same groups */}
      <CheckboxCardsField name="events" label="Events to send" options={EVENTS} columns={2} />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>u(()=>import(`./catalog-Cz-E4slU.js`),[]));var X=[{value:`cpc`,label:`Paid search`,hint:`cpc`},{value:`email`,label:`Email`,hint:`email`},{value:`referral`,label:`Referral`,hint:`referral`}],Z=200;async function Q(){return await new Promise(e=>setTimeout(e,Z)),{value:`partner-${X.length+1}`,label:`Partner`}}function $(){let e=f({defaultValues:{medium:`email`,fallback:``}});return(0,A.jsxs)(T,{children:[(0,A.jsxs)(p,{form:e,children:[(0,A.jsx)(h,{name:`medium`,label:`Medium`,options:X,freeText:!0,description:`Pick one, or type your own; typing an exact name stores its key`}),(0,A.jsx)(h,{name:`fallback`,label:`Fallback medium`,options:X,action:{label:`Add medium`,run:Q},description:`The action creates an option and selects it`})]}),(0,A.jsx)(w,{store:e})]})}var te=`import { ComboboxField, type ComboOption } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Source = { medium: string; fallback: string }

const defaultValues: Source = { medium: "email", fallback: "" }
const MEDIUMS: ComboOption[] = [{ value: "cpc", label: "Paid search" }, { value: "email", label: "Email" }]

// stub: replace with your API (POST /mediums)
const api = {
  async addMedium(): Promise<ComboOption> {
    return { value: crypto.randomUUID(), label: "Partner" }
  },
}

export function SourceForm() {
  const form = useForm<Source>({ defaultValues })
  return (
    <Form form={form}>
      {/* typed text is the value ("social"); an exact label ("Email") stores that option's value ("email") */}
      <ComboboxField name="medium" label="Medium" options={MEDIUMS} freeText />
      {/* the action's resolved option is selected; an action implies the free-text mode */}
      <ComboboxField name="fallback" label="Fallback medium" options={MEDIUMS} action={{ label: "Add medium", run: api.addMedium }} />
    </Form>
  )
}`;function ne(){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(t,{title:`Choice fields`,children:[`Multi-value and rich single-value pickers. Lists store `,(0,A.jsx)(`code`,{children:`string[]`}),` in option order and post as indexed keys; every control is keyboard operable (listbox and radio-group patterns) and labelled by its legend or label.`]}),(0,A.jsx)(C,{n:1,title:`Profile preferences`,blurb:`Multi-select with a limit, checkbox group with Other, radio cards and checkbox cards (ui ChoiceCard), segmented, stepper, async multi-select that creates one or several (comma-separated).`,code:U,children:(0,A.jsx)(V,{})}),(0,A.jsx)(C,{n:2,title:`Pick or type`,blurb:`ComboboxField freeText over a static list: typed text is the value unless it matches an option's name exactly; an action adds an option and selects it.`,code:te,children:(0,A.jsx)($,{})}),(0,A.jsx)(C,{n:3,title:`Grouped cards with a filter`,blurb:"An option's `group` puts consecutive cards under a heading (one radio group for the keys); from eight options a filter box matches label, description and group, with a clear button and a no-match line. A chosen card stays shown while the filter would hide it. An option's `help` (Webhooks) draws a help button beside its card, outside the radio.",code:Y,children:(0,A.jsx)(J,{})})]})}export{ne as component};