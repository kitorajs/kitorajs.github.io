import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-DAOjTKRV.js";import{En as n,Kc as r,Nc as i,Xc as a,li as o}from"./index-CHmuHawV.js";import{f as s}from"./field-options-DEAKDgnx.js";import{$ as c,Q as l,U as u,t as d}from"./messages-BKcJ4t7R.js";import{T as f,r as p,u as m}from"./components-BE1ZxIrL.js";import{t as h}from"./field-config-DC1gjXyp.js";import{a as g}from"./fields-QojnKFho.js";import{t as _}from"./segmented-control-BUDMV96X.js";import{i as v,r as y,t as b}from"./composites-DZb0dj11.js";import{a as x,n as S,r as C}from"./fields-extra-B2MucAat.js";import{t as w}from"./date-DwKQB-kz.js";import{t as T}from"./stepper-Dr522CqX.js";import{t as E}from"./field-array-Bwgwpmse.js";import{o as D}from"./demo-fixtures-aQlvGICj.js";import{n as O,t as k}from"./model-texts-BHL2Wx_Q.js";import{t as A}from"./example-11SmEooN.js";import"./demos-C_iNGQ6N.js";var j=r(),M={name:``,code:`a`,delivery:null,items:[{sku:``,qty:1}]};function N({locale:e}){return(0,j.jsxs)(p,{form:f({defaultValues:M,messages:c(l[e])}),onSubmit:D,children:[(0,j.jsx)(`div`,{className:`text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:e}),(0,j.jsx)(g,{name:`name`,label:`Name`,required:!0}),(0,j.jsx)(g,{name:`code`,label:`Code`,minLength:3,maxLength:8,counter:!0}),(0,j.jsx)(w,{name:`delivery`,label:`Delivery`}),(0,j.jsxs)(E,{name:`items`,label:`Items`,rowLabel:e===`de`?`Artikel`:`Item`,min:1,max:3,layout:`table`,children:[(0,j.jsx)(g,{name:`.sku`,label:`SKU`}),(0,j.jsx)(T,{name:`.qty`,label:`Qty`}),(0,j.jsx)(E.RowActions,{move:!0,remove:!0})]}),(0,j.jsx)(E.Add,{to:`items`}),(0,j.jsx)(p.Submit,{className:o({size:`sm`,className:`w-fit`})})]})}function P(){return(0,j.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 md:grid-cols-2`,children:[(0,j.jsx)(N,{locale:`en`}),(0,j.jsx)(N,{locale:`de`})]})}var F=`import { buttonVariants } from "@kitora/ui/button"
import { createTranslator, MESSAGE_BUNDLES, type BuiltinLocale } from "@kitora/form/core"
import { DateField, FieldArray, NumberStepperField, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import { mockSave } from "@/kit/form/demo-fixtures"

type Order = { name: string; code: string; delivery: string | null; items: Array<{ sku: string; qty: number }> }

const defaultValues: Order = { name: "", code: "a", delivery: null, items: [{ sku: "", qty: 1 }] }

/** One order form; every text the engine adds comes from the store's catalog (mockSave: replace with your API, POST /orders). */
function LocalizedOrder({ locale }: { locale: BuiltinLocale }) {
  // one translator per form: validation issues, Add/Remove, row labels, Submit, pickers
  const form = useForm<Order>({ defaultValues, messages: createTranslator(MESSAGE_BUNDLES[locale]) })
  return (
    <Form form={form} onSubmit={mockSave}>
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{locale}</div>
      <TextField name="name" label="Name" required />
      <TextField name="code" label="Code" minLength={3} maxLength={8} counter />
      <DateField name="delivery" label="Delivery" />
      {/* your own labels stay as written: only the engine's texts follow the locale */}
      <FieldArray name="items" label="Items" rowLabel={locale === "de" ? "Artikel" : "Item"} min={1} max={3} layout="table">
        <TextField name=".sku" label="SKU" />
        <NumberStepperField name=".qty" label="Qty" />
        <FieldArray.RowActions move remove />
      </FieldArray>
      <FieldArray.Add to="items" />
      <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })} />
    </Form>
  )
}

