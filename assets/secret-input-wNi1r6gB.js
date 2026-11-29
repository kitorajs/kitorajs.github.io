import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Gc as n,Oc as r,Vc as i,ri as a}from"./index-8cM3uV-9.js";import{t as o}from"./label--mgWIx6o.js";import{t as s}from"./defaults-CmIYclVs.js";import{n as c}from"./secret-input-BWrdX4oO.js";var l=e({SecretInputAppDefaults:()=>f}),u=i(),d={secretInput:{masking:`text`,pasteButton:!0,labels:{show:`Afficher la valeur`,hide:`Masquer la valeur`,paste:`Coller depuis le presse-papiers`}}};function f(){return(0,u.jsx)(s,{...d,children:(0,u.jsxs)(`div`,{className:`grid w-full max-w-sm gap-3`,children:[(0,u.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`defaults-token`,children:`Jeton d'accès`}),(0,u.jsx)(c,{id:`defaults-token`,defaultValue:`tok_demo_7d1f0c2a9b`})]}),(0,u.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`defaults-key`,children:`Clé de signature (masking="password" ici)`}),(0,u.jsx)(c,{id:`defaults-key`,defaultValue:`key_demo_41aa09`,masking:`password`})]})]})})}var p=e({SecretInputClipboardRefused:()=>h}),m=()=>Promise.reject(new DOMException(`Read permission denied.`,`NotAllowedError`));function h(){return(0,u.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,u.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`signing-key`,children:`Signing key`}),(0,u.jsx)(c,{id:`signing-key`,defaultValue:`tok_demo_7d1f0c2a9b`,pasteButton:!0,readClipboard:m})]})})}var g=e({SecretInputCompose:()=>v}),_=t(n(),1);function v(){let[e,t]=(0,_.useState)(``),[n,r]=(0,_.useState)(!1);return(0,u.jsxs)(`form`,{className:`mx-auto grid w-full max-w-sm gap-3`,onSubmit:e=>{e.preventDefault(),r(!0)},children:[(0,u.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`acme-token`,children:`Acme API token`}),(0,u.jsx)(c,{id:`acme-token`,name:`token`,value:e,onValueChange:e=>(t(e),r(!1)),pasteButton:!0,placeholder:`tok_demo_…`}),(0,u.jsx)(`p`,{className:`text-[12px] text-muted-foreground`,children:`Create one under Settings → API in your Acme account.`})]}),(0,u.jsx)(a,{type:`submit`,disabled:e===``,children:`Connect`}),(0,u.jsx)(`p`,{role:`status`,className:`text-[12px] text-muted-foreground`,children:n?`Connected with a token of ${e.length} characters.`:``})]})}var y=e({SecretInputMasking:()=>b});function b(){return(0,u.jsxs)(`div`,{className:`flex flex-wrap items-start justify-center gap-6`,children:[(0,u.jsxs)(`div`,{className:`grid w-full max-w-xs gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`token-password`,children:`Access token (password masking)`}),(0,u.jsx)(c,{id:`token-password`,defaultValue:`tok_demo_4f8a2c91e7b3`,pasteButton:!0})]}),(0,u.jsxs)(`div`,{className:`grid w-full max-w-xs gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`token-text`,children:`Access token (text masking)`}),(0,u.jsx)(c,{id:`token-text`,defaultValue:`tok_demo_4f8a2c91e7b3`,masking:`text`,pasteButton:!0})]})]})}var x=e({SecretInputWithPaste:()=>S});function S(){return(0,u.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,u.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,u.jsx)(o,{htmlFor:`token`,children:`Access token`}),(0,u.jsx)(c,{id:`token`,name:`token`,placeholder:`tok_demo_…`,pasteButton:!0})]})})}var C=`import { Label } from "@kitora/ui/label"
import { SecretInput } from "@kitora/ui/secret-input"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"

// Set once at the app's root: every secret input below is masked as text (no password manager takes it for a
// credential), has a paste button and speaks French. The second input sets its own masking, which wins.
const SECRETS: UIDefaults = {
  secretInput: {
    masking: "text",
    pasteButton: true,
    labels: { show: "Afficher la valeur", hide: "Masquer la valeur", paste: "Coller depuis le presse-papiers" },
  },
}

export function SecretInputAppDefaults() {
  return (
    <UIDefaultsProvider {...SECRETS}>
      <div className="grid w-full max-w-sm gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="defaults-token">Jeton d'accès</Label>
          <SecretInput id="defaults-token" defaultValue="tok_demo_7d1f0c2a9b" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="defaults-key">Clé de signature (masking="password" ici)</Label>
          <SecretInput id="defaults-key" defaultValue="key_demo_41aa09" masking="password" />
        </div>
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(C,()=>r(()=>import(`./app-defaults-LzU12j2x.js`),[]));var w=`import { Label } from "@kitora/ui/label"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(w,()=>r(()=>import(`./clipboard-refused-Ce2PiAhp.js`),[]));var T=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(T,()=>r(()=>import(`./compose-CfJOJx_G.js`),[]));var E=`import { Label } from "@kitora/ui/label"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>r(()=>import(`./masking-a1E_Fl4L.js`),[]));var D=`import { Label } from "@kitora/ui/label"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>r(()=>import(`./with-paste-CMHLqopt.js`),[]));var O={"./demos/secret-input/app-defaults.tsx":l,"./demos/secret-input/clipboard-refused.tsx":p,"./demos/secret-input/compose.tsx":g,"./demos/secret-input/masking.tsx":y,"./demos/secret-input/with-paste.tsx":x},k={"./demos/secret-input/app-defaults.tsx":C,"./demos/secret-input/clipboard-refused.tsx":w,"./demos/secret-input/compose.tsx":T,"./demos/secret-input/masking.tsx":E,"./demos/secret-input/with-paste.tsx":D};export{O as modules,k as sources};