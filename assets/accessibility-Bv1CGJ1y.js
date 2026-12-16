import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-Nq7AS54u.js";import{i as n,r,s as i,t as a}from"./field-D3-jTdVy.js";import{t as o}from"./form-B-K_rtFh.js";import{t as s}from"./archive-Wfy74mVP.js";import{Ct as c,Q as l,Y as u,xt as d}from"./data-grid-highlight-BsFxs_CL.js";import{t as f}from"./pencil-DjYT9QHz.js";import{t as p}from"./input-DMDy_SAK.js";import{Qc as m,lr as h,mi as g,nl as _,wn as v,zc as y}from"./index-yhgc1Js5.js";import{a as b,c as x,i as S,l as C,o as w,r as T,s as E,t as D}from"./dialog-CACNf5Na.js";import{n as O}from"./data-grid-cAuEq_nW.js";import{n as k}from"./lib-Ciy2l6fp.js";var A=e(_(),1),j=m();function M(){let[e,t]=(0,A.useState)(null);return(0,j.jsxs)(o,{className:`w-full max-w-sm gap-3`,onFormSubmit:e=>t(String(e.email)),children:[(0,j.jsxs)(a,{name:`email`,children:[(0,j.jsx)(i,{required:!0,children:`Email`}),(0,j.jsx)(p,{type:`email`,required:!0}),(0,j.jsx)(r,{children:`We send the receipt here.`}),(0,j.jsx)(n,{match:`valueMissing`,children:`Enter your email.`}),(0,j.jsx)(n,{match:`typeMismatch`,children:`That is not an email address.`})]}),(0,j.jsx)(g,{type:`submit`,size:`sm`,className:`self-start`,children:`Pay`}),(0,j.jsx)(`p`,{role:`status`,className:`text-sm text-muted-foreground`,children:e?`Receipt goes to ${e}`:`Not paid yet`})]})}var N=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(N,()=>y(()=>import(`./accessible-field-Cx1nJzDz.js`),[]));function P(){return(0,j.jsxs)(D,{children:[(0,j.jsx)(C,{render:(0,j.jsx)(g,{variant:`outline`}),children:`Rename project`}),(0,j.jsxs)(S,{children:[(0,j.jsxs)(E,{children:[(0,j.jsx)(x,{children:`Rename project`}),(0,j.jsx)(b,{children:`The new name shows in the sidebar and in links.`})]}),(0,j.jsxs)(a,{name:`name`,children:[(0,j.jsx)(i,{children:`Name`}),(0,j.jsx)(p,{defaultValue:`Apollo`})]}),(0,j.jsxs)(w,{children:[(0,j.jsx)(T,{render:(0,j.jsx)(g,{variant:`outline`}),children:`Cancel`}),(0,j.jsx)(T,{render:(0,j.jsx)(g,{}),children:`Save`})]})]})]})}var F=`import { Button } from "@kitora/ui/button"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>y(()=>import(`./dialog-focus-DshKkOQN.js`),[]));var I=[{id:`acme`,name:`Acme storefront`,plan:`Growth`},{id:`widgets`,name:`Widgets Inc`,plan:`Starter`}],L=u()([{id:`name`,header:`Shop`,cell:e=>e.name},{id:`plan`,header:`Plan`,cell:e=>e.plan,meta:{description:`The billing plan the shop pays for this month.`}}]);function R(){let e=(0,A.useMemo)(()=>l({initial:I}),[]);return(0,j.jsx)(h,{iconButton:{name:`label`},truncatedText:{reveal:`popover`},children:(0,j.jsx)(c,{columnMeaning:`help`,children:(0,j.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,j.jsx)(`div`,{className:`flex w-56 items-center font-medium`,children:(0,j.jsx)(t,{children:`Acme storefront for every northern partner store`})}),(0,j.jsxs)(`div`,{className:`flex gap-1`,children:[(0,j.jsx)(v,{label:`Rename`,children:(0,j.jsx)(f,{})}),(0,j.jsx)(v,{label:`Archive`,children:(0,j.jsx)(s,{})})]}),(0,j.jsx)(d,{adapter:e,children:(0,j.jsx)(O,{columns:L,selectable:!1})})]})})})}var z=`import { useMemo } from "react"
import { Archive, Pencil } from "lucide-react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconButton } from "@kitora/ui/icon-button"
import { TruncatedText } from "@kitora/ui/truncate"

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

