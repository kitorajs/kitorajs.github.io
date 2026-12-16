import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,r as n,s as r,t as i}from"./field-CnogVGZf.js";import{t as a}from"./form-DZAF0nAy.js";import{t as o}from"./archive-BVVu-lA-.js";import{Q as s,St as c,Y as l,bt as u}from"./data-grid-highlight-CxZD7b_Q.js";import{t as d}from"./pencil-CMux9Kgf.js";import{t as f}from"./input-C48o4V5d.js";import{Rc as p,Zc as m,lr as h,pi as g,tl as _,wn as v}from"./index-D4B7C8-8.js";import{a as y,c as b,i as x,l as S,o as C,r as w,s as T,t as E}from"./dialog-DFQKtt13.js";import{n as D}from"./data-grid-C487hq3y.js";import{n as O}from"./lib-CMmQZacz.js";var k=e(_(),1),A=m();function j(){let[e,o]=(0,k.useState)(null);return(0,A.jsxs)(a,{className:`w-full max-w-sm gap-3`,onFormSubmit:e=>o(String(e.email)),children:[(0,A.jsxs)(i,{name:`email`,children:[(0,A.jsx)(r,{required:!0,children:`Email`}),(0,A.jsx)(f,{type:`email`,required:!0}),(0,A.jsx)(n,{children:`We send the receipt here.`}),(0,A.jsx)(t,{match:`valueMissing`,children:`Enter your email.`}),(0,A.jsx)(t,{match:`typeMismatch`,children:`That is not an email address.`})]}),(0,A.jsx)(g,{type:`submit`,size:`sm`,className:`self-start`,children:`Pay`}),(0,A.jsx)(`p`,{role:`status`,className:`text-sm text-muted-foreground`,children:e?`Receipt goes to ${e}`:`Not paid yet`})]})}var M=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@kitora/ui/field"
import { Form } from "@kitora/ui/form"
import { Input } from "@kitora/ui/input"

