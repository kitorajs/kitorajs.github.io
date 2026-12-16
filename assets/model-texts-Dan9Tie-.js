import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{Rc as t,Zc as n,tl as r}from"./index-D4B7C8-8.js";import{$ as i,Q as a}from"./messages-Bn3XrOgq.js";import{U as o}from"./components-Dqt4CSMC.js";import{t as s}from"./field-config-BtrstSpT.js";import{r as c}from"./auto-form-UuJW2VSe.js";import{t as l}from"./segmented-control-CkWehzXW.js";import{o as u}from"./demo-fixtures-DHKGmbY0.js";var d=e(r(),1),f=n(),p=o()(({f:e,v:t})=>({fields:[e.text(`name`,{label:{t:`workspace.name`,default:`Workspace name`},description:{t:`workspace.name.description`,default:`Shown in the sidebar and in invites.`},placeholder:{t:`workspace.name.placeholder`,default:`Acme`},required:!0,requiredMessage:{t:`workspace.name.required`,default:`Give the workspace a name`},rules:[t.minLength(3,{t:`workspace.name.short`,default:`At least 3 characters`})],help:{title:{t:`workspace.name.help.title`,default:`Workspace name`},body:{t:`workspace.name.help.body`,default:`Pick something your team recognises; you can change it later.`}}}),e.radio(`region`,{label:{t:`workspace.region`,default:`Data region`},options:[{value:`eu`,label:{t:`region.eu`,default:`Europe`}},{value:`us`,label:{t:`region.us`,default:`United States`}}]}),e.select(`plan`,{label:{t:`workspace.plan`,default:`Plan`},options:[{value:`free`,label:{t:`plan.free`,default:`Free`}},{value:`team`,label:{t:`plan.team`,default:`Team`}}]}),e.date(`launch`,{label:{t:`workspace.launch`,default:`Launch date`},required:!0})]})),m={de:{"workspace.name":`Name des Arbeitsbereichs`,"workspace.name.description":`Erscheint in der Seitenleiste und in Einladungen.`,"workspace.name.placeholder":`Acme`,"workspace.name.required":`Gib dem Arbeitsbereich einen Namen`,"workspace.name.short":`Mindestens 3 Zeichen`,"workspace.name.help.title":`Name des Arbeitsbereichs`,"workspace.name.help.body":`Wähle einen Namen, den dein Team erkennt; du kannst ihn später ändern.`,"workspace.region":`Datenregion`,"region.eu":`Europa`,"region.us":`Vereinigte Staaten`,"workspace.plan":`Tarif`,"plan.free":`Kostenlos`,"plan.team":`Team`,"workspace.launch":`Starttermin`}},h=(e,t,n)=>m[n]?.[e],g=[{value:`en`,label:`English`},{value:`de`,label:`Deutsch`}];function _(){let[e,t]=(0,d.useState)(`en`);return(0,f.jsx)(s,{translate:h,children:(0,f.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-4`,children:[(0,f.jsx)(l,{"aria-label":`Language`,value:e,onValueChange:t,options:g}),(0,f.jsx)(c,{def:p,defaultValues:{name:`Ac`,region:`us`,plan:``,launch:`2026-03-14`},validateOn:`mount`,messages:i(a[e]),onSubmit:async e=>void await u(e)})]})})}var v=`import { useState } from "react"
import { createTranslator, defineForm, MESSAGE_BUNDLES, type BuiltinLocale, type TranslateText } from "@kitora/form/core"
import { AutoForm } from "@kitora/form/auto"
import { FieldConfigProvider } from "@kitora/form/fields"
import { SegmentedControl } from "@kitora/ui/segmented-control"
import { mockSave } from "@/kit/form/demo-fixtures"

type Workspace = { name: string; region: string; plan: string; launch: string }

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
    f.date("launch", { label: { t: "workspace.launch", default: "Launch date" }, required: true }),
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
    "workspace.launch": "Starttermin",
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
  return (
    // once for the app: every form below looks its model texts up here, in its own locale
    <FieldConfigProvider translate={translate}>
      <div className="flex max-w-sm flex-col gap-4">
        <SegmentedControl<BuiltinLocale> aria-label="Language" value={locale} onValueChange={setLocale} options={LOCALES} />
        {/* a new \`messages\` switches the live form: values, issues already shown, focus and open panels stay */}
        <AutoForm<Workspace>
          def={workspace}
          defaultValues={{ name: "Ac", region: "us", plan: "", launch: "2026-03-14" }}
          validateOn="mount"
          messages={createTranslator(MESSAGE_BUNDLES[locale])}
          onSubmit={async (v) => void (await mockSave(v))}
        />
      </div>
    </FieldConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>t(()=>import(`./model-texts-Dj7WHgwR.js`),[]));export{_ as n,v as t};