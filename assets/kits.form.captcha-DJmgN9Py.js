import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-DAOjTKRV.js";import{t as n}from"./rotate-cw-DxhvOFyo.js";import{Kc as r,Nc as i,Xc as a,li as o}from"./index-CHmuHawV.js";import{l as s,r as c,t as l}from"./field-options-DEAKDgnx.js";import{G as u,U as d,n as f}from"./messages-BKcJ4t7R.js";import{A as p,Ct as m,T as h,r as g,u as _,x as v}from"./components-BE1ZxIrL.js";import{r as y}from"./field-config-DC1gjXyp.js";import{a as b}from"./fields-QojnKFho.js";import{i as x}from"./field-help-BP63PkWj.js";import{t as S}from"./color-scheme-CWSIltgK.js";import{t as C}from"./example-11SmEooN.js";import{n as w,s as T,t as E}from"./demos-C_iNGQ6N.js";var D=e(a(),1),O=r(),k={vendor:`vendor`,load:`load`};function A(e,t){return e.kind===k.load?e.detail??t.t(`captcha.loadFailed`):e.code===void 0?t.t(`captcha.error`):t.t(`captcha.errorCode`,{code:e.code})}function j({name:e,provider:t,verifiedText:r,required:i=!0,...a}){let o=f(),u=a.label??o.t(`captcha.label`),d=v(e,l({...a,label:u,required:i},`captcha`,{props:{provider:t.id}})),m=p(),h=S(),g=(0,D.useRef)(null),_=(0,D.useRef)(null),[b,C]=(0,D.useState)(null),w=b===null?null:A(b,o),[T,E]=(0,D.useState)(0),j=(0,D.useRef)(d.setValue);j.current=d.setValue;let M=typeof d.value==`string`?d.value:``;return(0,D.useEffect)(()=>{let e=g.current;if(!m||!e)return;let n=document.createElement(`div`);e.appendChild(n);let r=!0;return C(null),t.render(n,{onToken:e=>{r&&(C(null),j.current(e))},onExpire:()=>{r&&j.current(``)},onError:e=>{r&&(C({kind:k.vendor,code:e}),j.current(``))}},{theme:h}).then(e=>{r?_.current=e:e.remove()}).catch(e=>{r&&C({kind:k.load,detail:e instanceof Error?e.message:void 0})}),()=>{r=!1,_.current?.remove(),_.current=null,n.remove()}},[m,t,h,T]),(0,D.useEffect)(()=>{M===``&&_.current?.getToken()&&_.current.reset()},[M]),(0,O.jsx)(c,{hidden:!d.active,readOnly:d.readOnly,htmlFor:d.id,error:d.error,warning:d.warning,label:u,...x(a),description:a.description,required:d.required,span:a.span,readOnlyContent:(0,O.jsx)(y,{value:M?r??o.t(`captcha.verified`):null}),submitAs:{name:d.name,value:M},children:(0,O.jsxs)(`div`,{id:d.id,role:`group`,"aria-labelledby":d.labelledBy??s(d.id),className:`flex flex-col gap-1`,children:[(0,O.jsx)(`div`,{ref:g,className:`min-h-[65px] max-w-[300px]`,"data-captcha-provider":t.id}),(0,O.jsx)(`div`,{role:`status`,className:`flex min-h-4 items-center gap-1.5 text-xs`,children:w?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`span`,{className:`text-destructive`,children:w}),(0,O.jsxs)(`button`,{type:`button`,onClick:()=>E(e=>e+1),className:`inline-flex items-center gap-1 rounded px-1 font-medium hover:bg-accent`,children:[(0,O.jsx)(n,{className:`size-3`}),o.t(`action.retry`)]})]}):M?(0,O.jsx)(`span`,{className:`text-emerald-700 dark:text-emerald-400`,children:r??o.t(`captcha.verified`)}):null})]})})}var M=`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,N=`turnstile`,P={pass:`1x00000000000000000000AA`,block:`2x00000000000000000000AB`,interactive:`3x00000000000000000000FF`},F=e=>typeof e==`object`&&!!e&&[`render`,`reset`,`remove`,`getResponse`].every(t=>typeof Reflect.get(e,t)==`function`);function I(){if(typeof window>`u`)return;let e=Reflect.get(window,`turnstile`);return F(e)?e:void 0}function L(e=M){let t=I();return t?Promise.resolve(t):new Promise((t,n)=>{let r=document.querySelector(`script[data-captcha-script="${N}"]`),i=r??document.createElement(`script`);i.addEventListener(`load`,()=>{let e=I();e?t(e):n(Error(`Turnstile script loaded without its API`))},{once:!0}),i.addEventListener(`error`,()=>n(Error(`Turnstile script could not load`)),{once:!0}),r||(i.src=e,i.async=!0,i.defer=!0,i.dataset.captchaScript=N,document.head.appendChild(i))})}function R({siteKey:e,size:t=`flexible`,action:n,load:r=L}){return{id:`turnstile`,async render(i,a,o){let s=await r(),c=s.render(i,{sitekey:e,theme:o.theme,size:t,action:n,"response-field":!1,callback:e=>typeof e==`string`?a.onToken(e):void 0,"expired-callback":()=>a.onExpire(),"error-callback":e=>a.onError(typeof e==`string`||typeof e==`number`?String(e):void 0)});if(c===void 0)throw Error(`Turnstile did not render`);return{getToken:()=>s.getResponse(c)||void 0,reset:()=>s.reset(c),remove:()=>s.remove(c)}}}}var z={missing:`Complete the verification`,rejected:`Verification failed, please try again`,unavailable:`Verification is unavailable right now, please try again`};async function B(e,t,n,r={}){let i={...z,...r.messages},a=u(e,t);if(typeof a!=`string`||a.trim()===``)return[{path:t,message:i.missing}];try{return(await n(a,{remoteIp:r.remoteIp,signal:r.signal})).success?[]:[{path:t,message:i.rejected}]}catch{return[{path:t,message:i.unavailable}]}}var V=`https://challenges.cloudflare.com/turnstile/v0/siteverify`,H={pass:`1x0000000000000000000000000000000AA`,fail:`2x0000000000000000000000000000000AA`,spent:`3x0000000000000000000000000000000AA`},U=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function W(e){if(!U(e))return{success:!1,errorCodes:[`invalid-response`]};let t=Array.isArray(e[`error-codes`])?e[`error-codes`].filter(e=>typeof e==`string`):[];return{success:e.success===!0,errorCodes:t,...typeof e.hostname==`string`?{hostname:e.hostname}:{}}}function G({secret:e,fetch:t,url:n=V}){return async(r,i)=>{let a=t??(typeof fetch==`function`?fetch:void 0);if(!a)throw Error("turnstileVerifier: no fetch available — pass `fetch`");let o=new URLSearchParams({secret:e,response:r});i.remoteIp&&o.set(`remoteip`,i.remoteIp);let s=await a(n,{method:`POST`,body:o,signal:i.signal});if(!s.ok)throw Error(`turnstileVerifier: siteverify answered ${s.status}`);return W(await s.json())}}var K={email:``,captcha:``},q=250,J=R({siteKey:P.pass}),Y=G({secret:H.pass,fetch:async(e,t)=>{await new Promise(e=>setTimeout(e,q));let n=t.body.get(`secret`)===H.pass&&!!t.body.get(`response`);return{ok:!0,status:200,json:async()=>({success:n,"error-codes":n?[]:[`invalid-input-response`]})}}}),X={async signUp(e){let t=await B(e,`captcha`,Y);if(t.length)throw new m({fields:Object.fromEntries(t.map(e=>[e.path,e.message]))});return{id:`usr_`+e.email.length}}};function Z(){let e=h({defaultValues:K});return(0,O.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]`,children:[(0,O.jsxs)(g,{form:e,onSubmit:X.signUp,children:[(0,O.jsx)(b,{name:`email`,type:`email`,label:`Email`,required:!0}),(0,O.jsx)(j,{name:`captcha`,provider:J,description:`Cloudflare's test site key: always passes, no real challenge.`}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 pt-2`,children:[(0,O.jsx)(g.Submit,{className:o({size:`sm`,className:`w-fit`}),pendingLabel:`Saving…`,children:`Sign up`}),(0,O.jsx)(g.Status,{className:`text-[13px]`,pending:(0,O.jsx)(`span`,{className:`text-muted-foreground`,children:`Submitting…`}),invalid:(0,O.jsx)(`span`,{className:`text-destructive`,children:`Fix the highlighted fields.`}),success:e=>(0,O.jsxs)(`span`,{className:`text-emerald-700 dark:text-emerald-400`,children:[`Verified on the server · `,e.id]}),error:e=>(0,O.jsx)(`span`,{className:`text-destructive`,children:e.message})})]})]}),(0,O.jsx)(Q,{form:e})]})}function Q({form:e}){let{payload:t,dirty:n,status:r,issues:i}=_(e,e=>({payload:e.serialize(),dirty:e.isDirty(),status:e.getStatus(),issues:e.getIssues()}),d);return(0,O.jsxs)(`aside`,{className:`min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card`,children:[(0,O.jsxs)(`div`,{className:`flex h-8 items-center justify-between border-b bg-muted/40 px-3 text-[12px]`,children:[(0,O.jsx)(`span`,{className:`font-medium`,children:`Live payload`}),(0,O.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[n?`● dirty`:`clean`,` · `,r]})]}),(0,O.jsx)(`pre`,{dir:`ltr`,tabIndex:0,className:`max-h-[420px] overflow-auto p-3 text-[11px] leading-relaxed`,children:JSON.stringify(t,null,2)}),i.length>0?(0,O.jsx)(`ul`,{className:`space-y-0.5 border-t px-3 py-2 text-[11px] text-destructive`,children:i.map(e=>(0,O.jsxs)(`li`,{children:[e.path||`(form)`,`: `,e.message]},e.path))}):null]})}var $=`import { buttonVariants } from "@kitora/ui/button"
import { deepEqual, SubmitError, type Issue, type SubmitStatus } from "@kitora/form/core"
import { CaptchaField, TextField, TURNSTILE_TEST_SITE_KEYS, turnstileProvider } from "@kitora/form/fields"
import { Form, type SnapshotSource, useForm, useFormSnapshot } from "@kitora/form/react"
import { TURNSTILE_TEST_SECRETS, turnstileVerifier, verifyCaptcha, type FetchLike } from "@kitora/form/server"