// A field that names and describes its control with no ids to wire: the label is the input's accessible name, the
// description is read with it, and an error joins the description once the field is invalid. The asterisk is drawn
// for sight only (\`aria-hidden\`); \`required\` on the input is what validates and announces it. Form blocks a failed
// submit and moves focus to the first invalid control.
export function AccessibleField() {
  const [sent, setSent] = useState<string | null>(null)
  return (
    <Form className="w-full max-w-sm gap-3" onFormSubmit={(values) => setSent(String(values.email))}>
      <Field name="email">
        <FieldLabel required>Email</FieldLabel>
        <Input type="email" required />
        <FieldDescription>We send the receipt here.</FieldDescription>
        <FieldError match="valueMissing">Enter your email.</FieldError>
        <FieldError match="typeMismatch">That is not an email address.</FieldError>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        Pay
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? \`Receipt goes to \${sent}\` : "Not paid yet"}
      </p>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>p(()=>import(`./accessible-field-C7zjh0yX.js`),[]));function N(){return(0,A.jsxs)(E,{children:[(0,A.jsx)(S,{render:(0,A.jsx)(g,{variant:`outline`}),children:`Rename project`}),(0,A.jsxs)(x,{children:[(0,A.jsxs)(T,{children:[(0,A.jsx)(b,{children:`Rename project`}),(0,A.jsx)(y,{children:`The new name shows in the sidebar and in links.`})]}),(0,A.jsxs)(i,{name:`name`,children:[(0,A.jsx)(r,{children:`Name`}),(0,A.jsx)(f,{defaultValue:`Apollo`})]}),(0,A.jsxs)(C,{children:[(0,A.jsx)(w,{render:(0,A.jsx)(g,{variant:`outline`}),children:`Cancel`}),(0,A.jsx)(w,{render:(0,A.jsx)(g,{}),children:`Save`})]})]})]})}var P=`import { Button } from "@kitora/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@kitora/ui/dialog"
import { Field, FieldLabel } from "@kitora/ui/field"
import { Input } from "@kitora/ui/input"

// A dialog owns focus while it is open: opening moves focus inside, Tab stays inside, and Escape or a close button
// puts focus back on the trigger. The title names the dialog and the description describes it.
export function DialogFocus() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>The new name shows in the sidebar and in links.</DialogDescription>
        </DialogHeader>
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="Apollo" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>p(()=>import(`./dialog-focus-Dt7GNCaK.js`),[]));var F=[{id:`acme`,name:`Acme storefront`,plan:`Growth`},{id:`widgets`,name:`Widgets Inc`,plan:`Starter`}],I=l()([{id:`name`,header:`Shop`,cell:e=>e.name},{id:`plan`,header:`Plan`,cell:e=>e.plan,meta:{description:`The billing plan the shop pays for this month.`}}]);function L(){let e=(0,k.useMemo)(()=>s({initial:F}),[]);return(0,A.jsx)(h,{iconButton:{name:`label`},children:(0,A.jsx)(c,{columnMeaning:`help`,children:(0,A.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,A.jsxs)(`div`,{className:`flex gap-1`,children:[(0,A.jsx)(v,{label:`Rename`,children:(0,A.jsx)(d,{})}),(0,A.jsx)(v,{label:`Archive`,children:(0,A.jsx)(o,{})})]}),(0,A.jsx)(u,{adapter:e,children:(0,A.jsx)(D,{columns:I,selectable:!1})})]})})})}var R=`import { useMemo } from "react"
import { Archive, Pencil } from "lucide-react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconButton } from "@kitora/ui/icon-button"

interface Shop {
  id: string
  name: string
  plan: string
}

const shops: Shop[] = [
  { id: "acme", name: "Acme storefront", plan: "Growth" },
  { id: "widgets", name: "Widgets Inc", plan: "Starter" },
]

const columns = defineColumns<Shop>()([
  { id: "name", header: "Shop", cell: (r) => r.name },
  { id: "plan", header: "Plan", cell: (r) => r.plan, meta: { description: "The billing plan the shop pays for this month." } },
])

// An app whose rule is "no tooltip, no native title, and a help popover for anything that explains" sets two providers
// once, around the app. \`name: "label"\` takes every tooltip and \`title\` off icon-only controls in every kit (each keeps
// its accessible label) and keeps the datagrid's edit hint as the cell's description only. \`columnMeaning="help"\` makes a
// column's description open the "?" help popover beside its header; under \`name: "label"\` it is already the grid's
// default, so that line only states it.
export function NoTooltips() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: shops }), [])
  return (
    <UIDefaultsProvider iconButton={{ name: "label" }}>
      <DataGridUIProvider columnMeaning="help">
        <div className="flex w-full max-w-md flex-col gap-3">
          <div className="flex gap-1">
            <IconButton label="Rename">
              <Pencil />
            </IconButton>
            <IconButton label="Archive">
              <Archive />
            </IconButton>
          </div>
          <DataGridProvider adapter={adapter}>
            <DataGrid columns={columns} selectable={false} />
          </DataGridProvider>
        </div>
      </DataGridUIProvider>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>p(()=>import(`./no-tooltips-Dt56ms3L.js`),[]));function z(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...O(),...e.components},{Api:n,Relies:r,Snippet:i}=t;return n||V(`Api`,!0),r||V(`Relies`,!0),i||V(`Snippet`,!0),(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(t.p,{children:`The components bring their own roles, keys and focus handling. Two things stay with you: give every control a label, and give every dialog a title. This page shows both, then where to find each component's keyboard map and how Kitora checks all of it.`}),`
