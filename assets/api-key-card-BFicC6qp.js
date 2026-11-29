import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{t as n}from"./switch-tflNUZYW.js";import{t as r}from"./plus-CktK2z9f.js";import{t as i}from"./trash-2-BDplcvAS.js";import{Gc as a,Oc as o,Vc as s,ri as c}from"./index-8cM3uV-9.js";import{t as l}from"./badge-BuGa8gD1.js";import{t as u}from"./label--mgWIx6o.js";import{n as d,t as f}from"./alert-BZSCcBJy.js";import{t as p}from"./defaults-CmIYclVs.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./api-key-card-BT2hEsUo.js";var S=e({ApiKeyCardAppDefaults:()=>T}),C=s(),w={apiKeyCard:{showChars:2,labels:{created:e=>`créée ${e}`,used:e=>`utilisée ${e}`,reveal:`Afficher la clé`,hide:`Masquer la clé`,copy:`Copier la clé`,copied:`Copiée`,copyFailed:`Échec de la copie`,rotate:`Renouveler la clé`,rotating:`Renouvellement`}}};function T(){return(0,C.jsx)(p,{...w,children:(0,C.jsx)(`div`,{className:`w-full max-w-md`,children:(0,C.jsx)(x,{name:`Production · ingest`,value:`dk_live_xxxxxxxxxxxxxxxxxxxxxxxx`,createdAt:`il y a 14 jours`,lastUsed:`il y a 2 heures`,onRotate:()=>{}})})})}var E=e({ApiKeyCardComposeKeysPanel:()=>D});function D(){return(0,C.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,C.jsxs)(`div`,{className:`w-full max-w-md space-y-3`,children:[(0,C.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,C.jsx)(`h3`,{className:`text-sm font-semibold`,children:`API keys`}),(0,C.jsxs)(c,{size:`sm`,children:[(0,C.jsx)(r,{}),`New key`]})]}),(0,C.jsx)(f,{children:(0,C.jsx)(d,{children:`Keys grant full access. Never commit them to a repo.`})}),(0,C.jsx)(x,{name:`Production`,value:`dk_live_xxxxxxxxxxxxxxxxxxxxxxxx`,createdAt:`14 days ago`,lastUsed:`2 hours ago`,onRotate:()=>{}})]})})}var O=e({ApiKeyCardControlledReveal:()=>A}),k=t(a(),1);function A(){let[e,t]=(0,k.useState)(!1),[r,i]=(0,k.useState)(0);return(0,C.jsxs)(`div`,{className:`w-full max-w-md space-y-3`,children:[(0,C.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,C.jsx)(n,{id:`reveal-all`,checked:e,onCheckedChange:t}),(0,C.jsx)(u,{htmlFor:`reveal-all`,children:`Show key`}),(0,C.jsxs)(`span`,{className:`ms-auto text-xs text-muted-foreground`,children:[`Copied `,r,` times`]})]}),(0,C.jsx)(x,{name:`Production · ingest`,value:`dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx`,createdAt:`14 days ago`,revealed:e,onRevealedChange:t,onCopy:()=>i(e=>e+1)}),(0,C.jsx)(x,{name:`Webhook signing secret`,value:`whsec_9b2d7f3a`,canReveal:!1,maskLength:16,createdAt:`shown once at creation`})]})}var j=e({ApiKeyCardParts:()=>M});function M(){return(0,C.jsx)(`div`,{className:`w-full max-w-md`,children:(0,C.jsxs)(b,{value:`dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx`,labels:{created:e=>`créée ${e}`,reveal:`Afficher la clé`,hide:`Masquer la clé`,copy:`Copier la clé`,copied:`Copiée`,copyFailed:`Échec de la copie`},children:[(0,C.jsx)(m,{name:`Production`,createdAt:`il y a 3 jours`,children:(0,C.jsx)(l,{variant:`secondary`,children:`active`})}),(0,C.jsxs)(g,{children:[(0,C.jsx)(h,{}),(0,C.jsxs)(_,{children:[(0,C.jsx)(v,{}),(0,C.jsx)(y,{}),(0,C.jsx)(c,{variant:`outline`,size:`icon-sm`,"aria-label":`Révoquer la clé`,children:(0,C.jsx)(i,{})})]})]})]})})}var N=e({ApiKeyCardRevealCopyRotate:()=>P});function P(){return(0,C.jsx)(`div`,{className:`flex flex-wrap items-center gap-3 justify-start`,children:(0,C.jsxs)(`div`,{className:`w-full max-w-md space-y-3`,children:[(0,C.jsx)(x,{name:`Production · ingest`,value:`dk_live_xxxxxxxxxxxxxxxxxxxxxxxx`,createdAt:`14 days ago`,lastUsed:`2 hours ago`,onRotate:()=>{}}),(0,C.jsx)(x,{name:`Preview · read-only`,value:`dk_test_xxxxxxxxxxxxxxxxxxxxxxxx_8a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p`,createdAt:`2 days ago`,lastUsed:`never`})]})})}var F=e({ApiKeyCardRotating:()=>L});function I(){return`dk_live_${Math.random().toString(36).slice(2,14)}${Math.random().toString(36).slice(2,14)}`}function L(){let[e,t]=(0,k.useState)(`dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx`),[n,r]=(0,k.useState)(!1);return(0,C.jsx)(`div`,{className:`w-full max-w-md`,children:(0,C.jsx)(x,{name:`Production`,value:e,maskLength:20,createdAt:`just now`,onRotate:()=>{r(!0),setTimeout(()=>{t(I()),r(!1)},1500)},rotating:n})})}var R=`import { APIKeyCard } from "@kitora/ui/api-key-card"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"

// Set once at the app's root: every key card below shows two characters on each side and speaks French.
const KEYS: UIDefaults = {
  apiKeyCard: {
    showChars: 2,
    labels: { created: (when) => \`créée \${when}\`, used: (when) => \`utilisée \${when}\`, reveal: "Afficher la clé", hide: "Masquer la clé", copy: "Copier la clé", copied: "Copiée", copyFailed: "Échec de la copie", rotate: "Renouveler la clé", rotating: "Renouvellement" },
  },
}

export function ApiKeyCardAppDefaults() {
  return (
    <UIDefaultsProvider {...KEYS}>
      <div className="w-full max-w-md">
        <APIKeyCard name="Production · ingest" value="dk_live_xxxxxxxxxxxxxxxxxxxxxxxx" createdAt="il y a 14 jours" lastUsed="il y a 2 heures" onRotate={() => {}} />
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>o(()=>import(`./app-defaults-BEQL-pV0.js`),[]));var z=`import { Plus } from "lucide-react"
import { APIKeyCard } from "@kitora/ui/api-key-card"
import { Button } from "@kitora/ui/button"
import { Alert, AlertDescription } from "@kitora/ui/alert"