// An app whose rule is "no tooltip, no native title, and a help popover for anything that explains" sets two settings
// side by side, once, around the app. \`iconButton.name: "label"\` takes every tooltip and \`title\` off icon-only controls in
// every kit (each keeps its accessible label) and keeps the datagrid's edit hint as the cell's description only.
// \`truncatedText.reveal: "popover"\` does the same for cut texts: a "show all" button after a cut text opens the whole
// text on click (\`"none"\` instead accepts the cut). They are separate choices: an icon's name and the rest of a cut text
// are different things. \`columnMeaning="help"\` makes a column's description open the "?" help popover beside its
// header; under \`name: "label"\` it is already the grid's default, so that line only states it.
export function NoTooltips() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: shops }), [])
  return (
    <UIDefaultsProvider iconButton={{ name: "label" }} truncatedText={{ reveal: "popover" }}>
      <DataGridUIProvider columnMeaning="help">
        <div className="flex w-full max-w-md flex-col gap-3">
          <div className="flex w-56 items-center font-medium">
            <TruncatedText>Acme storefront for every northern partner store</TruncatedText>
          </div>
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>y(()=>import(`./no-tooltips-2gZZgSh2.js`),[]));function B(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...k(),...e.components},{Api:n,Relies:r,Snippet:i}=t;return n||H(`Api`,!0),r||H(`Relies`,!0),i||H(`Snippet`,!0),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(t.p,{children:`The components bring their own roles, keys and focus handling. Two things stay with you: give every control a label, and give every dialog a title. This page shows both, then where to find each component's keyboard map and how Kitora checks all of it.`}),`
`,(0,j.jsx)(t.h2,{children:`Labels and descriptions`}),`
`,(0,j.jsxs)(t.p,{children:[`Put a control inside a `,(0,j.jsx)(n,{name:`Field`}),` and the field wires it up, with no ids to pass:`]}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`FieldLabel`}),` is the control's accessible name, and `,(0,j.jsx)(t.code,{children:`FieldDescription`}),` is read with it.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`FieldLabel required`}),` draws an asterisk that screen readers skip; `,(0,j.jsx)(t.code,{children:`required`}),` on the control is what validates and announces it.`]}),`
`,(0,j.jsxs)(t.li,{children:[`When the field is invalid, the control gets `,(0,j.jsx)(t.code,{children:`aria-invalid`}),` and the matching `,(0,j.jsx)(t.code,{children:`FieldError`}),` joins its description.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`Form`}),` blocks a submit that fails and moves focus to the first invalid control.`]}),`
`]}),`
`,(0,j.jsx)(t.p,{children:`Press Pay with the field empty to see the error and where focus lands.`}),`
`,(0,j.jsx)(i,{title:`A labelled and described field`,source:N,children:(0,j.jsx)(M,{})}),`
`,(0,j.jsx)(t.h2,{children:`Focus in dialogs`}),`
`,(0,j.jsxs)(t.p,{children:[`A `,(0,j.jsx)(n,{name:`Dialog`}),` owns focus while it is open: opening it moves focus inside, Tab from the last control wraps to the first (and Shift+Tab back), and Escape or any `,(0,j.jsx)(t.code,{children:`Close`}),` part closes it and puts focus back on the trigger. `,(0,j.jsx)(t.code,{children:`DialogTitle`}),` is the dialog's accessible name and `,(0,j.jsx)(t.code,{children:`DialogDescription`}),` its description.`]}),`
`,(0,j.jsx)(i,{title:`A dialog that returns focus`,source:F,children:(0,j.jsx)(P,{})}),`
`,(0,j.jsx)(t.h2,{children:`Cut text`}),`
`,(0,j.jsxs)(t.p,{children:[`A label too long for its room is cut with an ellipsis (or clamped to a few lines), and every part draws it the same way, through `,(0,j.jsx)(n,{name:`TruncatedText`}),`: while part of the text is hidden, Kitora's tooltip shows all of it on hover and when the control around it gets keyboard focus (a link, a button, a menu item, a sidebar row). A label that fits gets no tooltip, and no part puts a browser `,(0,j.jsx)(t.code,{children:`title`}),` on a label a person can already read. Screen readers read the whole text, once: the cut is only visual. A cut text that sits in no control (a page title cut with `,(0,j.jsx)(t.code,{children:`titleLines`}),`) becomes focusable while it is cut, so a keyboard user can reach the rest. A page title wraps by default, because it is often the only place a long name shows whole.`]}),`
`,(0,j.jsxs)(t.p,{children:[`How the rest of a cut text is reached is one setting, per text (`,(0,j.jsx)(t.code,{children:`reveal`}),`) or app-wide (`,(0,j.jsx)(t.code,{children:`UIDefaultsProvider truncatedText={{ reveal }}`}),`):`]}),`
`,(0,j.jsxs)(t.table,{children:[(0,j.jsx)(t.thead,{children:(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.th,{children:(0,j.jsx)(t.code,{children:`reveal`})}),(0,j.jsx)(t.th,{children:`What a person gets while the text is cut`})]})}),(0,j.jsxs)(t.tbody,{children:[(0,j.jsxs)(t.tr,{children:[(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.code,{children:`"tooltip"`}),` (default)`]}),(0,j.jsx)(t.td,{children:`Kitora's tooltip with the whole text, on pointer rest and keyboard focus, as above.`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:(0,j.jsx)(t.code,{children:`"popover"`})}),(0,j.jsxs)(t.td,{children:[`A small "show all" button right after the text, drawn only while it is cut, that opens the whole text on click, Enter or Space. It has its own accessible name ("Show full text", `,(0,j.jsx)(t.code,{children:`revealLabel`}),`) and is never part of another control's name. It is not drawn inside a link, a button, a menu item, an option, a tab or a tree row (a sidebar row, a select's trigger, a tab, a data grid's editable cell), because a control inside a control is invalid and hidden from screen readers: there the text shows nothing more, the control's accessible name is the whole text, and the whole text is read where that part shows it (the select's list, the tab's panel, the cell's editor when it is edited). A grid cell or a column header holds controls, so a text there gets its button.`]})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:(0,j.jsx)(t.code,{children:`"none"`})}),(0,j.jsx)(t.td,{children:`Nothing: no tooltip, no button, no tab stop. The cut is accepted; the whole text is still the element's text, so a screen reader reads it.`})]})]})]}),`
`,(0,j.jsxs)(t.p,{children:[(0,j.jsx)(t.code,{children:`tooltip={false}`}),` on one text is `,(0,j.jsx)(t.code,{children:`reveal="none"`}),` for that text.`]}),`
`,(0,j.jsxs)(t.p,{children:[`In a long list (a data grid's cells, a virtual list, a chat) each text would otherwise keep its own measure; there the parts set `,(0,j.jsx)(t.code,{children:`measure="rest"`}),` (or `,(0,j.jsx)(t.code,{children:`UIDefaultsProvider truncatedText={{ measure: "rest" }}`}),` around the rows): a text adds no observer and no tooltip of its own, it is measured when the pointer rests on it or its row or cell gets keyboard focus, and one tooltip shows for that one text. A rest text in no control is measured once when the browser is idle (and again after a resize), so a cut one still becomes a tab stop. Every text on a page, observed or rest, shares one document listener; only the text being read mounts a tooltip, and the tooltip's code loads the first time one shows. A guard test fails on a new bare `,(0,j.jsx)(t.code,{children:`truncate`}),` class in a package; the few left (a value inside an input, a label whose control already shows it whole) each carry a `,(0,j.jsx)(t.code,{children:`truncate-ok`}),` comment with the reason.`]}),`
`,(0,j.jsx)(t.h2,{children:`Icon-only controls`}),`
`,(0,j.jsxs)(t.p,{children:[`An icon has no text, so every icon-only control is named by its `,(0,j.jsx)(t.code,{children:`aria-label`}),`, and Kitora's tooltip shows that name on pointer rest and keyboard focus (never on touch, never a second time inside a tooltip of your own, and a disabled `,(0,j.jsx)(n,{name:`IconButton`}),` stays focusable so its name can be read). The tooltip is hidden from screen readers, which already read the name. It is the default for `,(0,j.jsx)(n,{name:`IconButton`}),` and for every kit control drawn through `,(0,j.jsx)(n,{name:`IconName`}),`, and it loads the first time a name shows. `,(0,j.jsx)(t.code,{children:`UIDefaultsProvider iconButton={{ name: "title" }}`}),` switches an app to the browser's `,(0,j.jsx)(t.code,{children:`title`}),`, and `,(0,j.jsx)(t.code,{children:`name: "label"`}),` to nothing visible: no icon-only control anywhere (a kit's own tooltip hints and `,(0,j.jsx)(t.code,{children:`CopyButton`}),` included) shows a tooltip or a `,(0,j.jsx)(t.code,{children:`title`}),`, and each keeps its accessible label; `,(0,j.jsx)(t.code,{children:`display`}),` does either for one control. (The earlier `,(0,j.jsx)(t.code,{children:`"none"`}),` is deprecated: it keeps working, and still shows a `,(0,j.jsx)(t.code,{children:`tooltip`}),` a control is given; use `,(0,j.jsx)(t.code,{children:`"label"`}),`.)`]}),`
`,(0,j.jsx)(t.h2,{children:`No tooltips at all`}),`
`,(0,j.jsxs)(t.p,{children:[`An app whose rule is "no tooltip, no native title, and a help popover for anything that explains" sets two settings side by side, once, around the app: `,(0,j.jsx)(t.code,{children:`UIDefaultsProvider iconButton={{ name: "label" }} truncatedText={{ reveal: "popover" }}`}),` (or `,(0,j.jsx)(t.code,{children:`reveal: "none"`}),` to accept the cut), and `,(0,j.jsx)(t.code,{children:`DataGridUIProvider columnMeaning="help"`}),` inside it. `,(0,j.jsx)(t.code,{children:`iconButton.name: "label"`}),` takes every tooltip and `,(0,j.jsx)(t.code,{children:`title`}),` off icon-only controls in every kit, which keep their accessible labels, and turns the datagrid's edit hint into the cell's description only. `,(0,j.jsx)(t.code,{children:`truncatedText.reveal`}),` does the same for cut texts. They are two settings on purpose: an icon's name and the rest of a cut text are different things (an app may hide icon names and still want a cut text's tooltip), so `,(0,j.jsx)(t.code,{children:`"label"`}),` implies nothing for cut texts. `,(0,j.jsx)(t.code,{children:`columnMeaning="help"`}),` makes a column's `,(0,j.jsx)(t.code,{children:`meta.description`}),` (or `,(0,j.jsx)(t.code,{children:`meta.help`}),`) open the "?" help popover beside its header; under `,(0,j.jsx)(t.code,{children:`name: "label"`}),` the datagrid already defaults to `,(0,j.jsx)(t.code,{children:`"help"`}),`, so that line only states it. Charts follow too once they draw their cut texts with `,(0,j.jsx)(t.code,{children:`TruncatedText`}),` (`,(0,j.jsx)(t.code,{children:`ChartConfigProvider text={TruncatedText}`}),`); without it a chart's title wraps and a bars list's label keeps the browser's `,(0,j.jsx)(t.code,{children:`title`}),`.`]}),`
`,(0,j.jsx)(i,{title:`No tooltips, help popovers for meanings`,source:z,children:(0,j.jsx)(R,{})}),`
`,(0,j.jsx)(t.h2,{children:`Keyboard maps`}),`
`,(0,j.jsxs)(t.p,{children:[`Each `,(0,j.jsx)(t.code,{children:`/components`}),` page built on a primitive names the WAI-ARIA pattern it follows with that pattern's roles, and where the primitive's meta has a keyboard map, it shows it as a Keyboard table (every key, the part it acts on and what it does): see the `,(0,j.jsx)(t.a,{href:`/components/tabs#api-reference-keyboard`,children:`Tabs keyboard map`}),` or the `,(0,j.jsx)(t.a,{href:`/components/select#api-reference-keyboard`,children:`Select keyboard map`}),`. The tables are generated from each primitive's meta, and a test renders the page's demos, presses every key on the part the table names and checks its effect, and checks that the pattern's roles are rendered, so a table that drifts from the code fails. When you build your own component from the parts (see `,(0,j.jsx)(t.a,{href:`/docs/guides/build-your-own`,children:`Build your own component`}),`), the parts keep these keys.`]}),`
`,(0,j.jsx)(t.h2,{children:`How Kitora checks`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Tests in jsdom`}),` prove names, descriptions, focus and keys, like this page's own test, and the rebuild tests compare the accessible tree of a rebuilt component with the real one.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`axe in the browser smokes.`}),` `,(0,j.jsx)(t.code,{children:`task components:smoke`}),` loads every `,(0,j.jsx)(t.code,{children:`/components`}),` page in headless Chrome and runs axe-core in light and dark, failing on any serious or critical issue; the kits' smokes (dnd, windows, dock, sidebar and more) run axe on their own pages the same way.`]}),`
`]}),`
`,(0,j.jsxs)(t.p,{children:[`Right-to-left reading has its own page: `,(0,j.jsx)(t.a,{href:`/docs/guides/rtl`,children:`Right to left`}),`.`]}),`
`,(0,j.jsx)(r,{on:[`packages/primitives/src/react/field/root.tsx`,`packages/ui/src/field.tsx`,`packages/ui/src/form.tsx`,`packages/ui/src/dialog.tsx`,`packages/primitives/src/core/meta/index.ts`,`src/kit/components/__tests__/meta.test.tsx`,`src/kit/reference/component-reference.tsx`,`scripts/components-smoke.mjs`,`src/docs/examples/__tests__/accessibility.test.tsx`,`src/docs/examples/guides/no-tooltips.tsx`,`packages/datagrid/src/ui/column-help.tsx`,`packages/ui/src/truncate.tsx`,`packages/ui/src/truncate-reveal.ts`]})]})}function V(e={}){let{wrapper:t}={...k(),...e.components};return t?(0,j.jsx)(t,{...e,children:(0,j.jsx)(B,{...e})}):B(e)}function H(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{V as default};