import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{Gc as t,Oc as n,Vc as r,ii as i}from"./index-C7oV_IYY.js";import{M as a,Z as o,c as s,rt as c}from"./field-config-DHwx-EcW.js";import{a as l}from"./fields-DqXHn67-.js";import{r as u}from"./fields-extra-z_3EuCpY.js";import{t as d}from"./field-array-rC6_wv9q.js";import{n as f}from"./lib-B8s9ZFIM.js";var p=r(),m={email:``,secret:``,confirm:``},{v:h}=o();function g(){return(0,p.jsxs)(s,{form:a({defaultValues:m,validateOn:`blur`,revalidateOn:`change`}),onSubmit:e=>`Account created for ${e.email}`,className:`grid w-full max-w-sm gap-3`,children:[(0,p.jsx)(l,{name:`email`,label:`Email`,type:`email`,required:!0,rules:[h.email(`Enter a valid email`)]}),(0,p.jsx)(u,{name:`secret`,label:`Password`,required:!0,rules:[h.minLength(8,`At least 8 characters`)]}),(0,p.jsx)(u,{name:`confirm`,label:`Confirm password`,required:!0,rules:[h.matches(`secret`,`Passwords must match`)]}),(0,p.jsx)(s.Submit,{className:i(),children:`Create account`}),(0,p.jsx)(s.Status,{success:e=>(0,p.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e})})]})}var _=`import { kit } from "@kitora/form/core"
import { PasswordField, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import { buttonVariants } from "@kitora/ui/button"

type Signup = { email: string; secret: string; confirm: string }

const defaultValues: Signup = { email: "", secret: "", confirm: "" }
const { v } = kit<Signup>()

export function SignupRules() {
  // Check a field when it loses focus; once it shows an error, check it again on every keystroke.
  const form = useForm<Signup, Signup, string>({ defaultValues, validateOn: "blur", revalidateOn: "change" })
  return (
    <Form form={form} onSubmit={(values) => \`Account created for \${values.email}\`} className="grid w-full max-w-sm gap-3">
      <TextField name="email" label="Email" type="email" required rules={[v.email("Enter a valid email")]} />
      <PasswordField name="secret" label="Password" required rules={[v.minLength(8, "At least 8 characters")]} />
      {/* A cross-field rule: it compares this field with the password, and runs again whenever the password is checked. */}
      <PasswordField name="confirm" label="Confirm password" required rules={[v.matches("secret", "Passwords must match")]} />
      <Form.Submit className={buttonVariants()}>Create account</Form.Submit>
      <Form.Status<string> success={(message) => <p className="text-sm text-muted-foreground">{message}</p>} />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(_,()=>n(()=>import(`./form-rules-euND_vxH.js`),[]));var v={guests:[{name:`Ada`,email:`ada@example.com`},{name:`Grace`,email:`grace@example.com`}]},{v:y}=o();function b(){return(0,p.jsxs)(s,{form:a({defaultValues:v,validateOn:`change`}),className:`grid w-full max-w-lg gap-3`,children:[(0,p.jsxs)(d,{name:`guests`,label:`Guests`,rowLabel:`Guest`,newRow:{name:``,email:``},min:1,max:4,reorder:!0,rules:[y.unique(`.email`,`Each guest needs their own email`)],children:[(0,p.jsx)(l,{name:`.name`,label:`Name`,required:!0}),(0,p.jsx)(l,{name:`.email`,label:`Email`,type:`email`,rules:[y.email(`Enter a valid email`)]}),(0,p.jsx)(d.RowActions,{move:!0,remove:!0})]}),(0,p.jsx)(d.Add,{to:`guests`,children:`Add guest`})]})}var x=`import { kit } from "@kitora/form/core"
import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Trip = { guests: Array<{ name: string; email: string }> }

const defaultValues: Trip = {
  guests: [
    { name: "Ada", email: "ada@example.com" },
    { name: "Grace", email: "grace@example.com" },
  ],
}
const { v } = kit<Trip>()

