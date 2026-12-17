import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./building-2-BZEjHeeo.js";import{s as n}from"./kit-docs-BxfkL8FS.js";import{Ai as r,Qc as i,mi as a,nl as o,zc as s}from"./index-YT43GRdg.js";import{n as c}from"./context-D2wTGwHi.js";import{r as l}from"./sidebar-D85BOYmR.js";import{i as u}from"./menus-BaZuwz6z.js";import{T as d,d as f,r as p}from"./components-B8k3e63R.js";import{a as m,r as h}from"./fields-Dnd4GnTF.js";import{c as g,n as _,o as ee,t as v}from"./-kits.auth.shared-D_CZj0vZ.js";import{n as y}from"./field-settings-Dh-o8LV6.js";import{a as b,c as x,i as S,s as C,t as w}from"./dialog-CERuLxp4.js";import"./kit-gallery-CdCi00Sn.js";import{t as T}from"./example-DPrX31pq.js";var E=e(o(),1),D=i(),O=`[a-z0-9]+(?:-[a-z0-9]+)*`;function k(e){return e.normalize(`NFKD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(0,48).replace(/-+$/,``)}var A={name:`Workspace name`,namePlaceholder:`Acme Inc.`,slug:`Workspace address`,slugHint:`Lowercase letters, digits and dashes.`,slugInvalid:`Use lowercase letters, digits and single dashes.`,checking:`Checking the address…`,submit:`Create workspace`,pending:`Creating…`,cancel:`Cancel`,dialogTitle:`Create a workspace`,dialogDescription:`A workspace holds your team's projects and members.`,firstTitle:`Create your first workspace`,firstDescription:`A workspace holds your team's projects and members. You can invite people once it exists.`},j=e=>typeof e==`object`&&!!e&&`field`in e&&`message`in e,M=e=>e instanceof Error?e.message:typeof e==`string`?e:`Something went wrong.`;function N({onSubmit:e,value:t,onValueChange:n,defaultValue:i,error:o,pending:s=!1,slugify:c=k,checkSlug:l,slugPrefix:u,onCancel:h,messages:_,autoFocus:v=!0,className:b,fields:x,renderHelp:S,helpDisplay:C,children:w}){let T={...A,..._},N=t?.name??i?.name??``,P=t?.slug??i?.slug??c(N),F=d({defaultValues:{...i,name:N,slug:P},value:t,onChange:n?e=>n(e):void 0,validateOn:`blur`,revalidateOn:`change`}),I=f(F,`name`),L=f(F,`slug`),R=(0,E.useRef)(P);(0,E.useEffect)(()=>{let e=F.getValue(`slug`);if(e!==R.current&&e!==``)return;let t=c(I);R.current=t,t!==e&&F.setValue(`slug`,t,{origin:`user`})},[I,F,c]);let z=(0,E.useRef)(l);(0,E.useEffect)(()=>{z.current=l});let B=l!==void 0,[V,H]=(0,E.useState)(!1),[U,W]=(0,E.useState)(null);(0,E.useEffect)(()=>{if(W(null),!B||L===``||!RegExp(`^[a-z0-9]+(?:-[a-z0-9]+)*$`).test(L))return;let e=new AbortController,t=setTimeout(()=>{H(!0),z.current?.(L,e.signal).then(t=>!e.signal.aborted&&W(t??null)).catch(()=>{}).finally(()=>!e.signal.aborted&&H(!1))},350);return()=>{e.abort(),clearTimeout(t),H(!1)}},[L,B]);let[G,K]=(0,E.useState)(null),q=j(o)?o:U?{field:`slug`,message:U}:null,J=q?.field,Y=q?.message;(0,E.useEffect)(()=>{F.setServerErrors(J&&Y?[{path:J,message:Y}]:[])},[F,J,Y]);let X=o!=null&&o!==!1&&!j(o)?o:G,[Z,Q]=(0,E.useState)(!1),$=s||Z;return(0,D.jsxs)(p,{form:F,onSubmit:async t=>{let n=t;K(null),Q(!0);try{let t=z.current?await z.current(n.slug,new AbortController().signal):null;if(t){W(t);return}await e({...n,name:n.name.trim(),slug:n.slug})}catch(e){K(M(e))}finally{Q(!1)}},renderHelp:S,helpDisplay:C,className:r(`flex flex-col gap-4`,b),"data-slot":`create-workspace-form`,"aria-busy":$||void 0,children:[(0,D.jsx)(m,{name:`name`,label:x?.name?.label??T.name,description:x?.name?.description,placeholder:x?.name?.placeholder??T.namePlaceholder,...y(x?.name),required:!0,maxLength:80,autoFocus:v,disabled:$,autoComplete:`organization`}),(0,D.jsx)(m,{name:`slug`,label:x?.slug?.label??T.slug,description:V?T.checking:x?.slug?.description??T.slugHint,placeholder:x?.slug?.placeholder,...y(x?.slug),prefix:u,required:!0,maxLength:48,rules:[{rule:`pattern`,value:`^${O}$`,message:T.slugInvalid}],disabled:$,autoComplete:`off`}),w,X?(0,D.jsx)(ee,{children:X}):null,(0,D.jsxs)(`div`,{className:r(`flex gap-2`,h?`justify-end`:``),children:[h?(0,D.jsx)(a,{type:`button`,variant:`outline`,disabled:$,onClick:h,children:T.cancel}):null,(0,D.jsx)(g,{pending:$,pendingLabel:T.pending,className:h?`w-auto`:void 0,children:T.submit})]})]})}function P({open:e,onOpenChange:t,returnFocus:n,title:r,description:i,onSubmit:a,...o}){let s={...A,...o.messages};return(0,D.jsx)(w,{open:e,onOpenChange:e=>t(e),children:(0,D.jsxs)(S,{className:`sm:max-w-md`,finalFocus:n,"data-slot":`create-workspace-dialog`,children:[(0,D.jsxs)(C,{children:[(0,D.jsx)(x,{children:r??s.dialogTitle}),(0,D.jsx)(b,{children:i??s.dialogDescription})]}),e?(0,D.jsx)(N,{...o,onCancel:()=>t(!1),onSubmit:async e=>{await a(e),t(!1)}}):null]})})}function F({logo:e,title:n,description:i,footer:a,pageClassName:o,...s}){let c={...A,...s.messages};return(0,D.jsxs)(`main`,{"data-slot":`first-workspace-page`,className:r(`flex min-h-full w-full flex-col items-center justify-center gap-4 bg-muted/40 p-4`,o),children:[(0,D.jsxs)(_.Root,{className:`max-w-[420px]`,children:[(0,D.jsx)(_.Logo,{children:e??(0,D.jsx)(`span`,{className:`grid size-9 place-items-center rounded-lg bg-primary/10 text-primary`,children:(0,D.jsx)(t,{className:`size-4.5`,"aria-hidden":!0})})}),(0,D.jsxs)(_.Header,{children:[(0,D.jsx)(_.Title,{children:n??c.firstTitle}),(0,D.jsx)(_.Description,{children:i??c.firstDescription})]}),(0,D.jsx)(N,{...s})]}),a?(0,D.jsx)(`div`,{className:`text-[12.5px] text-muted-foreground`,children:a}):null]})}var I=[`acme`,`widgets`],L=(e,t)=>new Promise((n,r)=>{let i=setTimeout(()=>n(I.includes(e)?`This address is already in use`:null),300);t.addEventListener(`abort`,()=>(clearTimeout(i),r(t.reason)))});function R(){let[e,t]=(0,E.useState)(null);return(0,D.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,D.jsx)(N,{slugPrefix:`app.example.com/`,checkSlug:L,autoFocus:!1,onSubmit:async e=>{await new Promise(e=>setTimeout(e,600)),t(e)}}),e?(0,D.jsxs)(`p`,{className:`text-[12.5px] text-muted-foreground`,children:[`Created `,e.name,` at app.example.com/`,e.slug]}):null]})}var z=`import { useState } from "react"
import { CreateWorkspaceForm, type NewWorkspace } from "@kitora/auth/ui"

