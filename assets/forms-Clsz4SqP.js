import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{Qc as t,hi as n,mi as r,nl as i,zc as a}from"./index-5_MGVkUx.js";import{G as o,T as s,W as c,d as l,r as u}from"./components-B6t8m90m.js";import{a as d,n as f}from"./fields-BDrGH70V.js";import{r as p}from"./fields-extra-HAQnwm68.js";import{t as m}from"./field-array-vtKBnOB_.js";import{n as h}from"./lib-C83ue_hT.js";import{n as g,t as _}from"./model-texts-B2qF4eSJ.js";var v=t(),y={email:``,secret:``,confirm:``},{v:b}=c();function x(){return(0,v.jsxs)(u,{form:s({defaultValues:y,validateOn:`blur`,revalidateOn:`change`}),onSubmit:e=>`Account created for ${e.email}`,className:`grid w-full max-w-sm gap-3`,children:[(0,v.jsx)(d,{name:`email`,label:`Email`,type:`email`,required:!0,rules:[b.email(`Enter a valid email`)]}),(0,v.jsx)(p,{name:`secret`,label:`Password`,required:!0,rules:[b.minLength(8,`At least 8 characters`)]}),(0,v.jsx)(p,{name:`confirm`,label:`Confirm password`,required:!0,rules:[b.matches(`secret`,`Passwords must match`)]}),(0,v.jsx)(u.Submit,{className:n(),children:`Create account`}),(0,v.jsx)(u.Status,{success:e=>(0,v.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e})})]})}var S=`import { kit } from "@kitora/form/core"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>a(()=>import(`./form-rules-BFBxSYG9.js`),[]));var C={guests:[{name:`Ada`,email:`ada@example.com`},{name:`Grace`,email:`grace@example.com`}]},{v:w}=c();function T(){return(0,v.jsxs)(u,{form:s({defaultValues:C,validateOn:`change`}),className:`grid w-full max-w-lg gap-3`,children:[(0,v.jsxs)(m,{name:`guests`,label:`Guests`,rowLabel:`Guest`,newRow:{name:``,email:``},min:1,max:4,reorder:!0,rules:[w.unique(`.email`,`Each guest needs their own email`)],children:[(0,v.jsx)(d,{name:`.name`,label:`Name`,required:!0}),(0,v.jsx)(d,{name:`.email`,label:`Email`,type:`email`,rules:[w.email(`Enter a valid email`)]}),(0,v.jsx)(m.RowActions,{move:!0,remove:!0})]}),(0,v.jsx)(m.Add,{to:`guests`,children:`Add guest`})]})}var E=`import { kit } from "@kitora/form/core"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>a(()=>import(`./form-array-CPA8Gm6L.js`),[]));var D=[{name:`requests`,label:`Requests per minute`,suggested:60},{name:`exports`,label:`Exports per day`,suggested:5},{name:`seats`,label:`Seats`,suggested:10}];function O(){let e=s({defaultValues:{limits:{}}}),t=l(e,`limits.requests`);return(0,v.jsxs)(u,{form:e,className:`grid w-full max-w-sm gap-3`,children:[D.map(e=>(0,v.jsx)(f,{name:`limits.${e.name}`,label:e.label},e.name)),(0,v.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,v.jsx)(r,{type:`button`,variant:`outline`,onClick:()=>{for(let t of D)e.setValue(`limits.${t.name}`,t.suggested)},children:`Use the suggested limits`}),(0,v.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:t===void 0?`No request limit yet`:`${t} requests a minute`})]})]})}var k=`import { NumberField } from "@kitora/form/fields"
import { Form, useForm, useFormValue } from "@kitora/form/react"
import { Button } from "@kitora/ui/button"

// The limits a server describes: their names are known only at run time.
const described = [
  { name: "requests", label: "Requests per minute", suggested: 60 },
  { name: "exports", label: "Exports per day", suggested: 5 },
  { name: "seats", label: "Seats", suggested: 10 },
]

type Plan = { limits: Record<string, number> }

export function PlanLimits() {
  const form = useForm<Plan>({ defaultValues: { limits: {} } })
  // A template path reads one key, typed as the record's value: number.
  const requests = useFormValue(form, "limits.requests")
  const suggest = () => {
    // Each write is checked: a string here would not compile.
    for (const limit of described) form.setValue(\`limits.\${limit.name}\`, limit.suggested)
  }
  return (
    <Form form={form} className="grid w-full max-w-sm gap-3">
      {described.map((limit) => (
        <NumberField key={limit.name} name={\`limits.\${limit.name}\`} label={limit.label} />
      ))}
      <div className="flex items-center gap-3">
        <Button type="button" variant="outline" onClick={suggest}>
          Use the suggested limits
        </Button>
        <p className="text-sm text-muted-foreground">{requests === undefined ? "No request limit yet" : \`\${requests} requests a minute\`}</p>
      </div>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>a(()=>import(`./form-record-CUAUUE5y.js`),[]));var A=e(i(),1),j={username:``},{v:M}=c(),N=async(e,t)=>(await new Promise(e=>setTimeout(e,400)),!t.aborted&&[`ada`,`admin`,`root`].includes(e.toLowerCase()));function P({isTaken:e=N}){let[t]=(0,A.useState)(()=>o().validator(`usernameFree`,{fn:async(t,n,{signal:r})=>await e(String(t),r)?`"${String(t)}" is taken`:void 0}));return(0,v.jsxs)(u,{form:s({defaultValues:j,registry:t,validateOn:`change`}),onSubmit:e=>`@${e.username} is yours`,className:`grid w-full max-w-sm gap-3`,children:[(0,v.jsx)(d,{name:`username`,label:`Username`,description:`Try ada or admin.`,rules:[M.minLength(3,`At least 3 characters`),M.op(`usernameFree`,void 0,{async:{debounceMs:300}})]}),(0,v.jsx)(u.Submit,{className:n(),children:`Claim username`}),(0,v.jsx)(u.Status,{success:e=>(0,v.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e})})]})}var F=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>a(()=>import(`./form-async-D27Fl1Tz.js`),[]));function I(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...h(),...e.components},{Api:n,Relies:r,Snippet:i}=t;return n||R(`Api`,!0),r||R(`Relies`,!0),i||R(`Snippet`,!0),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(t.p,{children:[`This guide starts where `,(0,v.jsx)(t.a,{href:`/docs/getting-started/first-form`,children:`a first form`}),` ends: `,(0,v.jsx)(t.code,{children:`useForm`}),`, `,(0,v.jsx)(t.code,{children:`Form`}),`, fields with a `,(0,v.jsx)(t.code,{children:`name`}),`, and `,(0,v.jsx)(t.code,{children:`Form.Submit`}),`. It adds what most real forms need next, all from `,(0,v.jsx)(n,{package:`@kitora/form`}),`: rules that read other fields, a list of rows the person can grow and reorder, fields whose names a server sends, and a check that has to ask your server.`]}),`