export function ApiKeyCardComposeKeysPanel() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="w-full max-w-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">API keys</h3>
          <Button size="sm">
            <Plus />
            New key
          </Button>
        </div>
        <Alert>
          <AlertDescription>Keys grant full access. Never commit them to a repo.</AlertDescription>
        </Alert>
        <APIKeyCard name="Production" value="dk_live_xxxxxxxxxxxxxxxxxxxxxxxx" createdAt="14 days ago" lastUsed="2 hours ago" onRotate={() => {}} />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>o(()=>import(`./compose-B-DCf1-e.js`),[]));var B=`import { useState } from "react"
import { APIKeyCard } from "@kitora/ui/api-key-card"
import { Switch } from "@kitora/ui/switch"
import { Label } from "@kitora/ui/label"

export function ApiKeyCardControlledReveal() {
  const [revealed, setRevealed] = useState(false)
  const [copies, setCopies] = useState(0)
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center gap-2">
        <Switch id="reveal-all" checked={revealed} onCheckedChange={setRevealed} />
        <Label htmlFor="reveal-all">Show key</Label>
        <span className="ms-auto text-xs text-muted-foreground">Copied {copies} times</span>
      </div>
      <APIKeyCard
        name="Production · ingest"
        value="dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx"
        createdAt="14 days ago"
        revealed={revealed}
        onRevealedChange={setRevealed}
        onCopy={() => setCopies((n) => n + 1)}
      />
      <APIKeyCard name="Webhook signing secret" value="whsec_9b2d7f3a" canReveal={false} maskLength={16} createdAt="shown once at creation" />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(B,()=>o(()=>import(`./controlled-reveal-Cv9t1oop.js`),[]));var V=`import { Trash2 } from "lucide-react"
