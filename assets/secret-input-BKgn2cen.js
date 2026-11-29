import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Gc as n,Oc as r,Vc as i,ri as a}from"./index-CMNIWte0.js";import{t as o}from"./label-CLWm-OzZ.js";import{n as s}from"./secret-input-BXovNuEC.js";var c=e({SecretInputClipboardRefused:()=>d}),l=i(),u=()=>Promise.reject(new DOMException(`Read permission denied.`,`NotAllowedError`));function d(){return(0,l.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,l.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,l.jsx)(o,{htmlFor:`signing-key`,children:`Signing key`}),(0,l.jsx)(s,{id:`signing-key`,defaultValue:`tok_demo_7d1f0c2a9b`,pasteButton:!0,readClipboard:u})]})})}var f=e({SecretInputCompose:()=>m}),p=t(n(),1);function m(){let[e,t]=(0,p.useState)(``),[n,r]=(0,p.useState)(!1);return(0,l.jsxs)(`form`,{className:`mx-auto grid w-full max-w-sm gap-3`,onSubmit:e=>{e.preventDefault(),r(!0)},children:[(0,l.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,l.jsx)(o,{htmlFor:`acme-token`,children:`Acme API token`}),(0,l.jsx)(s,{id:`acme-token`,name:`token`,value:e,onValueChange:e=>(t(e),r(!1)),pasteButton:!0,placeholder:`tok_demo_…`}),(0,l.jsx)(`p`,{className:`text-[12px] text-muted-foreground`,children:`Create one under Settings → API in your Acme account.`})]}),(0,l.jsx)(a,{type:`submit`,disabled:e===``,children:`Connect`}),(0,l.jsx)(`p`,{role:`status`,className:`text-[12px] text-muted-foreground`,children:n?`Connected with a token of ${e.length} characters.`:``})]})}var h=e({SecretInputMasking:()=>g});function g(){return(0,l.jsxs)(`div`,{className:`flex flex-wrap items-start justify-center gap-6`,children:[(0,l.jsxs)(`div`,{className:`grid w-full max-w-xs gap-1.5`,children:[(0,l.jsx)(o,{htmlFor:`token-password`,children:`Access token (password masking)`}),(0,l.jsx)(s,{id:`token-password`,defaultValue:`tok_demo_4f8a2c91e7b3`,pasteButton:!0})]}),(0,l.jsxs)(`div`,{className:`grid w-full max-w-xs gap-1.5`,children:[(0,l.jsx)(o,{htmlFor:`token-text`,children:`Access token (text masking)`}),(0,l.jsx)(s,{id:`token-text`,defaultValue:`tok_demo_4f8a2c91e7b3`,masking:`text`,pasteButton:!0})]})]})}var _=e({SecretInputWithPaste:()=>v});function v(){return(0,l.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,l.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,l.jsx)(o,{htmlFor:`token`,children:`Access token`}),(0,l.jsx)(s,{id:`token`,name:`token`,placeholder:`tok_demo_…`,pasteButton:!0})]})})}var y=`import { Label } from "@kitora/ui/label"
import { SecretInput } from "@kitora/ui/secret-input"

// stands in for a browser that refuses to let the page read the clipboard
const refuse = () => Promise.reject(new DOMException("Read permission denied.", "NotAllowedError"))

export function SecretInputClipboardRefused() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid w-full max-w-sm gap-1.5">
        <Label htmlFor="signing-key">Signing key</Label>
        <SecretInput id="signing-key" defaultValue="tok_demo_7d1f0c2a9b" pasteButton readClipboard={refuse} />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(y,()=>r(()=>import(`./clipboard-refused-CNbYlGAG.js`),[]));var b=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Label } from "@kitora/ui/label"
import { SecretInput } from "@kitora/ui/secret-input"

export function SecretInputCompose() {
  const [token, setToken] = useState("")
  const [saved, setSaved] = useState(false)
  return (
    <form
      className="mx-auto grid w-full max-w-sm gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
      }}
    >
      <div className="grid gap-1.5">
        <Label htmlFor="acme-token">Acme API token</Label>
        <SecretInput id="acme-token" name="token" value={token} onValueChange={(v) => (setToken(v), setSaved(false))} pasteButton placeholder="tok_demo_…" />
        <p className="text-[12px] text-muted-foreground">Create one under Settings → API in your Acme account.</p>
      </div>
      <Button type="submit" disabled={token === ""}>
        Connect
      </Button>
      <p role="status" className="text-[12px] text-muted-foreground">{saved ? \`Connected with a token of \${token.length} characters.\` : ""}</p>
    </form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(b,()=>r(()=>import(`./compose-D3fafcH-2.js`),[]));var x=`import { Label } from "@kitora/ui/label"
import { SecretInput } from "@kitora/ui/secret-input"

export function SecretInputMasking() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <div className="grid w-full max-w-xs gap-1.5">
        <Label htmlFor="token-password">Access token (password masking)</Label>
        <SecretInput id="token-password" defaultValue="tok_demo_4f8a2c91e7b3" pasteButton />
      </div>
      <div className="grid w-full max-w-xs gap-1.5">
        <Label htmlFor="token-text">Access token (text masking)</Label>
        <SecretInput id="token-text" defaultValue="tok_demo_4f8a2c91e7b3" masking="text" pasteButton />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(x,()=>r(()=>import(`./masking-arIeb6K1.js`),[]));var S=`import { Label } from "@kitora/ui/label"
import { SecretInput } from "@kitora/ui/secret-input"

export function SecretInputWithPaste() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid w-full max-w-sm gap-1.5">
        <Label htmlFor="token">Access token</Label>
        <SecretInput id="token" name="token" placeholder="tok_demo_…" pasteButton />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>r(()=>import(`./with-paste-OCgKsRqt.js`),[]));var C={"./demos/secret-input/clipboard-refused.tsx":c,"./demos/secret-input/compose.tsx":f,"./demos/secret-input/masking.tsx":h,"./demos/secret-input/with-paste.tsx":_},w={"./demos/secret-input/clipboard-refused.tsx":y,"./demos/secret-input/compose.tsx":b,"./demos/secret-input/masking.tsx":x,"./demos/secret-input/with-paste.tsx":S};export{C as modules,w as sources};