export function OrderForm() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <LocalizedOrder locale="en" />
      <LocalizedOrder locale="de" />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>i(()=>import(`./locale-CWbPfkJ9.js`),[]));var I={name:``};function ee(){return(0,j.jsxs)(p,{form:f({defaultValues:I}),onSubmit:D,className:`max-w-sm items-start`,children:[(0,j.jsx)(g,{name:`name`,label:`Name`,required:!0}),(0,j.jsx)(p.Submit,{className:o({size:`sm`,className:`w-fit`})})]})}function L(){return(0,j.jsx)(d,{translator:c(l.de),messages:{"form.submit":`Speichern`,required:`Pflichtfeld`},children:(0,j.jsx)(ee,{})})}var R=`import { buttonVariants } from "@kitora/ui/button"
import { createTranslator, MESSAGE_BUNDLES } from "@kitora/form/core"
import { TextField } from "@kitora/form/fields"
import { Form, MessagesProvider, useForm } from "@kitora/form/react"
import { mockSave } from "@/kit/form/demo-fixtures"

type Profile = { name: string }

const defaultValues: Profile = { name: "" }

function ProfileForm() {
  // no messages here: useForm takes the provider's locale, so core issues match the chrome
  const form = useForm<Profile>({ defaultValues })
  return (
    <Form form={form} onSubmit={mockSave} className="max-w-sm items-start">
      <TextField name="name" label="Name" required />
      <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })} />
    </Form>
  )
}

export function App() {
  return (
    // the app's locale for every form below, and single keys reworded (keys: EN_MESSAGES)
    <MessagesProvider translator={createTranslator(MESSAGE_BUNDLES.de)} messages={{ "form.submit": "Speichern", required: "Pflichtfeld" }}>
      <ProfileForm />
    </MessagesProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>i(()=>import(`./provider-DQnxvTji.js`),[]));var z={name:``,email:``,phone:{country:`+966`,number:``},amount:{amount:1250,currency:`SAR`},iban:`SA03 8000 0000 6080 1016 7519`,website:``,address:{line1:``,line2:``,city:`الرياض`,state:``,postalCode:``,country:`SA`},copies:1,code:``},B={required:`هذا الحقل مطلوب`,"rule.email":`أدخل بريدًا إلكترونيًا صالحًا`,"phone.label":`الهاتف`,"phone.number":`الرقم`,"money.amount":`المبلغ`,"money.currency":`العملة`,"address.street":`الشارع ورقم المبنى`,"address.line2":`الحي`,"address.city":`المدينة`,"address.postalCode":`الرمز البريدي`,"address.country":`الدولة`},V=[{label:`🇸🇦 +966`,value:`+966`},{label:`🇦🇪 +971`,value:`+971`}],H=[{label:`ر.س`,value:`SAR`},{label:`د.إ`,value:`AED`}],U=[{label:`السعودية`,value:`SA`},{label:`الإمارات`,value:`AE`}];function W({form:e}){let t=m(e,e=>e.serialize(),u);return(0,j.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,dir:`ltr`,children:[(0,j.jsx)(`div`,{className:`border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium`,children:`Live payload`}),(0,j.jsx)(`pre`,{tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)})]})}function G(){let e=f({defaultValues:z});return(0,j.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]`,children:[(0,j.jsxs)(p,{form:e,onSubmit:D,children:[(0,j.jsxs)(s,{cols:{base:1,md:2},children:[(0,j.jsx)(g,{name:`name`,label:`الاسم الكامل`,required:!0}),(0,j.jsx)(g,{name:`email`,label:`البريد الإلكتروني`,type:`email`,required:!0})]}),(0,j.jsx)(v,{name:`phone`,dialCodes:V}),(0,j.jsx)(y,{name:`amount`,label:`المبلغ`,currencies:H}),(0,j.jsxs)(s,{cols:{base:1,md:2},children:[(0,j.jsx)(g,{name:`iban`,label:`رقم الآيبان`,dir:`ltr`}),(0,j.jsx)(g,{name:`website`,label:`الموقع`,type:`url`,placeholder:`https://`})]}),(0,j.jsx)(b,{name:`address`,label:`العنوان الوطني`,locale:`SA`,countries:U}),(0,j.jsxs)(s,{cols:{base:1,md:2},children:[(0,j.jsx)(T,{name:`copies`,label:`عدد النسخ`,min:1,max:5}),(0,j.jsx)(S,{name:`code`,label:`رمز التحقق`,length:4})]}),(0,j.jsx)(p.Submit,{className:o({size:`sm`,className:`w-fit`}),children:`تحويل`})]}),(0,j.jsx)(W,{form:e})]})}function K(){return(0,j.jsx)(h,{dir:`rtl`,messages:B,children:(0,j.jsx)(`div`,{lang:`ar`,children:(0,j.jsx)(G,{})})})}var q=`import { buttonVariants } from "@kitora/ui/button"
import { deepEqual, type MessageCatalog } from "@kitora/form/core"
import { AddressField, FieldConfigProvider, FormGrid, MoneyField, OTPField, PhoneField, NumberStepperField, TextField } from "@kitora/form/fields"
import { Form, useForm, useFormSnapshot, type SnapshotSource } from "@kitora/form/react"
import { mockSave } from "@/kit/form/demo-fixtures"

type Transfer = {
  name: string
  email: string
  phone: { country: string; number: string }
  amount: { amount: number | undefined; currency: string }
  iban: string
  website: string
  address: { line1: string; line2: string; city: string; state: string; postalCode: string; country: string }
  copies: number
  code: string
}

const defaultValues: Transfer = {
  name: "",
  email: "",
  phone: { country: "+966", number: "" },
  amount: { amount: 1250, currency: "SAR" },
  iban: "SA03 8000 0000 6080 1016 7519",
  website: "",
  address: { line1: "", line2: "", city: "الرياض", state: "", postalCode: "", country: "SA" },
  copies: 1,
  code: "",
}
// the engine's own texts this form shows, in Arabic (a full Arabic catalog would define every key)
const ar: Partial<MessageCatalog> = {
  required: "هذا الحقل مطلوب",
  "rule.email": "أدخل بريدًا إلكترونيًا صالحًا",
  "phone.label": "الهاتف",
  "phone.number": "الرقم",
  "money.amount": "المبلغ",
  "money.currency": "العملة",
  "address.street": "الشارع ورقم المبنى",
  "address.line2": "الحي",
  "address.city": "المدينة",
  "address.postalCode": "الرمز البريدي",
  "address.country": "الدولة",
}
const dialCodes = [{ label: "🇸🇦 +966", value: "+966" }, { label: "🇦🇪 +971", value: "+971" }]
const currencies = [{ label: "ر.س", value: "SAR" }, { label: "د.إ", value: "AED" }]
const countries = [{ label: "السعودية", value: "SA" }, { label: "الإمارات", value: "AE" }]

/** What the form would submit, live: a readout beside the form, not part of it. */
function Payload({ form }: { form: SnapshotSource & { serialize(): unknown } }) {
  const payload = useFormSnapshot(form, (s) => s.serialize(), deepEqual)
  return (
    <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card" dir="ltr">
      <div className="border-b bg-muted/40 px-3 py-1.5 text-[12px] font-medium">Live payload</div>
      <pre tabIndex={0} className="max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed">
        {JSON.stringify(payload, null, 2)}
      </pre>
    </aside>
  )
}

// dir="rtl": every field uses logical spacing, so labels, adornments and composites mirror.
// Values that are left-to-right in any language stay LTR: email/url/tel/number by default, dir="ltr" for an IBAN.
// mockSave is the gallery's stand-in: replace it with your API (POST /transfers)
function TransferForm() {
  const form = useForm<Transfer>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
      <Form form={form} onSubmit={mockSave}>
        <FormGrid cols={{ base: 1, md: 2 }}>
          <TextField name="name" label="الاسم الكامل" required />
          <TextField name="email" label="البريد الإلكتروني" type="email" required />
        </FormGrid>
        <PhoneField name="phone" dialCodes={dialCodes} />
        <MoneyField name="amount" label="المبلغ" currencies={currencies} />
        <FormGrid cols={{ base: 1, md: 2 }}>
          <TextField name="iban" label="رقم الآيبان" dir="ltr" />
          <TextField name="website" label="الموقع" type="url" placeholder="https://" />
        </FormGrid>
        <AddressField name="address" label="العنوان الوطني" locale="SA" countries={countries} />
        <FormGrid cols={{ base: 1, md: 2 }}>
          <NumberStepperField name="copies" label="عدد النسخ" min={1} max={5} />
          <OTPField name="code" label="رمز التحقق" length={4} />
        </FormGrid>
        <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })}>تحويل</Form.Submit>
      </Form>
      <Payload form={form} />
    </div>
  )
}

export function RtlTransfer() {
  return (
    <FieldConfigProvider dir="rtl" messages={ar}>
      <div lang="ar">
        <TransferForm />
      </div>
    </FieldConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>i(()=>import(`./rtl-BXa44AFq.js`),[]));var J=e(a(),1),Y={contextualHelp:{closeButton:!0,labels:{close:`Fermer l'aide`,opensInNewTab:`(s'ouvre dans un nouvel onglet)`}},passwordInput:{labels:{show:`Afficher le mot de passe`,hide:`Masquer le mot de passe`}},secretInput:{masking:`text`,labels:{show:`Afficher la valeur`,hide:`Masquer la valeur`,paste:`Coller depuis le presse-papiers`}}},X=[{value:`en`,label:`Form catalog: default`},{value:`de`,label:`Form catalog: Deutsch`}];function Z({locale:e}){return(0,j.jsxs)(p,{form:f({defaultValues:{email:`alice@example.com`,password:``,token:``},messages:c(l[e])}),children:[(0,j.jsx)(g,{name:`email`,label:`Email`,help:{title:`Email`,body:`Where receipts go.`,links:[{label:`Privacy`,href:`https://example.com/privacy`}]}}),(0,j.jsx)(C,{name:`password`,label:`Password`}),(0,j.jsx)(x,{name:`token`,label:`API token`,pasteButton:!0})]})}function Q(){let[e,t]=(0,J.useState)(`en`);return(0,j.jsx)(n,{...Y,children:(0,j.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-4`,children:[(0,j.jsx)(_,{"aria-label":`Form catalog`,value:e,onValueChange:t,options:X}),(0,j.jsx)(Z,{locale:e})]})})}var $=`import { useState } from "react"