import { ApiKeyCardActions, ApiKeyCardCopyButton, ApiKeyCardField, ApiKeyCardHeader, ApiKeyCardRevealButton, ApiKeyCardRoot, ApiKeyCardValue } from "@kitora/ui/api-key-card"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"

export function ApiKeyCardParts() {
  return (
    <div className="w-full max-w-md">
      <ApiKeyCardRoot value="dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx" labels={{ created: (when) => \`créée \${when}\`, reveal: "Afficher la clé", hide: "Masquer la clé", copy: "Copier la clé", copied: "Copiée", copyFailed: "Échec de la copie" }}>
        <ApiKeyCardHeader name="Production" createdAt="il y a 3 jours">
          <Badge variant="secondary">active</Badge>
        </ApiKeyCardHeader>
        <ApiKeyCardField>
          <ApiKeyCardValue />
          <ApiKeyCardActions>
            <ApiKeyCardRevealButton />
            <ApiKeyCardCopyButton />
            <Button variant="outline" size="icon-sm" aria-label="Révoquer la clé">
              <Trash2 />
            </Button>
          </ApiKeyCardActions>
        </ApiKeyCardField>
      </ApiKeyCardRoot>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>o(()=>import(`./parts-DiuK0iAm.js`),[]));var H=`import { APIKeyCard } from "@kitora/ui/api-key-card"

export function ApiKeyCardRevealCopyRotate() {
  return (
    <div className="flex flex-wrap items-center gap-3 justify-start">
      <div className="w-full max-w-md space-y-3">
        <APIKeyCard
          name="Production · ingest"
          value="dk_live_xxxxxxxxxxxxxxxxxxxxxxxx"
          createdAt="14 days ago"
          lastUsed="2 hours ago"
          onRotate={() => {}}
        />
        <APIKeyCard name="Preview · read-only" value="dk_test_xxxxxxxxxxxxxxxxxxxxxxxx_8a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p" createdAt="2 days ago" lastUsed="never" />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>o(()=>import(`./reveal-copy-rotate-DlIBCz6c.js`),[]));var U=`import { useState } from "react"
import { APIKeyCard } from "@kitora/ui/api-key-card"

function newKey() {
  return \`dk_live_\${Math.random().toString(36).slice(2, 14)}\${Math.random().toString(36).slice(2, 14)}\`
}

export function ApiKeyCardRotating() {
  const [value, setValue] = useState("dk_demo_xxxxxxxxxxxxxxxxxxxxxxxx")
  const [rotating, setRotating] = useState(false)
  const rotate = () => {
    setRotating(true)
    setTimeout(() => {
      setValue(newKey())
      setRotating(false)
    }, 1500)
  }
  return (
    <div className="w-full max-w-md">
      <APIKeyCard name="Production" value={value} maskLength={20} createdAt="just now" onRotate={rotate} rotating={rotating} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(U,()=>o(()=>import(`./rotating-BVEMK7M-.js`),[]));var W={"./demos/api-key-card/app-defaults.tsx":S,"./demos/api-key-card/compose.tsx":E,"./demos/api-key-card/controlled-reveal.tsx":O,"./demos/api-key-card/parts.tsx":j,"./demos/api-key-card/reveal-copy-rotate.tsx":N,"./demos/api-key-card/rotating.tsx":F},G={"./demos/api-key-card/app-defaults.tsx":R,"./demos/api-key-card/compose.tsx":z,"./demos/api-key-card/controlled-reveal.tsx":B,"./demos/api-key-card/parts.tsx":V,"./demos/api-key-card/reveal-copy-rotate.tsx":H,"./demos/api-key-card/rotating.tsx":U};export{W as modules,G as sources};