export function GuestList() {
  const form = useForm<Trip>({ defaultValues, validateOn: "change" })
  return (
    <Form form={form} className="grid w-full max-w-lg gap-3">
      {/* min and max gate Remove and Add; the rule on the array compares its rows. */}
      <FieldArray
        name="guests"
        label="Guests"
        rowLabel="Guest"
        newRow={{ name: "", email: "" }}
        min={1}
        max={4}
        reorder
        rules={[v.unique(".email", "Each guest needs their own email")]}
      >
        {/* Names that start with "." are relative to the row: guests.0.name, guests.1.name, … */}
        <TextField name=".name" label="Name" required />
        <TextField name=".email" label="Email" type="email" rules={[v.email("Enter a valid email")]} />
        <FieldArray.RowActions move remove />
      </FieldArray>
      <FieldArray.Add to="guests">Add guest</FieldArray.Add>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(x,()=>n(()=>import(`./form-array-BBfgZQjD.js`),[]));var S=e(t(),1),C={username:``},{v:w}=o(),T=async(e,t)=>(await new Promise(e=>setTimeout(e,400)),!t.aborted&&[`ada`,`admin`,`root`].includes(e.toLowerCase()));function E({isTaken:e=T}){let[t]=(0,S.useState)(()=>c().validator(`usernameFree`,{fn:async(t,n,{signal:r})=>await e(String(t),r)?`"${String(t)}" is taken`:void 0}));return(0,p.jsxs)(s,{form:a({defaultValues:C,registry:t,validateOn:`change`}),onSubmit:e=>`@${e.username} is yours`,className:`grid w-full max-w-sm gap-3`,children:[(0,p.jsx)(l,{name:`username`,label:`Username`,description:`Try ada or admin.`,rules:[w.minLength(3,`At least 3 characters`),w.op(`usernameFree`,void 0,{async:{debounceMs:300}})]}),(0,p.jsx)(s.Submit,{className:i(),children:`Claim username`}),(0,p.jsx)(s.Status,{success:e=>(0,p.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e})})]})}var D=`import { useState } from "react"
import { catalogRegistry, kit } from "@kitora/form/core"
import { TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"
import { buttonVariants } from "@kitora/ui/button"

type Account = { username: string }

/** Asks the server whether a username is taken; \`signal\` aborts the request when a newer check replaces it. */
type IsTaken = (name: string, signal: AbortSignal) => Promise<boolean>

const defaultValues: Account = { username: "" }
const { v } = kit<Account>()

// stub: replace with your API (GET /usernames/:name)
const fakeIsTaken: IsTaken = async (name, signal) => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return !signal.aborted && ["ada", "admin", "root"].includes(name.toLowerCase())
}

export function UsernameCheck({ isTaken = fakeIsTaken }: { isTaken?: IsTaken }) {
  // A named validator: the rule refers to it by name, the registry holds the code.
  const [registry] = useState(() =>
    catalogRegistry().validator("usernameFree", {
      fn: async (value, _args, { signal }) => ((await isTaken(String(value), signal)) ? \`"\${String(value)}" is taken\` : undefined),
    }),
  )
  const form = useForm<Account, Account, string>({ defaultValues, registry, validateOn: "change" })
  return (
    <Form form={form} onSubmit={(values) => \`@\${values.username} is yours\`} className="grid w-full max-w-sm gap-3">
      <TextField
        name="username"
        label="Username"
        description="Try ada or admin."
        // The sync rule runs first; the async one waits until typing pauses for 300 ms.
        rules={[v.minLength(3, "At least 3 characters"), v.op("usernameFree", undefined, { async: { debounceMs: 300 } })]}
      />
      <Form.Submit className={buttonVariants()}>Claim username</Form.Submit>
      <Form.Status<string> success={(message) => <p className="text-sm text-muted-foreground">{message}</p>} />
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>n(()=>import(`./form-async-C5HO6ccj.js`),[]));function O(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...f(),...e.components},{Api:n,Relies:r,Snippet:i}=t;return n||A(`Api`,!0),r||A(`Relies`,!0),i||A(`Snippet`,!0),(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(t.p,{children:[`This guide starts where `,(0,p.jsx)(t.a,{href:`/docs/getting-started/first-form`,children:`a first form`}),` ends: `,(0,p.jsx)(t.code,{children:`useForm`}),`, `,(0,p.jsx)(t.code,{children:`Form`}),`, fields with a `,(0,p.jsx)(t.code,{children:`name`}),`, and `,(0,p.jsx)(t.code,{children:`Form.Submit`}),`. It adds the three things most real forms need next, all from `,(0,p.jsx)(n,{package:`@kitora/form`}),`: rules that read other fields, a list of rows the person can grow and reorder, and a check that has to ask your server.`]}),`
`,(0,p.jsx)(t.h2,{children:`Rules and cross-field rules`}),`
`,(0,p.jsxs)(t.p,{children:[`A field's `,(0,p.jsx)(t.code,{children:`rules`}),` are a list built with `,(0,p.jsx)(t.code,{children:`v`}),` from `,(0,p.jsx)(t.code,{children:`kit<YourValues>()`}),`. Built-in rules cover length, ranges, patterns, email and URL; each takes the message to show. A rule can also read another field: `,(0,p.jsx)(t.code,{children:`v.matches("secret")`}),` (the name of the field to compare with) fails until the two values are equal.`]}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`validateOn: "blur"`}),` checks a field when it loses focus, and `,(0,p.jsx)(t.code,{children:`revalidateOn: "change"`}),` checks it again on every keystroke once it shows an error, so an error clears as soon as the value is fixed. A cross-field rule runs again whenever the field it reads is checked: change the password after confirming it, and the confirm field shows the mismatch.`]}),`
`,(0,p.jsx)(i,{title:`Rules that read another field`,source:_,children:(0,p.jsx)(g,{})}),`
`,(0,p.jsx)(t.p,{children:`Try it: type a short password and leave the field, fix it, confirm it, then change the password again and leave the field. Submit stays held back until every rule passes.`}),`
`,(0,p.jsx)(t.h2,{children:`Field arrays`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`FieldArray`}),` repeats its children once per row of an array value. Inside it, a name that starts with a dot is relative to the row, so `,(0,p.jsx)(t.code,{children:`.name`}),` is `,(0,p.jsx)(t.code,{children:`guests.0.name`}),` in the first row. `,(0,p.jsx)(t.code,{children:`FieldArray.Add`}),` appends `,(0,p.jsx)(t.code,{children:`newRow`}),`, and `,(0,p.jsx)(t.code,{children:`FieldArray.RowActions`}),` gives each row its Remove and move up / move down buttons, named for the row ("Remove guest 2").`]}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`min`}),` and `,(0,p.jsx)(t.code,{children:`max`}),` turn Remove and Add off at the bounds, with the reason on the button. `,(0,p.jsx)(t.code,{children:`reorder`}),` adds a handle to each row: press Space on it, move with the arrow keys, and press Space again to drop. A rule on the array itself, like `,(0,p.jsx)(t.code,{children:`v.unique(".email")`}),`, compares the rows with each other.`]}),`
`,(0,p.jsx)(i,{title:`A guest list`,source:x,children:(0,p.jsx)(b,{})}),`
`,(0,p.jsx)(t.h2,{children:`Async validation`}),`
`,(0,p.jsxs)(t.p,{children:[`A check that asks your server is a named validator: you register its code in a registry with `,(0,p.jsx)(t.code,{children:`catalogRegistry().validator(name, { fn })`}),`, pass the registry to `,(0,p.jsx)(t.code,{children:`useForm`}),`, and refer to it in `,(0,p.jsx)(t.code,{children:`rules`}),` with `,(0,p.jsx)(t.code,{children:`v.op(name)`}),`. Its function gets the value and an `,(0,p.jsx)(t.code,{children:`AbortSignal`}),`, and returns a message when the value fails.`]}),`
`,(0,p.jsxs)(t.p,{children:[`With `,(0,p.jsx)(t.code,{children:`async: { debounceMs }`}),` the check waits until typing pauses, so fast typing asks once, for the last value. A newer check aborts the one before it, and a late answer to an aborted check is dropped. While a check runs, the field is marked busy (`,(0,p.jsx)(t.code,{children:`aria-busy`}),`). Submit runs the check too, and holds back while the name is taken.`]}),`
`,(0,p.jsx)(i,{title:`Is this username free?`,source:D,children:(0,p.jsx)(E,{})}),`
`,(0,p.jsxs)(t.p,{children:[`The sync rule comes first in the list, so names shorter than three letters never reach the server. The gallery has more of each: `,(0,p.jsx)(t.a,{href:`/kits/form/validation`,children:`validation`}),`, `,(0,p.jsx)(t.a,{href:`/kits/form/array`,children:`field arrays`}),`, `,(0,p.jsx)(t.a,{href:`/kits/form/reorder`,children:`reordering`}),` and `,(0,p.jsx)(t.a,{href:`/kits/form/async`,children:`async data`}),`.`]}),`
`,(0,p.jsx)(t.h2,{children:`Spacing`}),`
`,(0,p.jsxs)(t.p,{children:[`Fields stand `,(0,p.jsx)(t.code,{children:`--form-field-gap`}),` apart: four of the theme's spacing units, so 16px at compact density and about 19px at comfortable, with a field's help line 4px under its control. The `,(0,p.jsx)(t.code,{children:`Form`}),` stack, `,(0,p.jsx)(t.code,{children:`FormGrid`}),`, `,(0,p.jsx)(t.code,{children:`Section`}),` and `,(0,p.jsx)(t.code,{children:`FormDialog`}),` all read it; `,(0,p.jsx)(t.code,{children:`FieldConfigProvider density`}),` steps it (`,(0,p.jsx)(t.code,{children:`sm`}),`, `,(0,p.jsx)(t.code,{children:`md`}),`, `,(0,p.jsx)(t.code,{children:`lg`}),`), and setting the variable on any wrapper changes it there. A select, combobox or multi-select with 100 options or more draws only the rows in view.`]}),`
`,(0,p.jsx)(t.h2,{children:`Wizards, choice cards and fields from a server`}),`
`,(0,p.jsxs)(t.p,{children:[`A `,(0,p.jsx)(t.code,{children:`Wizard`}),` splits one form into steps; `,(0,p.jsx)(t.code,{children:`WizardNav`}),` draws Back, Next and the last step's submit. On the first step there is nothing to go back to: `,(0,p.jsx)(t.code,{children:`first="hidden"`}),` leaves Back out, and `,(0,p.jsx)(t.code,{children:`first={{ cancel: { onClick } }}`}),` puts a Cancel there that leaves the flow (back to a list, or closing the sheet the wizard sits in). See `,(0,p.jsx)(t.a,{href:`/kits/form/basics-structure`,children:`a wizard you can leave`}),`.`]}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`WizardProgress`}),` lists the steps. A step the wizard lets a person open (an earlier one, or with `,(0,p.jsx)(t.code,{children:`order="free"`}),` any one) is one click target over its circle and title: the pointer cursor, a rounded fill on hover, the title underlined and Button's focus ring, the same look as feedback's `,(0,p.jsx)(t.code,{children:`Steps`}),`; its name reads "Account (complete, go to this step)". The current step and the ones not reached yet keep their look. `,(0,p.jsx)(t.code,{children:`classNames`}),` takes a class per part (`,(0,p.jsx)(t.code,{children:`item`}),`, `,(0,p.jsx)(t.code,{children:`trigger`}),`, `,(0,p.jsx)(t.code,{children:`indicator`}),`, `,(0,p.jsx)(t.code,{children:`title`}),`, `,(0,p.jsx)(t.code,{children:`separator`}),`), and every part carries `,(0,p.jsx)(t.code,{children:`data-state`}),` (`,(0,p.jsx)(t.code,{children:`current`}),`, `,(0,p.jsx)(t.code,{children:`complete`}),`, `,(0,p.jsx)(t.code,{children:`skipped`}),`, `,(0,p.jsx)(t.code,{children:`upcoming`}),`) and, on a step that opens, `,(0,p.jsx)(t.code,{children:`data-reachable`}),`, so `,(0,p.jsx)(t.code,{children:`classNames={{ trigger: "data-reachable:hover:bg-primary/10" }}`}),` tunes only the steps that open. The fill is the design language's `,(0,p.jsx)(t.code,{children:`list`}),` slot hover, the one clickable list rows use.`]}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`RadioCardsField`}),` and `,(0,p.jsx)(t.code,{children:`CheckboxCardsField`}),` draw options as cards. Give options a `,(0,p.jsx)(t.code,{children:`group`}),` and consecutive options of a group sit under its heading; from eight options a filter box appears (force it with `,(0,p.jsx)(t.code,{children:`searchable`}),`), matching the label, the description and the group. A chosen card stays shown while the filter would hide it. See `,(0,p.jsx)(t.a,{href:`/kits/form/choices`,children:`grouped cards`}),`.`]}),`
`,(0,p.jsxs)(t.p,{children:[`When a step's fields depend on an earlier choice and a server describes them, build a definition from that description at run time and draw it with `,(0,p.jsx)(t.code,{children:`AutoFields def={definition} scope="values"`}),` inside the step: the fields join the wizard's own form, Next checks them, and choosing another type replaces them and clears the old values. On the server, `,(0,p.jsx)(t.code,{children:`embedDef(definition, "values")`}),` puts the same fields in the definition `,(0,p.jsx)(t.code,{children:`validateValues`}),` checks. See `,(0,p.jsx)(t.a,{href:`/kits/form/autoform`,children:`auto fields in a wizard step`}),`.`]}),`
`,(0,p.jsx)(t.h2,{children:`Passwords, tokens and keys`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`PasswordField`}),` is for the user's own login password: it tells the browser it is one (`,(0,p.jsx)(t.code,{children:`autocomplete="current-password"`}),`, or `,(0,p.jsx)(t.code,{children:`new-password`}),` with `,(0,p.jsx)(t.code,{children:`new`}),`), so password managers save and fill it. An API token, an app secret or a signing key is not a login password; a manager that takes it for one may open its pop-up over a pasted token and lose the paste. Use `,(0,p.jsx)(t.code,{children:`SecretField`}),` (or ui's `,(0,p.jsx)(t.code,{children:`SecretInput`}),`) for those: the same eye, `,(0,p.jsx)(t.code,{children:`autocomplete="off"`}),` and the managers' ignore hints, no spell check, autocorrect or capitalisation, and `,(0,p.jsx)(t.code,{children:`pasteButton`}),` for a one-click paste that says in place when the browser refuses the clipboard. Both are sensitive by default: redacted by `,(0,p.jsx)(t.code,{children:`serialize({ redact: true })`}),` and kept out of drafts and other tabs, while the submit gets the real value. In a definition, `,(0,p.jsx)(t.code,{children:`f.secret(name)`}),` draws a `,(0,p.jsx)(t.code,{children:`SecretField`}),`. See `,(0,p.jsx)(t.a,{href:`/kits/form/autoform`,children:`auto fields in a wizard step`}),`, whose access key is one.`]}),`
`,(0,p.jsxs)(t.p,{children:[`How the value is hidden is `,(0,p.jsx)(t.code,{children:`masking`}),`. The default, `,(0,p.jsx)(t.code,{children:`"password"`}),`, is a password input: every browser masks it and a screen reader announces it as protected, which is right for most apps. Pick `,(0,p.jsx)(t.code,{children:`"text"`}),` when a browser's own password manager keeps offering to save tokens (Chrome's treats any password input as a candidate, whatever `,(0,p.jsx)(t.code,{children:`autocomplete`}),` says): the input is `,(0,p.jsx)(t.code,{children:`type="text"`}),` and CSS draws its characters as discs (`,(0,p.jsx)(t.code,{children:`-webkit-text-security: disc`}),`, and the standard `,(0,p.jsx)(t.code,{children:`text-security`}),` where a browser has it), so no manager, built-in or extension, sees a credential. Its limit: a screen reader is not told a text input is protected and can read the value aloud, so the input's description says "Hidden on screen only. A screen reader can read this value aloud." (`,(0,p.jsx)(t.code,{children:`secret.maskingHint`}),` in the catalog). Chrome, Edge, Safari and Firefox (checked in 141) mask a text input this way; a browser that knows neither property (an older engine) gets a password input at run time, so the value never shows in clear while the eye is off, and the server render is a password input until the browser has been checked. In both modes the eye, the paste button, sensitivity and the not-a-credential attributes are the same, Ctrl+V pastes, and copy, cut and drag are refused while the value is hidden. Set it per field (`,(0,p.jsx)(t.code,{children:`<SecretField masking="text" />`}),`, `,(0,p.jsx)(t.code,{children:`f.secret(name, { props: { masking: "text" } })`}),`) or once for every secret field below a `,(0,p.jsx)(t.code,{children:`FieldConfigProvider secretMasking="text"`}),`.`]}),`
`,(0,p.jsx)(t.h2,{children:`Help beside a field's label`}),`
`,(0,p.jsxs)(t.p,{children:[`A field's longer help (what it is, what it is for, an example, what cannot change later, a link to read more) goes in `,(0,p.jsx)(t.code,{children:`help`}),`, as data: `,(0,p.jsx)(t.code,{children:`<TextField name="bucket" label="Bucket" help={{ title: "Bucket", body: "…", sections: [{ title: "Example", body: "acme-exports" }], links: [{ label: "Storage guide", href: "https://example.com/docs" }] }} />`}),`. The field draws a "?" right after the label and the required marker, outside the `,(0,p.jsx)(t.code,{children:`<label>`}),`, so the control's name stays "Bucket" (a test's `,(0,p.jsx)(t.code,{children:`getByRole("textbox", { name: "Bucket" })`}),` finds it, and the button reads "About Bucket"). It opens ui's `,(0,p.jsx)(t.code,{children:`ContextualHelp`}),`: a non-modal panel named by its title, above and start-aligned so the field stays in view, 20rem wide and never wider than the screen, scrolling when long; an external link opens a new tab and says so. Every text is a string or `,(0,p.jsx)(t.code,{children:`{ t, default }`}),`, so a definition holds the same help (`,(0,p.jsx)(t.code,{children:`f.text("bucket", { help })`}),`), `,(0,p.jsx)(t.code,{children:`toJSON`}),` keeps it, `,(0,p.jsx)(t.code,{children:`fromJSON`}),` checks it (and refuses a `,(0,p.jsx)(t.code,{children:`javascript:`}),` link), and `,(0,p.jsx)(t.code,{children:`AutoForm`}),` / `,(0,p.jsx)(t.code,{children:`AutoFields`}),` draw it. See `,(0,p.jsx)(t.a,{href:`/kits/form/fields`,children:`help beside the label`}),`.`]}),`
`,(0,p.jsx)(t.h3,{children:`Customise it`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Any node on the label's line.`}),` `,(0,p.jsx)(t.code,{children:`labelAddon`}),` takes a node after the label (a "Beta" badge, a "Why?" link, a counter); `,(0,p.jsx)(t.code,{children:`labelEnd`}),` puts one at the far end of the row ("Forgot password?"). Both stay outside the `,(0,p.jsx)(t.code,{children:`<label>`}),`, in every label placement and in a group's legend.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`How the panel looks.`}),` The help data takes the part's settings too: `,(0,p.jsx)(t.code,{children:`side`}),`, `,(0,p.jsx)(t.code,{children:`align`}),`, `,(0,p.jsx)(t.code,{children:`width`}),`, `,(0,p.jsx)(t.code,{children:`maxHeight`}),`, `,(0,p.jsx)(t.code,{children:`arrow`}),`, `,(0,p.jsx)(t.code,{children:`closeButton`}),`, `,(0,p.jsx)(t.code,{children:`openOnHover`}),`, and `,(0,p.jsx)(t.code,{children:`label`}),` for the button's name.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Inline instead of a popover.`}),` `,(0,p.jsx)(t.code,{children:`display: "inline"`}),` in the data, or `,(0,p.jsx)(t.code,{children:`helpDisplay="inline"`}),` on the field, draws the help under the field in place of the description (it describes the control), for apps or screens that prefer no popovers.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Three levels.`}),` A field's own `,(0,p.jsx)(t.code,{children:`renderHelp`}),` and `,(0,p.jsx)(t.code,{children:`helpDisplay`}),` win over its form's (`,(0,p.jsx)(t.code,{children:`<Form>`}),`, `,(0,p.jsx)(t.code,{children:`<AutoForm>`}),`, `,(0,p.jsx)(t.code,{children:`<AutoFields>`}),` take both), which win over the app's `,(0,p.jsx)(t.code,{children:`FieldConfigProvider`}),` (`,(0,p.jsx)(t.code,{children:`renderHelp`}),`, `,(0,p.jsx)(t.code,{children:`helpDisplay`}),`, and `,(0,p.jsx)(t.code,{children:`helpProps`}),` for every "?" below: icon, size, trigger, width, words). A `,(0,p.jsx)(t.code,{children:`renderHelp`}),` hook gets the field's name, label, help data, the definition's node and `,(0,p.jsx)(t.code,{children:`defaultRender()`}),` (what the next level down draws); it returns a node, or `,(0,p.jsx)(t.code,{children:`null`}),` to draw nothing, and is called for fields without help too.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The part itself.`}),` In JSX, `,(0,p.jsx)(t.code,{children:`labelAddon={<FieldHelpButton help={…} />}`}),` draws the same "?" by hand, and any `,(0,p.jsx)(t.code,{children:`ContextualHelp`}),` goes there: its short form takes `,(0,p.jsx)(t.code,{children:`trigger`}),` (an "i" icon, a text link, a badge), `,(0,p.jsx)(t.code,{children:`icon`}),`, `,(0,p.jsx)(t.code,{children:`size`}),`, `,(0,p.jsx)(t.code,{children:`open`}),` / `,(0,p.jsx)(t.code,{children:`onOpenChange`}),`, `,(0,p.jsx)(t.code,{children:`renderSection`}),`, `,(0,p.jsx)(t.code,{children:`renderLink`}),`, `,(0,p.jsx)(t.code,{children:`footer`}),` and `,(0,p.jsx)(t.code,{children:`classNames`}),` per part; its parts (`,(0,p.jsx)(t.code,{children:`ContextualHelpRoot`}),`, `,(0,p.jsx)(t.code,{children:`Trigger`}),`, `,(0,p.jsx)(t.code,{children:`Panel`}),`, `,(0,p.jsx)(t.code,{children:`Title`}),`, `,(0,p.jsx)(t.code,{children:`Body`}),`, `,(0,p.jsx)(t.code,{children:`Section`}),`, `,(0,p.jsx)(t.code,{children:`Links`}),`, `,(0,p.jsx)(t.code,{children:`Link`}),`, `,(0,p.jsx)(t.code,{children:`Footer`}),`, `,(0,p.jsx)(t.code,{children:`Close`}),`) compose any content, and a function or lazy child loads on first open. See the `,(0,p.jsx)(t.a,{href:`/components/contextual-help`,children:`ContextualHelp page`}),`.`]}),`
`]}),`
`,(0,p.jsx)(r,{on:[`packages/form/src/fields/fields-extra.tsx`,`packages/ui/src/secret-input.tsx`,`packages/ui/src/password-input.tsx`,`packages/form/src/fields/field-config.tsx`,`packages/form/src/auto/widgets.tsx`,`packages/form/src/core/model/types.ts`,`packages/form/src/core/model/builders.ts`,`packages/form/src/core/model/runtime.ts`,`packages/form/src/react/field-array.tsx`,`packages/form/src/fields/field-array.tsx`,`packages/form/src/fields/wizard-chrome.tsx`,`packages/ui/src/utils.ts`,`packages/form/src/fields/choice.tsx`,`packages/form/src/auto/auto-form.tsx`,`packages/form/src/core/model/embed.ts`,`src/docs/examples/__tests__/forms.test.tsx`,`packages/ui/src/contextual-help.tsx`,`packages/form/src/fields/field-help.tsx`,`packages/form/src/fields/field-shell.tsx`,`packages/form/src/react/help.tsx`,`packages/form/src/core/model/json.ts`]})]})}function k(e={}){let{wrapper:t}={...f(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(O,{...e})}):O(e)}function A(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{k as default};