type Signup = { email: string; captcha: string }
type Saved = { id: string }

const defaultValues: Signup = { email: "", captcha: "" }
/** Fake network latency (ms) for the stand-in verify call. */
const LATENCY_MS = 250
// module scope: keep the provider stable (use your real site key in production)
const turnstile = turnstileProvider({ siteKey: TURNSTILE_TEST_SITE_KEYS.pass })

/**
 * Stand-in for Cloudflare's siteverify, which a browser cannot call (it is server-only and needs the secret).
 * With the TEST secret it answers what Cloudflare answers for it: success. On your server, drop \`fetch\` and use the real one.
 */
const siteverifyStub: FetchLike = async (_url, init) => {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS))
  const ok = init.body.get("secret") === TURNSTILE_TEST_SECRETS.pass && Boolean(init.body.get("response"))
  return { ok: true, status: 200, json: async () => ({ success: ok, "error-codes": ok ? [] : ["invalid-input-response"] }) }
}

// stub: replace with your API — this half runs on YOUR server (siteverify needs the secret)
const verifier = turnstileVerifier({ secret: TURNSTILE_TEST_SECRETS.pass, fetch: siteverifyStub })
const api = {
  async signUp(values: Signup): Promise<Saved> {
    const issues = await verifyCaptcha(values, "captcha", verifier) // [] when Turnstile accepts the token
    if (issues.length) throw new SubmitError({ fields: Object.fromEntries(issues.map((i) => [i.path, i.message])) })
    return { id: "usr_" + values.email.length }
  },
}