import { createTranslator, MESSAGE_BUNDLES, type BuiltinLocale } from "@kitora/form/core"
import { Form, useForm } from "@kitora/form/react"
import { PasswordField, SecretField, TextField } from "@kitora/form/fields"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"
import { SegmentedControl } from "@kitora/ui/segmented-control"

// The app translates its ui parts once, at the root. Inside a form the same words show (the eyes, the paste button,
// the help panel's close button), so the app does not repeat them in the form's catalog. A translated catalog (here
// the shipped German) wins inside its form. The secret field's masking comes from the same provider.
const FRENCH: UIDefaults = {
  contextualHelp: { closeButton: true, labels: { close: "Fermer l'aide", opensInNewTab: "(s'ouvre dans un nouvel onglet)" } },
  passwordInput: { labels: { show: "Afficher le mot de passe", hide: "Masquer le mot de passe" } },
  secretInput: { masking: "text", labels: { show: "Afficher la valeur", hide: "Masquer la valeur", paste: "Coller depuis le presse-papiers" } },
}

const CATALOGS: { value: BuiltinLocale; label: string }[] = [
  { value: "en", label: "Form catalog: default" },
  { value: "de", label: "Form catalog: Deutsch" },
]

function Account({ locale }: { locale: BuiltinLocale }) {
  const form = useForm({ defaultValues: { email: "alice@example.com", password: "", token: "" }, messages: createTranslator(MESSAGE_BUNDLES[locale]) })
  return (
    <Form form={form}>
      <TextField name="email" label="Email" help={{ title: "Email", body: "Where receipts go.", links: [{ label: "Privacy", href: "https://example.com/privacy" }] }} />
      <PasswordField name="password" label="Password" />
      <SecretField name="token" label="API token" pasteButton />
    </Form>
  )
}

