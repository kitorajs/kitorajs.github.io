import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{Gc as t,Oc as n,Vc as r}from"./index-Y6tk9Kjp.js";import{t as i}from"./segmented-control-J0aBNyYt.js";import{nt as a,rt as o}from"./messages-LVgNhJ0i.js";import{X as s,t as c}from"./field-config-BQcLttch.js";import{r as l}from"./auto-form-DhmscMw6.js";import{o as u}from"./demo-fixtures-DBZjIwRk.js";var d=e(t(),1),f=r(),p=s()(({f:e,v:t})=>({fields:[e.text(`name`,{label:{t:`workspace.name`,default:`Workspace name`},description:{t:`workspace.name.description`,default:`Shown in the sidebar and in invites.`},placeholder:{t:`workspace.name.placeholder`,default:`Acme`},required:!0,requiredMessage:{t:`workspace.name.required`,default:`Give the workspace a name`},rules:[t.minLength(3,{t:`workspace.name.short`,default:`At least 3 characters`})],help:{title:{t:`workspace.name.help.title`,default:`Workspace name`},body:{t:`workspace.name.help.body`,default:`Pick something your team recognises; you can change it later.`}}}),e.radio(`region`,{label:{t:`workspace.region`,default:`Data region`},options:[{value:`eu`,label:{t:`region.eu`,default:`Europe`}},{value:`us`,label:{t:`region.us`,default:`United States`}}]}),e.select(`plan`,{label:{t:`workspace.plan`,default:`Plan`},options:[{value:`free`,label:{t:`plan.free`,default:`Free`}},{value:`team`,label:{t:`plan.team`,default:`Team`}}]})]})),m={de:{"workspace.name":`Name des Arbeitsbereichs`,"workspace.name.description":`Erscheint in der Seitenleiste und in Einladungen.`,"workspace.name.placeholder":`Acme`,"workspace.name.required":`Gib dem Arbeitsbereich einen Namen`,"workspace.name.short":`Mindestens 3 Zeichen`,"workspace.name.help.title":`Name des Arbeitsbereichs`,"workspace.name.help.body":`Wähle einen Namen, den dein Team erkennt; du kannst ihn später ändern.`,"workspace.region":`Datenregion`,"region.eu":`Europa`,"region.us":`Vereinigte Staaten`,"workspace.plan":`Tarif`,"plan.free":`Kostenlos`,"plan.team":`Team`}},h=(e,t,n)=>m[n]?.[e],g=[{value:`en`,label:`English`},{value:`de`,label:`Deutsch`}];function _(){let[e,t]=(0,d.useState)(`en`),n=(0,d.useRef)(null),[r,s]=(0,d.useState)({name:``,region:`eu`,plan:`free`});return(0,f.jsx)(c,{translate:h,children:(0,f.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-4`,children:[(0,f.jsx)(i,{"aria-label":`Language`,value:e,onValueChange:e=>{n.current&&s(n.current.getValues()),t(e)},options:g}),(0,f.jsx)(l,{def:p,defaultValues:r,messages:o(a[e]),onStore:e=>n.current=e,onSubmit:async e=>void await u(e)},e)]})})}var v=`import { useRef, useState } from "react"
import { createTranslator, defineForm, MESSAGE_BUNDLES, type BuiltinLocale, type FormStore, type TranslateText } from "@kitora/form/core"
import { AutoForm } from "@kitora/form/auto"
import { FieldConfigProvider } from "@kitora/form/fields"
import { SegmentedControl } from "@kitora/ui/segmented-control"
import { mockSave } from "@/kit/form/demo-fixtures"

type Workspace = { name: string; region: string; plan: string }

// Every text is a key with its English default, so the definition stays JSON and any locale can be added later.
const workspace = defineForm<Workspace>()(({ f, v }) => ({
  fields: [
    f.text("name", {
      label: { t: "workspace.name", default: "Workspace name" },
      description: { t: "workspace.name.description", default: "Shown in the sidebar and in invites." },
      placeholder: { t: "workspace.name.placeholder", default: "Acme" },
      required: true,
      requiredMessage: { t: "workspace.name.required", default: "Give the workspace a name" },
      rules: [v.minLength(3, { t: "workspace.name.short", default: "At least 3 characters" })],
      help: {
        title: { t: "workspace.name.help.title", default: "Workspace name" },
        body: { t: "workspace.name.help.body", default: "Pick something your team recognises; you can change it later." },
      },
    }),
    f.radio("region", {
      label: { t: "workspace.region", default: "Data region" },
      options: [
        { value: "eu", label: { t: "region.eu", default: "Europe" } },
        { value: "us", label: { t: "region.us", default: "United States" } },
      ],
    }),
    f.select("plan", {
      label: { t: "workspace.plan", default: "Plan" },
      options: [
        { value: "free", label: { t: "plan.free", default: "Free" } },
        { value: "team", label: { t: "plan.team", default: "Team" } },
      ],
    }),
  ],
}))

// The app's translations: any i18n library, a JSON file or a server lookup fits behind this one function.
const TRANSLATIONS: Record<string, Record<string, string>> = {
  de: {
    "workspace.name": "Name des Arbeitsbereichs",
    "workspace.name.description": "Erscheint in der Seitenleiste und in Einladungen.",
    "workspace.name.placeholder": "Acme",
    "workspace.name.required": "Gib dem Arbeitsbereich einen Namen",
    "workspace.name.short": "Mindestens 3 Zeichen",
    "workspace.name.help.title": "Name des Arbeitsbereichs",
    "workspace.name.help.body": "Wähle einen Namen, den dein Team erkennt; du kannst ihn später ändern.",
    "workspace.region": "Datenregion",
    "region.eu": "Europa",
    "region.us": "Vereinigte Staaten",
    "workspace.plan": "Tarif",
    "plan.free": "Kostenlos",
    "plan.team": "Team",
  },
}
// No entry (English here) = the text's default.
const translate: TranslateText = (key, _fallback, locale) => TRANSLATIONS[locale]?.[key]

const LOCALES: { value: BuiltinLocale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
]

export function ModelTexts() {
  const [locale, setLocale] = useState<BuiltinLocale>("en")
  // a store takes its locale when it is created: a switch draws a new one that starts from the current values
  const store = useRef<FormStore<Workspace> | null>(null)
  const [values, setValues] = useState<Workspace>({ name: "", region: "eu", plan: "free" })
  const switchTo = (next: BuiltinLocale) => {
    if (store.current) setValues(store.current.getValues())
    setLocale(next)
  }
  return (
    // once for the app: every form below looks its model texts up here, in its own locale
    <FieldConfigProvider translate={translate}>
      <div className="flex max-w-sm flex-col gap-4">
        <SegmentedControl<BuiltinLocale> aria-label="Language" value={locale} onValueChange={switchTo} options={LOCALES} />
        <AutoForm<Workspace>
          key={locale}
          def={workspace}
          defaultValues={values}
          messages={createTranslator(MESSAGE_BUNDLES[locale])}
          onStore={(s) => (store.current = s)}
          onSubmit={async (v) => void (await mockSave(v))}
        />
      </div>
    </FieldConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>n(()=>import(`./model-texts-DJmBC8a_.js`),[]));export{_ as n,v as t};