`,(0,A.jsx)(t.h2,{children:`Labels and descriptions`}),`
`,(0,A.jsxs)(t.p,{children:[`Put a control inside a `,(0,A.jsx)(n,{name:`Field`}),` and the field wires it up, with no ids to pass:`]}),`
`,(0,A.jsxs)(t.ul,{children:[`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`FieldLabel`}),` is the control's accessible name, and `,(0,A.jsx)(t.code,{children:`FieldDescription`}),` is read with it.`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`FieldLabel required`}),` draws an asterisk that screen readers skip; `,(0,A.jsx)(t.code,{children:`required`}),` on the control is what validates and announces it.`]}),`
`,(0,A.jsxs)(t.li,{children:[`When the field is invalid, the control gets `,(0,A.jsx)(t.code,{children:`aria-invalid`}),` and the matching `,(0,A.jsx)(t.code,{children:`FieldError`}),` joins its description.`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`Form`}),` blocks a submit that fails and moves focus to the first invalid control.`]}),`
`]}),`
`,(0,A.jsx)(t.p,{children:`Press Pay with the field empty to see the error and where focus lands.`}),`
`,(0,A.jsx)(i,{title:`A labelled and described field`,source:M,children:(0,A.jsx)(j,{})}),`
`,(0,A.jsx)(t.h2,{children:`Focus in dialogs`}),`
`,(0,A.jsxs)(t.p,{children:[`A `,(0,A.jsx)(n,{name:`Dialog`}),` owns focus while it is open: opening it moves focus inside, Tab from the last control wraps to the first (and Shift+Tab back), and Escape or any `,(0,A.jsx)(t.code,{children:`Close`}),` part closes it and puts focus back on the trigger. `,(0,A.jsx)(t.code,{children:`DialogTitle`}),` is the dialog's accessible name and `,(0,A.jsx)(t.code,{children:`DialogDescription`}),` its description.`]}),`
`,(0,A.jsx)(i,{title:`A dialog that returns focus`,source:P,children:(0,A.jsx)(N,{})}),`
`,(0,A.jsx)(t.h2,{children:`Cut text`}),`
`,(0,A.jsxs)(t.p,{children:[`A label too long for its room is cut with an ellipsis (or clamped to a few lines), and every part draws it the same way, through `,(0,A.jsx)(n,{name:`TruncatedText`}),`: while part of the text is hidden, Kitora's tooltip shows all of it on hover and when the control around it gets keyboard focus (a link, a button, a menu item, a sidebar row). A label that fits gets no tooltip, and no part puts a browser `,(0,A.jsx)(t.code,{children:`title`}),` on a label a person can already read. Screen readers read the whole text, once: the cut is only visual. A cut text that sits in no control (a page title cut with `,(0,A.jsx)(t.code,{children:`titleLines`}),`) becomes focusable while it is cut, so a keyboard user can reach the rest. A page title wraps by default, because it is often the only place a long name shows whole.`]}),`
`,(0,A.jsxs)(t.p,{children:[`In a long list (a data grid's cells, a virtual list, a chat) each text would otherwise keep its own measure; there the parts set `,(0,A.jsx)(t.code,{children:`measure="rest"`}),` (or `,(0,A.jsx)(t.code,{children:`UIDefaultsProvider truncatedText={{ measure: "rest" }}`}),` around the rows): a text adds no observer and no tooltip of its own, it is measured when the pointer rests on it or its row or cell gets keyboard focus, and one tooltip shows for that one text. A rest text in no control is measured once when the browser is idle (and again after a resize), so a cut one still becomes a tab stop. Every text on a page, observed or rest, shares one document listener; only the text being read mounts a tooltip, and the tooltip's code loads the first time one shows. A guard test fails on a new bare `,(0,A.jsx)(t.code,{children:`truncate`}),` class in a package; the few left (a value inside an input, a label whose control already shows it whole) each carry a `,(0,A.jsx)(t.code,{children:`truncate-ok`}),` comment with the reason.`]}),`
`,(0,A.jsx)(t.h2,{children:`Icon-only controls`}),`
`,(0,A.jsxs)(t.p,{children:[`An icon has no text, so every icon-only control is named by its `,(0,A.jsx)(t.code,{children:`aria-label`}),`, and Kitora's tooltip shows that name on pointer rest and keyboard focus (never on touch, never a second time inside a tooltip of your own, and a disabled `,(0,A.jsx)(n,{name:`IconButton`}),` stays focusable so its name can be read). The tooltip is hidden from screen readers, which already read the name. It is the default for `,(0,A.jsx)(n,{name:`IconButton`}),` and for every kit control drawn through `,(0,A.jsx)(n,{name:`IconName`}),`, and it loads the first time a name shows. `,(0,A.jsx)(t.code,{children:`UIDefaultsProvider iconButton={{ name: "title" }}`}),` switches an app to the browser's `,(0,A.jsx)(t.code,{children:`title`}),`, and `,(0,A.jsx)(t.code,{children:`name: "label"`}),` to nothing visible: no icon-only control anywhere (a kit's own tooltip hints and `,(0,A.jsx)(t.code,{children:`CopyButton`}),` included) shows a tooltip or a `,(0,A.jsx)(t.code,{children:`title`}),`, and each keeps its accessible label; `,(0,A.jsx)(t.code,{children:`display`}),` does either for one control. (The earlier `,(0,A.jsx)(t.code,{children:`"none"`}),` still shows a `,(0,A.jsx)(t.code,{children:`tooltip`}),` a control is given.)`]}),`
`,(0,A.jsx)(t.h2,{children:`No tooltips at all`}),`
`,(0,A.jsxs)(t.p,{children:[`An app whose rule is "no tooltip, no native title, and a help popover for anything that explains" sets two providers once, around the app: `,(0,A.jsx)(t.code,{children:`UIDefaultsProvider iconButton={{ name: "label" }}`}),` and `,(0,A.jsx)(t.code,{children:`DataGridUIProvider columnMeaning="help"`}),`. The first takes every tooltip and `,(0,A.jsx)(t.code,{children:`title`}),` off icon-only controls in every kit, which keep their accessible labels, and turns the datagrid's edit hint into the cell's description only. The second makes a column's `,(0,A.jsx)(t.code,{children:`meta.description`}),` (or `,(0,A.jsx)(t.code,{children:`meta.help`}),`) open the "?" help popover beside its header. Under `,(0,A.jsx)(t.code,{children:`name: "label"`}),` the datagrid already defaults to `,(0,A.jsx)(t.code,{children:`"help"`}),`, so the second line only states it. A cut text (`,(0,A.jsx)(t.code,{children:`TruncatedText`}),`) still shows its whole text on pointer rest or focus, because that is the text itself, not an explanation (`,(0,A.jsx)(t.code,{children:`tooltip={false}`}),` turns it off for one text).`]}),`
`,(0,A.jsx)(i,{title:`No tooltips, help popovers for meanings`,source:R,children:(0,A.jsx)(L,{})}),`
`,(0,A.jsx)(t.h2,{children:`Keyboard maps`}),`
`,(0,A.jsxs)(t.p,{children:[`Each `,(0,A.jsx)(t.code,{children:`/components`}),` page built on a primitive names the WAI-ARIA pattern it follows with that pattern's roles, and where the primitive's meta has a keyboard map, it shows it as a Keyboard table (every key, the part it acts on and what it does): see the `,(0,A.jsx)(t.a,{href:`/components/tabs#api-reference-keyboard`,children:`Tabs keyboard map`}),` or the `,(0,A.jsx)(t.a,{href:`/components/select#api-reference-keyboard`,children:`Select keyboard map`}),`. The tables are generated from each primitive's meta, and a test renders the page's demos, presses every key on the part the table names and checks its effect, and checks that the pattern's roles are rendered, so a table that drifts from the code fails. When you build your own component from the parts (see `,(0,A.jsx)(t.a,{href:`/docs/guides/build-your-own`,children:`Build your own component`}),`), the parts keep these keys.`]}),`
`,(0,A.jsx)(t.h2,{children:`How Kitora checks`}),`
`,(0,A.jsxs)(t.ul,{children:[`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.strong,{children:`Tests in jsdom`}),` prove names, descriptions, focus and keys, like this page's own test, and the rebuild tests compare the accessible tree of a rebuilt component with the real one.`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.strong,{children:`axe in the browser smokes.`}),` `,(0,A.jsx)(t.code,{children:`task components:smoke`}),` loads every `,(0,A.jsx)(t.code,{children:`/components`}),` page in headless Chrome and runs axe-core in light and dark, failing on any serious or critical issue; the kits' smokes (dnd, windows, dock, sidebar and more) run axe on their own pages the same way.`]}),`
`]}),`
`,(0,A.jsxs)(t.p,{children:[`Right-to-left reading has its own page: `,(0,A.jsx)(t.a,{href:`/docs/guides/rtl`,children:`Right to left`}),`.`]}),`
`,(0,A.jsx)(r,{on:[`packages/primitives/src/react/field/root.tsx`,`packages/ui/src/field.tsx`,`packages/ui/src/form.tsx`,`packages/ui/src/dialog.tsx`,`packages/primitives/src/core/meta/index.ts`,`src/kit/components/__tests__/meta.test.tsx`,`src/kit/reference/component-reference.tsx`,`scripts/components-smoke.mjs`,`src/docs/examples/__tests__/accessibility.test.tsx`,`src/docs/examples/guides/no-tooltips.tsx`,`packages/datagrid/src/ui/column-help.tsx`]})]})}function B(e={}){let{wrapper:t}={...O(),...e.components};return t?(0,A.jsx)(t,{...e,children:(0,A.jsx)(z,{...e})}):z(e)}function V(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{B as default};