export function UIWords() {
  const [locale, setLocale] = useState<BuiltinLocale>("en")
  return (
    <UIDefaultsProvider {...FRENCH}>
      <div className="flex max-w-sm flex-col gap-4">
        <SegmentedControl<BuiltinLocale> aria-label="Form catalog" value={locale} onValueChange={setLocale} options={CATALOGS} />
        <Account locale={locale} />
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>i(()=>import(`./ui-words-Cgn4Fgmy.js`),[]));function te(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(t,{title:`Internationalization`,children:[`Every text the engine writes (validation issues, row actions and labels, picker titles, counters, save statuses, Submit) comes from one message catalog with `,(0,j.jsx)(`code`,{children:`{n}`}),` params and plural forms from `,(0,j.jsx)(`code`,{children:`Intl.PluralRules`}),`. Day and country names come from `,(0,j.jsx)(`code`,{children:`Intl`}),` itself. A test fails when a hard-coded English string comes back.`]}),(0,j.jsx)(A,{n:1,title:`The same form in English and German`,blurb:`Submit both empty, add rows up to the limit, type in Code: the issues, the disabled-button reasons, the row labels and the counter all follow the form's locale. Your own labels stay as you wrote them.`,code:F,children:(0,j.jsx)(P,{})}),(0,j.jsx)(A,{n:2,title:`An app-wide locale with reworded keys`,blurb:`MessagesProvider sets the locale for every form below and overrides single keys; useForm hands that locale to its store, so the required issue is German too.`,code:R,children:(0,j.jsx)(L,{})}),(0,j.jsx)(A,{n:3,title:`Right-to-left (Arabic)`,blurb:`dir="rtl" on FieldConfigProvider: logical spacing mirrors every field — labels, the phone's dial code and the money's currency move to the other side, the address follows the Saudi order. Emails, URLs, phone numbers, amounts, the IBAN and the code stay left-to-right (bidi-isolated), so their digits never reorder. Submit empty to see the Arabic messages.`,code:q,children:(0,j.jsx)(K,{})}),(0,j.jsx)(A,{n:4,title:`Translated labels, options, help and messages from a definition`,blurb:`Every text of the definition is a key with its English default ({ t, default }). One translate function on FieldConfigProvider looks each key up in the form's locale; no entry gives the default. The form starts half filled and partly invalid. Switch the language: it switches live, with no remount: the label, description, placeholder, options, help, the date and the issues already shown follow, and the values, the typing position and an open help panel stay.`,code:k,children:(0,j.jsx)(O,{})}),(0,j.jsx)(A,{n:5,title:`Words set once for ui parts and forms`,blurb:`UIDefaultsProvider translates the ui parts once (here French): the password eye, the secret field's eye and paste button, and the help panel's close button speak French inside the form too, with nothing repeated in the form's catalog, and the secret field takes the provider's masking. Switch the form's catalog to Deutsch: a translated catalog wins inside its form.`,code:$,children:(0,j.jsx)(Q,{})})]})}export{te as component};