// stub: replace with your API (GET /workspaces/check?slug=…); "acme" and "widgets" are taken here
const taken = ["acme", "widgets"]
const checkSlug = (slug: string, signal: AbortSignal) =>
  new Promise<string | null>((resolve, reject) => {
    const timer = setTimeout(() => resolve(taken.includes(slug) ? "This address is already in use" : null), 300)
    signal.addEventListener("abort", () => (clearTimeout(timer), reject(signal.reason)))
  })

export function BasicCreateWorkspaceForm() {
  const [created, setCreated] = useState<NewWorkspace | null>(null)
  // type "Acme": the address follows the name and the check marks it taken; edit the address to keep your own
  return (
    <div className="flex flex-col gap-3">
      <CreateWorkspaceForm
        slugPrefix="app.example.com/"
        checkSlug={checkSlug}
        autoFocus={false}
        onSubmit={async (workspace) => {
          // stub: replace with your API (POST /workspaces)
          await new Promise((resolve) => setTimeout(resolve, 600))
          setCreated(workspace)
        }}
      />
      {created ? <p className="text-[12.5px] text-muted-foreground">Created {created.name} at app.example.com/{created.slug}</p> : null}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>s(()=>import(`./workspace-form-CbqFH0ob.js`),[]));var B=[{id:`acme`,name:`Acme`,icon:{initials:`AC`},detail:`12 members`},{id:`widgets`,name:`Widgets Inc`,icon:{initials:`WI`},detail:`3 members`}];function V(){let[e,t]=(0,E.useState)(B),[n,r]=(0,E.useState)(`acme`),[i,a]=(0,E.useState)(!1);return(0,D.jsxs)(c,{band:`desktop`,label:`Workspace`,children:[(0,D.jsx)(`div`,{className:`h-56 w-64 overflow-hidden rounded-lg border`,children:(0,D.jsx)(l,{header:(0,D.jsx)(u,{workspaces:e,current:n,onSelect:r,actions:[{id:`create`,label:`Create workspace`,onSelect:()=>a(!0)}]})})}),(0,D.jsx)(P,{open:i,onOpenChange:a,onSubmit:async({name:n,slug:i})=>{if(e.some(e=>e.id===i))throw Error(`This address is already in use`);await new Promise(e=>setTimeout(e,500)),t(e=>[...e,{id:i,name:n,icon:{initials:n.slice(0,2).toUpperCase()}}]),r(i)}})]})}var H=`import { useState } from "react"
import { CreateWorkspaceDialog, type NewWorkspace } from "@kitora/auth/ui"
import { Sidebar, SidebarProvider, WorkspaceSwitcher, type WorkspaceOption } from "@kitora/sidebar"

const START: readonly WorkspaceOption[] = [
  { id: "acme", name: "Acme", icon: { initials: "AC" }, detail: "12 members" },
  { id: "widgets", name: "Widgets Inc", icon: { initials: "WI" }, detail: "3 members" },
]

export function BasicCreateWorkspaceDialog() {
  const [workspaces, setWorkspaces] = useState(START)
  const [current, setCurrent] = useState("acme")
  const [creating, setCreating] = useState(false)
  const create = async ({ name, slug }: NewWorkspace) => {
    // stub: replace with your API (POST /workspaces); a rejection's message shows in the dialog
    if (workspaces.some((w) => w.id === slug)) throw new Error("This address is already in use")
    await new Promise((resolve) => setTimeout(resolve, 500))
    setWorkspaces((list) => [...list, { id: slug, name, icon: { initials: name.slice(0, 2).toUpperCase() } }])
    setCurrent(slug)
  }
  return (
    <SidebarProvider band="desktop" label="Workspace">
      <div className="h-56 w-64 overflow-hidden rounded-lg border">
        <Sidebar header={<WorkspaceSwitcher workspaces={workspaces} current={current} onSelect={setCurrent} actions={[{ id: "create", label: "Create workspace", onSelect: () => setCreating(true) }]} />} />
      </div>
      {/* the switcher's action opens it; it closes when the workspace is created */}
      <CreateWorkspaceDialog open={creating} onOpenChange={setCreating} onSubmit={create} />
    </SidebarProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>s(()=>import(`./workspace-dialog-BVMbQSIa.js`),[]));function U(){return(0,D.jsx)(F,{autoFocus:!1,slugPrefix:`app.example.com/`,onSubmit:async()=>{await new Promise(e=>setTimeout(e,600))},footer:(0,D.jsx)(`span`,{children:`Signed in as alice@example.com`})})}var W=`import { FirstWorkspacePage } from "@kitora/auth/ui"

export function BasicFirstWorkspacePage() {
  // what a signed-in user with no workspace sees; it fills its container and centres the card
  return (
    <FirstWorkspacePage
      autoFocus={false}
      slugPrefix="app.example.com/"
      onSubmit={async () => {
        // stub: replace with your API (POST /workspaces), then route to the new workspace
        await new Promise((resolve) => setTimeout(resolve, 600))
      }}
      footer={<span>Signed in as alice@example.com</span>}
    />
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>s(()=>import(`./workspace-first-run-Ce5sJKjf.js`),[]));var G=[{value:`eu`,label:`Europe`},{value:`us`,label:`United States`}];function K(){let[e,t]=(0,E.useState)(null);return(0,D.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,D.jsx)(N,{slugPrefix:`app.example.com/`,autoFocus:!1,defaultValue:{region:`eu`},fields:{name:{help:{title:`Workspace name`,body:`What your team sees in the switcher and in emails. You can rename it at any time.`}},slug:{help:{title:`Workspace address`,body:`Part of every link to the workspace: app.example.com/acme-studio.

It cannot change once the workspace exists, so links people saved keep working.`,links:[{label:`How addresses work`,href:`https://example.com/docs/addresses`}]},labelEnd:(0,D.jsx)(`span`,{className:`text-muted-foreground`,children:`Cannot change later`})}},onSubmit:async e=>{await new Promise(e=>setTimeout(e,600)),t(e)},children:(0,D.jsx)(h,{name:`region`,label:`Data region`,options:G,help:{title:`Data region`,body:`Where the workspace's data is stored. It cannot be moved later.`}})}),e?(0,D.jsxs)(`p`,{className:`text-[12.5px] text-muted-foreground`,children:[`Created `,e.name,` at app.example.com/`,e.slug,` in `,String(e.region)]}):null]})}var q=`import { useState } from "react"
import { SelectField } from "@kitora/form/fields"
import { CreateWorkspaceForm, type NewWorkspaceValues } from "@kitora/auth/ui"

const REGIONS = [
  { value: "eu", label: "Europe" },
  { value: "us", label: "United States" },
]

// \`fields\` gives each field what any form field takes: help as data (a "?" beside the label), a label, the line under
// it, a placeholder and the label-row slots. A field added as a child shares the form; its value reaches onSubmit.
export function WorkspaceFormWithHelp() {
  const [created, setCreated] = useState<NewWorkspaceValues | null>(null)
  return (
    <div className="flex flex-col gap-3">
      <CreateWorkspaceForm
        slugPrefix="app.example.com/"
        autoFocus={false}
        defaultValue={{ region: "eu" }}
        fields={{
          name: { help: { title: "Workspace name", body: "What your team sees in the switcher and in emails. You can rename it at any time." } },
          slug: {
            help: {
              title: "Workspace address",
              body: "Part of every link to the workspace: app.example.com/acme-studio.\\n\\nIt cannot change once the workspace exists, so links people saved keep working.",
              links: [{ label: "How addresses work", href: "https://example.com/docs/addresses" }],
            },
            labelEnd: <span className="text-muted-foreground">Cannot change later</span>,
          },
        }}
        onSubmit={async (workspace) => {
          // stub: replace with your API (POST /workspaces)
          await new Promise((resolve) => setTimeout(resolve, 600))
          setCreated(workspace)
        }}
      >
        <SelectField name="region" label="Data region" options={REGIONS} help={{ title: "Data region", body: "Where the workspace's data is stored. It cannot be moved later." }} />
      </CreateWorkspaceForm>
      {created ? (
        <p className="text-[12.5px] text-muted-foreground">
          Created {created.name} at app.example.com/{created.slug} in {String(created.region)}
        </p>
      ) : null}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>s(()=>import(`./workspace-help-Cq2ujNJ5.js`),[]));function J(){return(0,D.jsxs)(`div`,{children:[(0,D.jsx)(n,{title:`Basics: workspaces`,children:"The other half of the sidebar's `WorkspaceSwitcher`: a create-workspace form on the form engine (a name, an address suggested from it until you edit it, an optional availability check, a server error in place), the same form in a dialog for the switcher's actions, and the first-run page for a signed-in user with no workspace."}),(0,D.jsx)(T,{n:1,title:`The form`,blurb:"Type a name: the address follows it. `checkSlug` runs after a pause and again before submit (try Acme). Enter submits; the form is disabled while it creates.",code:z,children:(0,D.jsx)(v,{testId:`basic-workspace-form`,className:`max-w-md p-4`,children:(0,D.jsx)(R,{})})}),(0,D.jsx)(T,{n:2,title:`From the workspace switcher`,blurb:`Open the switcher and pick Create workspace: the dialog focuses the name, closes when it is created, and the new workspace is selected. A rejected submit shows its message in the dialog.`,code:H,children:(0,D.jsx)(v,{testId:`basic-workspace-dialog`,className:`p-4`,children:(0,D.jsx)(V,{})})}),(0,D.jsx)(T,{n:3,title:`The first-run page`,blurb:"`FirstWorkspacePage`: a centred card with the form, for the first screen after sign-in when there is no workspace yet.",code:W,children:(0,D.jsx)(v,{testId:`basic-workspace-first-run`,height:520,children:(0,D.jsx)(U,{})})}),(0,D.jsx)(T,{n:4,title:`Field help and more fields`,blurb:"`fields` gives the name and the address what any form field takes: `help` as data (a ? beside the label, outside it, so the input's name stays the label), a label, the line under it, a placeholder, `labelAddon` and `labelEnd`. A form field added as a child (Data region) shares the form and its value reaches `onSubmit`. The dialog, the first-run page and the sign-in, sign-up, reset, two-step, settings and invite screens take the same `fields`.",code:q,children:(0,D.jsx)(v,{testId:`basic-workspace-help`,className:`max-w-md p-4`,children:(0,D.jsx)(K,{})})})]})}export{J as component};