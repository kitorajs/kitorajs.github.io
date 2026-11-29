import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{t as n}from"./switch-tflNUZYW.js";import{t as r}from"./input-yCvY4RT1.js";import{Gc as i,Oc as a,Vc as o,ri as s}from"./index-8cM3uV-9.js";import{t as c}from"./label--mgWIx6o.js";import{t as l}from"./defaults-CmIYclVs.js";import{a as u,i as d,n as f,o as p,r as m,s as h}from"./password-input-BGwrEwf3.js";var g=e({PasswordInputAppDefaults:()=>y}),_=o(),v={passwordInput:{labels:{show:`Afficher le mot de passe`,hide:`Masquer le mot de passe`},capsLockHint:!0,capsLockLabel:`Verr. Maj activé`,strengthLabels:[`Trop court`,`Faible`,`Moyen`,`Fort`,`Excellent`]}};function y(){return(0,_.jsx)(l,{...v,children:(0,_.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,_.jsx)(c,{htmlFor:`defaults-password`,children:`Mot de passe`}),(0,_.jsx)(f,{id:`defaults-password`,defaultValue:`acme-2026`,showStrength:!0})]})})}var b=e({PasswordInputCapsLockControlled:()=>S}),x=t(i(),1);function S(){let[e,t]=(0,x.useState)(!1);return(0,_.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,_.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,_.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,_.jsx)(c,{htmlFor:`pw-caps`,children:`Password`}),(0,_.jsxs)(c,{htmlFor:`pw-show`,className:`gap-2 text-xs font-normal text-muted-foreground`,children:[`Show password`,(0,_.jsx)(n,{id:`pw-show`,checked:e,onCheckedChange:t})]})]}),(0,_.jsx)(f,{id:`pw-caps`,placeholder:`Turn Caps Lock on and type`,capsLockHint:!0,revealed:e,onRevealedChange:t})]})})}var C=e({PasswordInputComposeSignUpForm:()=>w});function w(){let e=(0,x.useId)();return(0,_.jsxs)(`form`,{className:`grid w-full max-w-sm gap-3`,onSubmit:e=>e.preventDefault(),children:[(0,_.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,_.jsx)(c,{htmlFor:`${e}-email`,children:`Email`}),(0,_.jsx)(r,{id:`${e}-email`,type:`email`,autoComplete:`email`,placeholder:`you@example.com`})]}),(0,_.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,_.jsx)(c,{htmlFor:`${e}-password`,children:`Password`}),(0,_.jsx)(f,{id:`${e}-password`,autoComplete:`new-password`,showStrength:!0})]}),(0,_.jsx)(s,{type:`submit`,className:`w-full`,children:`Create account`})]})}var T=e({PasswordInputPartsAndScorer:()=>O}),E=e=>{if(e.length<10)return{score:e.length<6?0:1};let t=Number(/\d/.test(e))+Number(/[^A-Za-z0-9]/.test(e));return{score:t===2?4:t===1?3:2}},D=[`Muy corta`,`Débil`,`Aceptable`,`Fuerte`,`Excelente`];function O(){return(0,_.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,_.jsxs)(u,{className:`w-full max-w-sm gap-2`,children:[(0,_.jsx)(c,{htmlFor:`pw-parts`,children:`Contraseña`}),(0,_.jsx)(p,{scorePassword:E,strengthLabels:D}),(0,_.jsx)(d,{id:`pw-parts`,placeholder:`Al menos 10 caracteres`,children:(0,_.jsx)(h,{labels:{show:`Mostrar contraseña`,hide:`Ocultar contraseña`}})}),(0,_.jsx)(m,{children:`Bloq Mayús está activado`})]})})}var k=e({PasswordInputWithReveal:()=>A});function A(){return(0,_.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,_.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,_.jsx)(c,{htmlFor:`pw`,children:`Password`}),(0,_.jsx)(f,{id:`pw`,placeholder:`••••••••`})]})})}var j=e({PasswordInputWithStrengthMeter:()=>M});function M(){return(0,_.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,_.jsxs)(`div`,{className:`grid w-full max-w-sm gap-1.5`,children:[(0,_.jsx)(c,{htmlFor:`pw2`,children:`New password`}),(0,_.jsx)(f,{id:`pw2`,placeholder:`••••••••`,showStrength:!0})]})})}var N=`import { Label } from "@kitora/ui/label"
import { PasswordInput } from "@kitora/ui/password-input"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"

// Set once at the app's root: every password input below speaks French and warns about Caps Lock. A prop on one use wins.
const FRENCH: UIDefaults = {
  passwordInput: {
    labels: { show: "Afficher le mot de passe", hide: "Masquer le mot de passe" },
    capsLockHint: true,
    capsLockLabel: "Verr. Maj activé",
    strengthLabels: ["Trop court", "Faible", "Moyen", "Fort", "Excellent"],
  },
}

export function PasswordInputAppDefaults() {
  return (
    <UIDefaultsProvider {...FRENCH}>
      <div className="grid w-full max-w-sm gap-1.5">
        <Label htmlFor="defaults-password">Mot de passe</Label>
        <PasswordInput id="defaults-password" defaultValue="acme-2026" showStrength />
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(N,()=>a(()=>import(`./app-defaults-BLgi7BuF.js`),[]));var P=`import { useState } from "react"
import { Label } from "@kitora/ui/label"
import { PasswordInput } from "@kitora/ui/password-input"
import { Switch } from "@kitora/ui/switch"