export function SignupForm() {
  const form = useForm<Signup, Signup, Saved>({ defaultValues })
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <Form form={form} onSubmit={api.signUp}>
        <TextField name="email" type="email" label="Email" required />
        {/* token string; required by default; posts as "captcha" */}
        <CaptchaField name="captcha" provider={turnstile} description="Cloudflare's test site key: always passes, no real challenge." />
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Form.Submit className={buttonVariants({ size: "sm", className: "w-fit" })} pendingLabel="Saving…">Sign up</Form.Submit>
          <Form.Status<Saved>
            className="text-[13px]"
            pending={<span className="text-muted-foreground">Submitting…</span>}
            invalid={<span className="text-destructive">Fix the highlighted fields.</span>}
            success={(r) => <span className="text-emerald-700 dark:text-emerald-400">Verified on the server · {r.id}</span>}
            error={(e) => <span className="text-destructive">{e.message}</span>}
          />
        </div>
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
    <aside className="min-w-0 max-w-full self-start overflow-hidden rounded-lg border bg-card">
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>i(()=>import(`./captcha-DEuRk_vt.js`),[]));var ee={id:`checkbox`,async render(e,t){let n=document.createElement(`label`);n.className=`flex h-7 items-center gap-2 text-[13px]`;let r=document.createElement(`input`);return r.type=`checkbox`,r.addEventListener(`change`,()=>r.checked?t.onToken(`human-${Date.now()}`):t.onExpire()),n.append(r,`I am not a robot (demo provider)`),e.replaceChildren(n),{getToken:()=>r.checked?`checked`:void 0,reset:()=>{r.checked=!1},remove:()=>e.replaceChildren()}}};function te(){let e=h({defaultValues:{captcha:``}});return(0,O.jsxs)(T,{children:[(0,O.jsxs)(g,{form:e,children:[(0,O.jsx)(j,{name:`captcha`,label:`Check`,provider:ee}),(0,O.jsx)(`button`,{type:`button`,className:`${E} w-fit`,onClick:()=>e.reset(),children:`Reset form (resets the challenge)`})]}),(0,O.jsx)(w,{store:e})]})}var ne=`import { CaptchaField, type CaptchaProvider } from "@kitora/form/fields"
import { Form, useForm } from "@kitora/form/react"

type Check = { captcha: string }

const defaultValues: Check = { captcha: "" }

// any vendor fits the slot: render into the container, report a token, reset, remove
const checkboxProvider: CaptchaProvider = {
  id: "checkbox",
  async render(container, callbacks) {
    const box = document.createElement("input")
    box.type = "checkbox"
    box.addEventListener("change", () => (box.checked ? callbacks.onToken("human") : callbacks.onExpire()))
    container.replaceChildren(box)
    return { getToken: () => (box.checked ? "human" : undefined), reset: () => { box.checked = false }, remove: () => container.replaceChildren() }
  },
}

export function CheckForm() {
  const form = useForm<Check>({ defaultValues })
  return (
    <Form form={form}>
      <CaptchaField name="captcha" label="Check" provider={checkboxProvider} />
    </Form>
  )
}`;function re(){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(t,{title:`CAPTCHA`,children:[`A slot, not a vendor: `,(0,O.jsx)(`code`,{children:`CaptchaField`}),` takes a `,(0,O.jsx)(`code`,{children:`CaptchaProvider`}),` (render, token, reset) and stores the token as its value; the server checks it with `,(0,O.jsx)(`code`,{children:`verifyCaptcha`}),` before doing anything else. The Turnstile adapter loads Cloudflare's script only when the field renders; this page uses Cloudflare's public test keys.`]}),(0,O.jsx)(C,{n:1,title:`Turnstile sign-up`,blurb:`Token posts under the field's name; the handler verifies it server-side and fails closed.`,code:$,children:(0,O.jsx)(Z,{})}),(0,O.jsx)(C,{n:2,title:`Your own provider`,blurb:`The same field over a provider written in a few lines; a form reset resets the challenge.`,code:ne,children:(0,O.jsx)(te,{})})]})}export{re as component};