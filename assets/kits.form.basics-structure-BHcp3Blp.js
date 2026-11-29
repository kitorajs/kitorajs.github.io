import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-D6d7XLf0.js";import{Ec as n,Sn as r,Uc as i,_n as a,bn as o,hn as s,mn as c,ri as l,vn as u,xn as d,zc as f}from"./index-5VHsmU6D.js";import{A as p,c as m}from"./field-config-Teyn5pjX.js";import{a as h,c as g}from"./fields-DBWPxsni.js";import{n as _}from"./wizard-BdL-jB8Q.js";import{n as v,t as y}from"./wizard-chrome-BU0S3gSH.js";import{t as b}from"./field-array-BgsZKNo1.js";import{t as x}from"./example-BdWigjZp.js";import"./demos-CgD0LUXB.js";var S=e(i(),1),C=f(),w={name:``,email:``},T={async create(e){return e}};function E(){let[e,t]=(0,S.useState)(null);return(0,C.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,C.jsxs)(g,{title:`New customer`,trigger:(0,C.jsx)(l,{className:`w-fit`,children:`New customer`}),form:{defaultValues:w},onSubmit:T.create,onSuccess:t,children:[(0,C.jsx)(h,{name:`name`,label:`Name`,required:!0}),(0,C.jsx)(h,{name:`email`,label:`Email`,type:`email`,required:!0})]}),e?(0,C.jsxs)(`p`,{className:`text-sm`,children:[`Created `,e.name]}):null]})}var D=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { FormDialog, TextField } from "@kitora/form/fields"

type Customer = { name: string; email: string }

const defaultValues: Customer = { name: "", email: "" }

// stub: replace with your API (POST /customers)
const api = {
  async create(values: Customer): Promise<Customer> {
    return values
  },
}