`,(0,v.jsx)(t.h2,{children:`Rules and cross-field rules`}),`
`,(0,v.jsxs)(t.p,{children:[`A field's `,(0,v.jsx)(t.code,{children:`rules`}),` are a list built with `,(0,v.jsx)(t.code,{children:`v`}),` from `,(0,v.jsx)(t.code,{children:`kit<YourValues>()`}),`. Built-in rules cover length, ranges, patterns, email and URL; each takes the message to show. A rule can also read another field: `,(0,v.jsx)(t.code,{children:`v.matches("secret")`}),` (the name of the field to compare with) fails until the two values are equal.`]}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`validateOn: "blur"`}),` checks a field when it loses focus, and `,(0,v.jsx)(t.code,{children:`revalidateOn: "change"`}),` checks it again on every keystroke once it shows an error, so an error clears as soon as the value is fixed. A cross-field rule runs again whenever the field it reads is checked: change the password after confirming it, and the confirm field shows the mismatch.`]}),`
`,(0,v.jsx)(i,{title:`Rules that read another field`,source:S,children:(0,v.jsx)(x,{})}),`
`,(0,v.jsx)(t.p,{children:`Try it: type a short password and leave the field, fix it, confirm it, then change the password again and leave the field. Submit stays held back until every rule passes.`}),`
`,(0,v.jsx)(t.h2,{children:`Field arrays`}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`FieldArray`}),` repeats its children once per row of an array value. Inside it, a name that starts with a dot is relative to the row, so `,(0,v.jsx)(t.code,{children:`.name`}),` is `,(0,v.jsx)(t.code,{children:`guests.0.name`}),` in the first row. `,(0,v.jsx)(t.code,{children:`FieldArray.Add`}),` appends `,(0,v.jsx)(t.code,{children:`newRow`}),`, and `,(0,v.jsx)(t.code,{children:`FieldArray.RowActions`}),` gives each row its Remove and move up / move down buttons, named for the row ("Remove guest 2").`]}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`min`}),` and `,(0,v.jsx)(t.code,{children:`max`}),` turn Remove and Add off at the bounds, with the reason on the button. `,(0,v.jsx)(t.code,{children:`reorder`}),` adds a handle to each row: press Space on it, move with the arrow keys, and press Space again to drop. A rule on the array itself, like `,(0,v.jsx)(t.code,{children:`v.unique(".email")`}),`, compares the rows with each other.`]}),`
`,(0,v.jsx)(i,{title:`A guest list`,source:E,children:(0,v.jsx)(T,{})}),`
`,(0,v.jsx)(t.h2,{children:`Fields keyed by a name from a server`}),`
`,(0,v.jsxs)(t.p,{children:[`When a server describes the fields (a plan's limits, a connector's settings), their names are known only at run time. Keep them in one record, `,(0,v.jsx)(t.code,{children:`limits: Record<string, number>`}),`, and address a key with a template path: `,(0,v.jsx)(t.code,{children:"form.setValue(`limits.${name}`, 10)"}),`, `,(0,v.jsx)(t.code,{children:"useFormValue(form, `limits.${name}`)"}),` and `,(0,v.jsx)(t.code,{children:"name={`limits.${name}`}"}),` on a field. The path is typed: the value must be the record's value type (a number here), and a misspelt record name (`,(0,v.jsx)(t.code,{children:`limitz`}),`) does not compile. No cast is needed.`]}),`
`,(0,v.jsxs)(t.p,{children:[`Two things to know. A path built in a ternary needs `,(0,v.jsx)(t.code,{children:`as const`}),` on each branch (`,(0,v.jsx)(t.code,{children:"flag ? (`limits.${name}` as const) : (`extra.${name}` as const)"}),`): without it TypeScript widens the template to `,(0,v.jsx)(t.code,{children:`string`}),`, which is not a form path. And a key can hold dots, so after the key only the value is checked: a misspelt property below an object-valued key (`,(0,v.jsx)(t.code,{children:"`owners.${name}.emial`"}),`) resolves to `,(0,v.jsx)(t.code,{children:`never`}),`, so writing it fails but reading it does not. A key nobody has written yet reads `,(0,v.jsx)(t.code,{children:`undefined`}),`; give the record its keys in `,(0,v.jsx)(t.code,{children:`defaultValues`}),` when every read needs a value. Keys are plain names: a dot inside one would split it into two segments.`]}),`
`,(0,v.jsx)(i,{title:`Limits a server describes`,source:k,children:(0,v.jsx)(O,{})}),`
`,(0,v.jsx)(t.h2,{children:`Async validation`}),`
`,(0,v.jsxs)(t.p,{children:[`A check that asks your server is a named validator: you register its code in a registry with `,(0,v.jsx)(t.code,{children:`catalogRegistry().validator(name, { fn })`}),`, pass the registry to `,(0,v.jsx)(t.code,{children:`useForm`}),`, and refer to it in `,(0,v.jsx)(t.code,{children:`rules`}),` with `,(0,v.jsx)(t.code,{children:`v.op(name)`}),`. Its function gets the value and an `,(0,v.jsx)(t.code,{children:`AbortSignal`}),`, and returns a message when the value fails.`]}),`
`,(0,v.jsxs)(t.p,{children:[`With `,(0,v.jsx)(t.code,{children:`async: { debounceMs }`}),` the check waits until typing pauses, so fast typing asks once, for the last value. A newer check aborts the one before it, and a late answer to an aborted check is dropped. While a check runs, the field is marked busy (`,(0,v.jsx)(t.code,{children:`aria-busy`}),`). Submit runs the check too, and holds back while the name is taken.`]}),`
`,(0,v.jsx)(i,{title:`Is this username free?`,source:F,children:(0,v.jsx)(P,{})}),`
`,(0,v.jsxs)(t.p,{children:[`The sync rule comes first in the list, so names shorter than three letters never reach the server. The gallery has more of each: `,(0,v.jsx)(t.a,{href:`/kits/form/validation`,children:`validation`}),`, `,(0,v.jsx)(t.a,{href:`/kits/form/array`,children:`field arrays`}),`, `,(0,v.jsx)(t.a,{href:`/kits/form/reorder`,children:`reordering`}),` and `,(0,v.jsx)(t.a,{href:`/kits/form/async`,children:`async data`}),`.`]}),`
`,(0,v.jsx)(t.h2,{children:`Spacing`}),`
`,(0,v.jsxs)(t.p,{children:[`Fields stand `,(0,v.jsx)(t.code,{children:`--form-field-gap`}),` apart: four of the theme's spacing units, so 16px at compact density and about 19px at comfortable, with a field's help line 4px under its control. The `,(0,v.jsx)(t.code,{children:`Form`}),` stack, `,(0,v.jsx)(t.code,{children:`FormGrid`}),`, `,(0,v.jsx)(t.code,{children:`Section`}),` and `,(0,v.jsx)(t.code,{children:`FormDialog`}),` all read it; `,(0,v.jsx)(t.code,{children:`FieldConfigProvider density`}),` steps it (`,(0,v.jsx)(t.code,{children:`sm`}),`, `,(0,v.jsx)(t.code,{children:`md`}),`, `,(0,v.jsx)(t.code,{children:`lg`}),`), and setting the variable on any wrapper changes it there. A select, combobox or multi-select with 100 options or more draws only the rows in view.`]}),`
`,(0,v.jsx)(t.h2,{children:`Wizards, choice cards and fields from a server`}),`
`,(0,v.jsxs)(t.p,{children:[`A `,(0,v.jsx)(t.code,{children:`Wizard`}),` splits one form into steps; `,(0,v.jsx)(t.code,{children:`WizardNav`}),` draws Back, Next and the last step's submit. On the first step there is nothing to go back to: `,(0,v.jsx)(t.code,{children:`first="hidden"`}),` leaves Back out, and `,(0,v.jsx)(t.code,{children:`first={{ cancel: { onClick } }}`}),` puts a Cancel there that leaves the flow (back to a list, or closing the sheet the wizard sits in). See `,(0,v.jsx)(t.a,{href:`/kits/form/basics-structure`,children:`a wizard you can leave`}),`.`]}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`WizardProgress`}),` lists the steps. A step the wizard lets a person open (an earlier one, or with `,(0,v.jsx)(t.code,{children:`order="free"`}),` any one) is one click target over its circle and title: the pointer cursor, a rounded fill on hover, the title underlined and Button's focus ring, the same look as feedback's `,(0,v.jsx)(t.code,{children:`Steps`}),`; its name reads "Account (complete, go to this step)". The current step and the ones not reached yet keep their look. `,(0,v.jsx)(t.code,{children:`classNames`}),` takes a class per part (`,(0,v.jsx)(t.code,{children:`item`}),`, `,(0,v.jsx)(t.code,{children:`trigger`}),`, `,(0,v.jsx)(t.code,{children:`indicator`}),`, `,(0,v.jsx)(t.code,{children:`title`}),`, `,(0,v.jsx)(t.code,{children:`separator`}),`), and every part carries `,(0,v.jsx)(t.code,{children:`data-state`}),` (`,(0,v.jsx)(t.code,{children:`current`}),`, `,(0,v.jsx)(t.code,{children:`complete`}),`, `,(0,v.jsx)(t.code,{children:`skipped`}),`, `,(0,v.jsx)(t.code,{children:`upcoming`}),`) and, on a step that opens, `,(0,v.jsx)(t.code,{children:`data-reachable`}),`, so `,(0,v.jsx)(t.code,{children:`classNames={{ trigger: "data-reachable:hover:bg-primary/10" }}`}),` tunes only the steps that open. The fill is the design language's `,(0,v.jsx)(t.code,{children:`list`}),` slot hover, the one clickable list rows use.`]}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`RadioCardsField`}),` and `,(0,v.jsx)(t.code,{children:`CheckboxCardsField`}),` draw options as cards. Give options a `,(0,v.jsx)(t.code,{children:`group`}),` and consecutive options of a group sit under its heading; from eight options a filter box appears (force it with `,(0,v.jsx)(t.code,{children:`searchable`}),`), matching the label, the description and the group. A chosen card stays shown while the filter would hide it. An option's `,(0,v.jsx)(t.code,{children:`help`}),` (the same data as a field's `,(0,v.jsx)(t.code,{children:`help`}),`) draws a "?" beside its card, outside the radio or checkbox, so it never joins the card's name and pressing it never picks the card; `,(0,v.jsx)(t.code,{children:`descriptionLines`}),` clamps the descriptions to 1–3 lines with the whole text kept for screen readers and in a tooltip. A definition's options carry `,(0,v.jsx)(t.code,{children:`description`}),`, `,(0,v.jsx)(t.code,{children:`meta`}),`, `,(0,v.jsx)(t.code,{children:`help`}),` and `,(0,v.jsx)(t.code,{children:`disabled`}),` to the cards. See `,(0,v.jsx)(t.a,{href:`/kits/form/choices`,children:`grouped cards`}),`.`]}),`
`,(0,v.jsxs)(t.p,{children:[`When a step's fields depend on an earlier choice and a server describes them, build a definition from that description at run time and draw it with `,(0,v.jsx)(t.code,{children:`AutoFields def={definition} scope="values"`}),` inside the step: the fields join the wizard's own form, Next checks them, and choosing another type replaces them and clears the old values. On the server, `,(0,v.jsx)(t.code,{children:`embedDef(definition, "values")`}),` puts the same fields in the definition `,(0,v.jsx)(t.code,{children:`validateValues`}),` checks. See `,(0,v.jsx)(t.a,{href:`/kits/form/autoform`,children:`auto fields in a wizard step`}),`.`]}),`
`,(0,v.jsx)(t.h2,{children:`Passwords, tokens and keys`}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`PasswordField`}),` is for the user's own login password: it tells the browser it is one (`,(0,v.jsx)(t.code,{children:`autocomplete="current-password"`}),`, or `,(0,v.jsx)(t.code,{children:`new-password`}),` with `,(0,v.jsx)(t.code,{children:`new`}),`), so password managers save and fill it. An API token, an app secret or a signing key is not a login password; a manager that takes it for one may open its pop-up over a pasted token and lose the paste. Use `,(0,v.jsx)(t.code,{children:`SecretField`}),` (or ui's `,(0,v.jsx)(t.code,{children:`SecretInput`}),`) for those: the same eye, `,(0,v.jsx)(t.code,{children:`autocomplete="off"`}),` and the managers' ignore hints, no spell check, autocorrect or capitalisation, and `,(0,v.jsx)(t.code,{children:`pasteButton`}),` for a one-click paste that says in place when the browser refuses the clipboard. Both are sensitive by default: redacted by `,(0,v.jsx)(t.code,{children:`serialize({ redact: true })`}),` and kept out of drafts and other tabs, while the submit gets the real value. In a definition, `,(0,v.jsx)(t.code,{children:`f.secret(name)`}),` draws a `,(0,v.jsx)(t.code,{children:`SecretField`}),`. See `,(0,v.jsx)(t.a,{href:`/kits/form/autoform`,children:`auto fields in a wizard step`}),`, whose access key is one.`]}),`
`,(0,v.jsxs)(t.p,{children:[`How the value is hidden is `,(0,v.jsx)(t.code,{children:`masking`}),`. The default, `,(0,v.jsx)(t.code,{children:`"password"`}),`, is a password input: every browser masks it and a screen reader announces it as protected, which is right for most apps. Pick `,(0,v.jsx)(t.code,{children:`"text"`}),` when a browser's own password manager keeps offering to save tokens (Chrome's treats any password input as a candidate, whatever `,(0,v.jsx)(t.code,{children:`autocomplete`}),` says): the input is `,(0,v.jsx)(t.code,{children:`type="text"`}),` and CSS draws its characters as discs (`,(0,v.jsx)(t.code,{children:`-webkit-text-security: disc`}),`, and the standard `,(0,v.jsx)(t.code,{children:`text-security`}),` where a browser has it), so no manager, built-in or extension, sees a credential. Its limit: a screen reader is not told a text input is protected and can read the value aloud, so the input's description says "Hidden on screen only. A screen reader can read this value aloud." (`,(0,v.jsx)(t.code,{children:`secret.maskingHint`}),` in the catalog). Chrome, Edge, Safari and Firefox (checked in 141) mask a text input this way; a browser that knows neither property (an older engine) gets a password input at run time, so the value never shows in clear while the eye is off, and the server render is a password input until the browser has been checked. In both modes the eye, the paste button, sensitivity and the not-a-credential attributes are the same, Ctrl+V pastes, and copy, cut and drag are refused while the value is hidden. Set it per field (`,(0,v.jsx)(t.code,{children:`<SecretField masking="text" />`}),`, `,(0,v.jsx)(t.code,{children:`f.secret(name, { props: { masking: "text" } })`}),`) or once for every secret field below a `,(0,v.jsx)(t.code,{children:`FieldConfigProvider secretMasking="text"`}),`.`]}),`
`,(0,v.jsx)(t.h2,{children:`Help beside a field's label`}),`
`,(0,v.jsxs)(t.p,{children:[`A field's longer help (what it is, what it is for, an example, what cannot change later, a link to read more) goes in `,(0,v.jsx)(t.code,{children:`help`}),`, as data: `,(0,v.jsx)(t.code,{children:`<TextField name="bucket" label="Bucket" help={{ title: "Bucket", body: "…", sections: [{ title: "Example", body: "acme-exports" }], links: [{ label: "Storage guide", href: "https://example.com/docs" }] }} />`}),`. The field draws a "?" right after the label and the required marker, outside the `,(0,v.jsx)(t.code,{children:`<label>`}),`, so the control's name stays "Bucket" (a test's `,(0,v.jsx)(t.code,{children:`getByRole("textbox", { name: "Bucket" })`}),` finds it, and the button reads "About Bucket"). It opens ui's `,(0,v.jsx)(t.code,{children:`ContextualHelp`}),`: a non-modal panel named by its title, above and start-aligned so the field stays in view, 20rem wide and never wider than the screen, scrolling when long; an external link opens a new tab and says so. Every text is a string or `,(0,v.jsx)(t.code,{children:`{ t, default }`}),`, so a definition holds the same help (`,(0,v.jsx)(t.code,{children:`f.text("bucket", { help })`}),`), `,(0,v.jsx)(t.code,{children:`toJSON`}),` keeps it, `,(0,v.jsx)(t.code,{children:`fromJSON`}),` checks it (and refuses a `,(0,v.jsx)(t.code,{children:`javascript:`}),` link), and `,(0,v.jsx)(t.code,{children:`AutoForm`}),` / `,(0,v.jsx)(t.code,{children:`AutoFields`}),` draw it. See `,(0,v.jsx)(t.a,{href:`/kits/form/fields`,children:`help beside the label`}),`.`]}),`
`,(0,v.jsx)(t.h3,{children:`Customise it`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.strong,{children:`Any node on the label's line.`}),` `,(0,v.jsx)(t.code,{children:`labelAddon`}),` takes a node after the label (a "Beta" badge, a "Why?" link, a counter); `,(0,v.jsx)(t.code,{children:`labelEnd`}),` puts one at the far end of the row ("Forgot password?"). Both stay outside the `,(0,v.jsx)(t.code,{children:`<label>`}),`, in every label placement and in a group's legend.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.strong,{children:`How the panel looks.`}),` The help data takes the part's settings too: `,(0,v.jsx)(t.code,{children:`side`}),`, `,(0,v.jsx)(t.code,{children:`align`}),`, `,(0,v.jsx)(t.code,{children:`width`}),`, `,(0,v.jsx)(t.code,{children:`maxHeight`}),`, `,(0,v.jsx)(t.code,{children:`arrow`}),`, `,(0,v.jsx)(t.code,{children:`closeButton`}),`, `,(0,v.jsx)(t.code,{children:`openOnHover`}),`, and `,(0,v.jsx)(t.code,{children:`label`}),` for the button's name.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.strong,{children:`Inline instead of a popover.`}),` `,(0,v.jsx)(t.code,{children:`display: "inline"`}),` in the data, or `,(0,v.jsx)(t.code,{children:`helpDisplay="inline"`}),` on the field, draws the help under the field in place of the description (it describes the control), for apps or screens that prefer no popovers.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.strong,{children:`Three levels.`}),` A field's own `,(0,v.jsx)(t.code,{children:`renderHelp`}),` and `,(0,v.jsx)(t.code,{children:`helpDisplay`}),` win over its form's (`,(0,v.jsx)(t.code,{children:`<Form>`}),`, `,(0,v.jsx)(t.code,{children:`<AutoForm>`}),`, `,(0,v.jsx)(t.code,{children:`<AutoFields>`}),` take both), which win over the app's `,(0,v.jsx)(t.code,{children:`FieldConfigProvider`}),` (`,(0,v.jsx)(t.code,{children:`renderHelp`}),`, `,(0,v.jsx)(t.code,{children:`helpDisplay`}),`, and `,(0,v.jsx)(t.code,{children:`helpProps`}),` for every "?" below: icon, size, trigger, width, words). Outside forms, ui's `,(0,v.jsx)(t.code,{children:`UIDefaultsProvider contextualHelp`}),` sets the same props for every `,(0,v.jsx)(t.code,{children:`ContextualHelp`}),`; inside a form `,(0,v.jsx)(t.code,{children:`helpProps`}),` wins, the form's catalog words win when your app translated or reworded them, and otherwise the ui provider's words show (the rule is on the `,(0,v.jsx)(t.a,{href:`/docs/getting-started/providers`,children:`providers page`}),`). A `,(0,v.jsx)(t.code,{children:`renderHelp`}),` hook gets the field's name, label, help data, the definition's node and `,(0,v.jsx)(t.code,{children:`defaultRender()`}),` (what the next level down draws); it returns a node, or `,(0,v.jsx)(t.code,{children:`null`}),` to draw nothing, and is called for fields without help too.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.strong,{children:`The part itself.`}),` In JSX, `,(0,v.jsx)(t.code,{children:`labelAddon={<FieldHelpButton help={…} />}`}),` draws the same "?" by hand, and any `,(0,v.jsx)(t.code,{children:`ContextualHelp`}),` goes there: its short form takes `,(0,v.jsx)(t.code,{children:`trigger`}),` (an "i" icon, a text link, a badge), `,(0,v.jsx)(t.code,{children:`icon`}),`, `,(0,v.jsx)(t.code,{children:`size`}),`, `,(0,v.jsx)(t.code,{children:`open`}),` / `,(0,v.jsx)(t.code,{children:`onOpenChange`}),`, `,(0,v.jsx)(t.code,{children:`renderSection`}),`, `,(0,v.jsx)(t.code,{children:`renderLink`}),`, `,(0,v.jsx)(t.code,{children:`footer`}),` and `,(0,v.jsx)(t.code,{children:`classNames`}),` per part; its parts (`,(0,v.jsx)(t.code,{children:`ContextualHelpRoot`}),`, `,(0,v.jsx)(t.code,{children:`Trigger`}),`, `,(0,v.jsx)(t.code,{children:`Panel`}),`, `,(0,v.jsx)(t.code,{children:`Title`}),`, `,(0,v.jsx)(t.code,{children:`Body`}),`, `,(0,v.jsx)(t.code,{children:`Section`}),`, `,(0,v.jsx)(t.code,{children:`Links`}),`, `,(0,v.jsx)(t.code,{children:`Link`}),`, `,(0,v.jsx)(t.code,{children:`Footer`}),`, `,(0,v.jsx)(t.code,{children:`Close`}),`) compose any content, and a function or lazy child loads on first open. See the `,(0,v.jsx)(t.a,{href:`/components/contextual-help`,children:`ContextualHelp page`}),`.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{children:`Translated labels and messages`}),`
`,(0,v.jsxs)(t.p,{children:[`The engine's own words (required, rule defaults, Add, Remove, Submit, picker titles) come from the form's message catalog in its locale (`,(0,v.jsx)(t.code,{children:`useForm({ messages: createTranslator(MESSAGE_BUNDLES.de) })`}),`, or `,(0,v.jsx)(t.code,{children:`MessagesProvider translator`}),` for every form below). Your texts in a definition can be keys: any label, description, placeholder, option label, `,(0,v.jsx)(t.code,{children:`requiredMessage`}),`, rule `,(0,v.jsx)(t.code,{children:`message`}),`, array `,(0,v.jsx)(t.code,{children:`addLabel`}),`, `,(0,v.jsx)(t.code,{children:`emptyText`}),` and limit messages, section, group, display and step labels, and every help text (title, body, button name, sections, links) takes `,(0,v.jsx)(t.code,{children:`{ t: "workspace.name", default: "Workspace name" }`}),`. Give the app one function, `,(0,v.jsx)(t.code,{children:`translate(key, defaultText, locale)`}),`, that returns the translation or nothing: on `,(0,v.jsx)(t.code,{children:`FieldConfigProvider translate`}),` (or `,(0,v.jsx)(t.code,{children:`MessagesProvider translate`}),`) for every form below, or per form (`,(0,v.jsx)(t.code,{children:`useForm({ translate })`}),`, `,(0,v.jsx)(t.code,{children:`<AutoForm translate>`}),`), which wins. It is called in the form's locale; with no function, or no entry, the text is its `,(0,v.jsx)(t.code,{children:`default`}),`. A plain string is your own words and is never looked up. The engine bundles no i18n library: a JSON file, i18next's `,(0,v.jsx)(t.code,{children:`t`}),` or a server lookup fits behind the function. On the server, `,(0,v.jsx)(t.code,{children:`validateValues`}),` and `,(0,v.jsx)(t.code,{children:`handleFormAction`}),` take the same `,(0,v.jsx)(t.code,{children:`messages`}),` and `,(0,v.jsx)(t.code,{children:`translate`}),`, so their issues speak the request's locale, and `,(0,v.jsx)(t.code,{children:`toJSON(def, { translate, locale })`}),` fills each default in that locale while keeping the keys. A form switches language live: pass a new `,(0,v.jsx)(t.code,{children:`messages`}),` (or `,(0,v.jsx)(t.code,{children:`translate`}),`) to `,(0,v.jsx)(t.code,{children:`useForm`}),` or `,(0,v.jsx)(t.code,{children:`<AutoForm>`}),`, or change the provider's `,(0,v.jsx)(t.code,{children:`translator`}),` or `,(0,v.jsx)(t.code,{children:`translate`}),`, and every label, option, help text, built-in word, date, number and money amount re-renders in the new locale. Values, dirty and touched state, focus, the wizard step and an open popover stay. Issues already shown get their text in the new language without validating again, so the same fields stay flagged; an async validator's answer and a server issue keep their text until the app asks again. A store's own `,(0,v.jsx)(t.code,{children:`setMessages(messages, translate)`}),` does the same outside React. Words a ui part also has (the help panel's close button, the password and secret eyes, the paste button, a filter box's clear button) come from the form's catalog only when your app supplied them; otherwise `,(0,v.jsx)(t.code,{children:`UIDefaultsProvider`}),`'s words show, so an app that translates ui parts there writes each word once.`]}),`
`,(0,v.jsx)(i,{title:`Two languages, one definition`,source:_,children:(0,v.jsx)(g,{})}),`
`,(0,v.jsx)(r,{on:[`packages/form/src/core/messages.ts`,`packages/form/src/react/messages.tsx`,`packages/form/src/server/action.ts`,`src/kit/form/demos/i18n/model-texts.tsx`,`packages/form/src/fields/fields-extra.tsx`,`packages/ui/src/secret-input.tsx`,`packages/ui/src/password-input.tsx`,`packages/form/src/fields/field-config.tsx`,`packages/form/src/auto/widgets.tsx`,`packages/form/src/core/model/types.ts`,`packages/form/src/core/model/builders.ts`,`packages/form/src/core/model/runtime.ts`,`packages/form/src/react/field-array.tsx`,`packages/form/src/fields/field-array.tsx`,`packages/form/src/fields/wizard-chrome.tsx`,`packages/ui/src/utils.ts`,`packages/form/src/fields/choice.tsx`,`packages/form/src/auto/auto-form.tsx`,`packages/form/src/core/model/embed.ts`,`src/docs/examples/__tests__/forms.test.tsx`,`packages/ui/src/contextual-help.tsx`,`packages/form/src/fields/field-help.tsx`,`packages/form/src/fields/field-shell.tsx`,`packages/form/src/react/help.tsx`,`packages/form/src/core/model/json.ts`]})]})}function L(e={}){let{wrapper:t}={...h(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(I,{...e})}):I(e)}function R(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{L as default};