export function PasswordInputCapsLockControlled() {
  const [shown, setShown] = useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid w-full max-w-sm gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="pw-caps">Password</Label>
          <Label htmlFor="pw-show" className="gap-2 text-xs font-normal text-muted-foreground">
            Show password
            <Switch id="pw-show" checked={shown} onCheckedChange={setShown} />
          </Label>
        </div>
        <PasswordInput id="pw-caps" placeholder="Turn Caps Lock on and type" capsLockHint revealed={shown} onRevealedChange={setShown} />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>a(()=>import(`./caps-lock-controlled-BugXYZRa.js`),[]));var F=`import { useId } from "react"
import { Button } from "@kitora/ui/button"
import { Input } from "@kitora/ui/input"
import { Label } from "@kitora/ui/label"
import { PasswordInput } from "@kitora/ui/password-input"

export function PasswordInputComposeSignUpForm() {
  const id = useId()
  return (
    <form className="grid w-full max-w-sm gap-3" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-1.5">
        <Label htmlFor={\`\${id}-email\`}>Email</Label>
        <Input id={\`\${id}-email\`} type="email" autoComplete="email" placeholder="you@example.com" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={\`\${id}-password\`}>Password</Label>
        <PasswordInput id={\`\${id}-password\`} autoComplete="new-password" showStrength />
      </div>
      <Button type="submit" className="w-full">
        Create account
      </Button>
    </form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>a(()=>import(`./compose-CBBX_-R5.js`),[]));var I=`import { Label } from "@kitora/ui/label"
import { PasswordInputCapsLockHint, PasswordInputInput, PasswordInputRoot, PasswordInputToggle, PasswordInputStrength, type PasswordScorer } from "@kitora/ui/password-input"

// A policy of your own: length first, then one point each for a digit and a symbol.
const policy: PasswordScorer = (pw) => {
  if (pw.length < 10) return { score: pw.length < 6 ? 0 : 1 }
  const extras = Number(/\\d/.test(pw)) + Number(/[^A-Za-z0-9]/.test(pw))
  return { score: extras === 2 ? 4 : extras === 1 ? 3 : 2 }
}

const WORDS = ["Muy corta", "Débil", "Aceptable", "Fuerte", "Excelente"] as const

export function PasswordInputPartsAndScorer() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <PasswordInputRoot className="w-full max-w-sm gap-2">
        <Label htmlFor="pw-parts">Contraseña</Label>
        <PasswordInputStrength scorePassword={policy} strengthLabels={WORDS} />
        <PasswordInputInput id="pw-parts" placeholder="Al menos 10 caracteres">
          <PasswordInputToggle labels={{ show: "Mostrar contraseña", hide: "Ocultar contraseña" }} />
        </PasswordInputInput>
        <PasswordInputCapsLockHint>Bloq Mayús está activado</PasswordInputCapsLockHint>
      </PasswordInputRoot>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(I,()=>a(()=>import(`./parts-and-scorer-Bpr2n6ww.js`),[]));var L=`import { Label } from "@kitora/ui/label"
import { PasswordInput } from "@kitora/ui/password-input"

export function PasswordInputWithReveal() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid w-full max-w-sm gap-1.5">
        <Label htmlFor="pw">Password</Label>
        <PasswordInput id="pw" placeholder="••••••••" />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>a(()=>import(`./with-reveal-Cv6ebfHY.js`),[]));var R=`import { Label } from "@kitora/ui/label"
import { PasswordInput } from "@kitora/ui/password-input"

export function PasswordInputWithStrengthMeter() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid w-full max-w-sm gap-1.5">
        <Label htmlFor="pw2">New password</Label>
        <PasswordInput id="pw2" placeholder="••••••••" showStrength />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>a(()=>import(`./with-strength-meter-hcEqRotO.js`),[]));var z={"./demos/password-input/app-defaults.tsx":g,"./demos/password-input/caps-lock-controlled.tsx":b,"./demos/password-input/compose.tsx":C,"./demos/password-input/parts-and-scorer.tsx":T,"./demos/password-input/with-reveal.tsx":k,"./demos/password-input/with-strength-meter.tsx":j},B={"./demos/password-input/app-defaults.tsx":N,"./demos/password-input/caps-lock-controlled.tsx":P,"./demos/password-input/compose.tsx":F,"./demos/password-input/parts-and-scorer.tsx":I,"./demos/password-input/with-reveal.tsx":L,"./demos/password-input/with-strength-meter.tsx":R};export{z as modules,B as sources};