export function DialogBasic() {
  const [created, setCreated] = useState<Customer | null>(null)
  return (
    <div className="flex items-center gap-3">
      {/* a fresh form each time it opens; closes itself after a successful submit */}
      <FormDialog<Customer, Customer> title="New customer" trigger={<Button className="w-fit">New customer</Button>} form={{ defaultValues }} onSubmit={api.create} onSuccess={setCreated}>
        <TextField name="name" label="Name" required />
        <TextField name="email" label="Email" type="email" required />
      </FormDialog>
      {created ? <p className="text-sm">Created {created.name}</p> : null}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>n(()=>import(`./form-dialog-C8_43x7y.js`),[]));var O={members:[{name:`Ada`,email:`ada@example.com`}]};function k(){return(0,C.jsxs)(m,{form:p({defaultValues:O}),children:[(0,C.jsxs)(b,{name:`members`,label:`Team`,rowLabel:`Member`,newRow:{name:``,email:``},children:[(0,C.jsx)(h,{name:`.name`,label:`Name`}),(0,C.jsx)(h,{name:`.email`,label:`Email`,type:`email`}),(0,C.jsx)(b.RowActions,{remove:!0})]}),(0,C.jsx)(b.Add,{to:`members`,children:`Add member`})]})}var A=`import { FieldArray, TextField } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Team = { members: Array<{ name: string; email: string }> }

const defaultValues: Team = { members: [{ name: "Ada", email: "ada@example.com" }] }

export function FieldArrayBasic() {
  const form = useForm<Team>({ defaultValues })
  return (
    <Form form={form}>
      <FieldArray name="members" label="Team" rowLabel="Member" newRow={{ name: "", email: "" }}>
        {/* a leading dot names a key of the current row */}
        <TextField name=".name" label="Name" />
        <TextField name=".email" label="Email" type="email" />
        <FieldArray.RowActions remove />
      </FieldArray>
      <FieldArray.Add to="members">Add member</FieldArray.Add>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(A,()=>n(()=>import(`./array-DJEny_P2.js`),[]));var j={you:{name:``},team:{name:``}},M={async create(e){console.log(`created`,e)}};function N(){return(0,C.jsx)(m,{form:p({defaultValues:j}),onSubmit:M.create,children:(0,C.jsxs)(_,{progress:(0,C.jsx)(v,{}),nav:(0,C.jsx)(y,{}),children:[(0,C.jsx)(_.Step,{id:`you`,label:`About you`,scope:`you`,children:(0,C.jsx)(h,{name:`.name`,label:`Your name`,required:!0})}),(0,C.jsx)(_.Step,{id:`team`,label:`Your team`,scope:`team`,children:(0,C.jsx)(h,{name:`.name`,label:`Team name`,required:!0})})]})})}var P=`import { TextField, WizardNav, WizardProgress } from "@kitora/form/fields"
import { Form, useForm, Wizard } from "@kitora/form/react"

type Account = { you: { name: string }; team: { name: string } }

const defaultValues: Account = { you: { name: "" }, team: { name: "" } }

// stub: replace with your API (POST /accounts)
const api = {
  async create(values: Account): Promise<void> {
    console.log("created", values)
  },
}

export function WizardBasic() {
  const form = useForm<Account>({ defaultValues })
  return (
    <Form form={form} onSubmit={api.create}>
      {/* Next validates only the current step; the last step's button submits */}
      <Wizard progress={<WizardProgress />} nav={<WizardNav />}>
        <Wizard.Step id="you" label="About you" scope="you">
          <TextField name=".name" label="Your name" required />
        </Wizard.Step>
        <Wizard.Step id="team" label="Your team" scope="team">
          <TextField name=".name" label="Team name" required />
        </Wizard.Step>
      </Wizard>
    </Form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>n(()=>import(`./wizard-BU4orPdE.js`),[]));var F={basics:{name:``},owner:{email:``}},I={async create(e){console.log(`created`,e)}};function L({onDone:e}){return(0,C.jsx)(m,{form:p({defaultValues:F}),onSubmit:async t=>{await I.create(t),e()},children:(0,C.jsxs)(_,{progress:(0,C.jsx)(v,{}),nav:(0,C.jsx)(y,{first:{cancel:{onClick:e}}}),children:[(0,C.jsx)(_.Step,{id:`basics`,label:`Project`,scope:`basics`,children:(0,C.jsx)(h,{name:`.name`,label:`Project name`,required:!0})}),(0,C.jsx)(_.Step,{id:`owner`,label:`Owner`,scope:`owner`,children:(0,C.jsx)(h,{name:`.email`,label:`Owner's email`,type:`email`,required:!0})})]})})}function R(){let[e,t]=(0,S.useState)(!1);return(0,C.jsxs)(c,{open:e,onOpenChange:t,children:[(0,C.jsx)(r,{asChild:!0,children:(0,C.jsx)(l,{variant:`outline`,children:`New project`})}),(0,C.jsxs)(a,{size:`md`,children:[(0,C.jsxs)(o,{children:[(0,C.jsx)(d,{children:`New project`}),(0,C.jsx)(u,{children:`Two steps; Cancel on the first one closes the sheet.`})]}),(0,C.jsx)(s,{children:(0,C.jsx)(L,{onDone:()=>t(!1)})})]})]})}var z=`import { useState } from "react"
import { TextField, WizardNav, WizardProgress } from "@kitora/form/fields"
import { Form, useForm, Wizard } from "@kitora/form/react"
import { Button } from "@kitora/ui/button"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@kitora/ui/sheet"

type Project = { basics: { name: string }; owner: { email: string } }

const defaultValues: Project = { basics: { name: "" }, owner: { email: "" } }

// stub: replace with your API (POST /projects)
const api = {
  async create(values: Project): Promise<void> {
    console.log("created", values)
  },
}

/** The wizard in a sheet: its first step offers Cancel, which closes the sheet, instead of a greyed Back. */
function NewProjectWizard({ onDone }: { onDone: () => void }) {
  const form = useForm<Project>({ defaultValues })
  return (
    <Form
      form={form}
      onSubmit={async (values) => {
        await api.create(values)
        onDone()
      }}
    >
      {/* first="hidden" would draw nothing in Back's place; the default keeps a disabled Back */}
      <Wizard progress={<WizardProgress />} nav={<WizardNav first={{ cancel: { onClick: onDone } }} />}>
        <Wizard.Step id="basics" label="Project" scope="basics">
          <TextField name=".name" label="Project name" required />
        </Wizard.Step>
        <Wizard.Step id="owner" label="Owner" scope="owner">
          <TextField name=".email" label="Owner's email" type="email" required />
        </Wizard.Step>
      </Wizard>
    </Form>
  )
}

export function WizardFirstStep() {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">New project</Button>
      </SheetTrigger>
      <SheetContent size="md">
        <SheetHeader>
          <SheetTitle>New project</SheetTitle>
          <SheetDescription>Two steps; Cancel on the first one closes the sheet.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <NewProjectWizard onDone={() => setOpen(false)} />
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>n(()=>import(`./wizard-first-step-C9PvLYmp.js`),[]));function B(){return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(t,{title:`Basics: lists, steps and dialogs`,children:`Repeat rows, split a form into steps, or open it in a dialog, each with one component.`}),(0,C.jsx)(x,{n:1,title:`A field array`,blurb:`Rows of the same fields: add and remove; each row's fields name keys of that row.`,code:A,children:(0,C.jsx)(k,{})}),(0,C.jsx)(x,{n:2,title:`A two-step wizard`,blurb:`Next checks only the current step; the last step submits the whole form.`,code:P,children:(0,C.jsx)(N,{})}),(0,C.jsx)(x,{n:3,title:`Leave a wizard from its first step`,blurb:`WizardNav first={{ cancel }} puts Cancel in Back's place on the first step (here it closes the sheet); first="hidden" draws nothing there.`,code:z,children:(0,C.jsx)(R,{})}),(0,C.jsx)(x,{n:4,title:`A form in a dialog`,blurb:`FormDialog builds a fresh form per open and closes itself after a successful submit.`,code:D,children:(0,C.jsx)(E,{})})]})}export{B as component};