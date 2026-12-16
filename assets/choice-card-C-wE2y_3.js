import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{i as n,r,s as i,t as a}from"./field-CDZaXZIy.js";import{t as o}from"./building-2-wLEyXeZ2.js";import{t as s}from"./rocket-BdEclDkz.js";import{Kc as c,Nc as l,Vi as u,Xc as d,ci as f}from"./index-CHmuHawV.js";import{t as p}from"./label-9WUr6GNH.js";import{a as m,i as h,n as g,o as _,t as v}from"./card-DzUQ9dLm.js";import{t as y}from"./contextual-help-C3xrHWf5.js";import{a as b,c as x,i as S,n as C,o as w,r as T,t as E}from"./choice-card-CQ7l4xjG.js";var D=u(`sprout`,[[`path`,{d:`M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3`,key:`139s4v`}],[`path`,{d:`M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4`,key:`1dlkgp`}],[`path`,{d:`M5 21h14`,key:`11awu3`}]]),O=e({ChoiceCardAddOns:()=>M}),k=t(d(),1),A=c(),j=[{value:`backups`,title:`Daily backups`,price:`+$4`,description:`Thirty days of restore points.`},{value:`domains`,title:`Custom domains`,price:`+$2`,description:`Serve from your own hostname.`},{value:`analytics`,title:`Analytics`,price:`+$6`,description:`Traffic and conversion reports.`},{value:`priority`,title:`Priority support`,price:`+$15`,description:`A reply within four business hours.`}];function M(){let[e,t]=(0,k.useState)([`backups`]);return(0,A.jsxs)(`div`,{className:`grid w-full max-w-2xl gap-3`,children:[(0,A.jsx)(T,{type:`checkbox`,"aria-label":`Add-ons`,name:`addons`,columns:2,value:e,onValueChange:t,children:j.map(e=>(0,A.jsxs)(E,{value:e.value,children:[(0,A.jsx)(x,{children:e.title}),(0,A.jsx)(w,{children:e.price}),(0,A.jsx)(C,{children:e.description}),(0,A.jsx)(b,{})]},e.value))}),(0,A.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`Chosen: `,(0,A.jsx)(`span`,{className:`font-medium text-foreground`,children:e.length?e.join(`, `):`none`})]})]})}var N=e({ChoiceCardColumns:()=>F}),P=[{value:`xs`,title:`XS`,meta:`1 vCPU`},{value:`s`,title:`S`,meta:`2 vCPU`},{value:`m`,title:`M`,meta:`4 vCPU`},{value:`l`,title:`L`,meta:`8 vCPU`}];function F(){return(0,A.jsxs)(`div`,{className:`grid w-full max-w-3xl gap-6`,children:[(0,A.jsx)(T,{type:`radio`,"aria-label":`Machine size, four columns`,columns:4,orientation:`horizontal`,defaultValue:`m`,children:P.map(e=>(0,A.jsxs)(E,{value:e.value,children:[(0,A.jsx)(x,{children:e.title}),(0,A.jsx)(w,{children:e.meta}),(0,A.jsx)(b,{})]},e.value))}),(0,A.jsx)(T,{type:`radio`,"aria-label":`Machine size, one column`,defaultValue:`s`,className:`max-w-sm`,children:P.slice(0,2).map(e=>(0,A.jsxs)(E,{value:e.value,children:[(0,A.jsx)(x,{children:e.title}),(0,A.jsx)(w,{children:e.meta}),(0,A.jsx)(b,{})]},e.value))})]})}var I=e({ChoiceCardComposeCheckout:()=>ee});function ee(){let[e,t]=(0,k.useState)(null);return(0,A.jsx)(v,{className:`w-full max-w-lg`,children:(0,A.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),t(new URLSearchParams([...new FormData(e.currentTarget)].map(([e,t])=>[e,String(t)])).toString())},children:[(0,A.jsx)(m,{children:(0,A.jsx)(_,{children:`Upgrade your workspace`})}),(0,A.jsxs)(g,{className:`grid gap-4`,children:[(0,A.jsxs)(`div`,{className:`grid gap-2`,children:[(0,A.jsx)(p,{id:`compose-billing`,children:`Billing`}),(0,A.jsxs)(T,{type:`radio`,"aria-labelledby":`compose-billing`,name:`billing`,columns:2,defaultValue:`yearly`,required:!0,children:[(0,A.jsxs)(E,{value:`monthly`,children:[(0,A.jsx)(x,{children:`Monthly`}),(0,A.jsx)(w,{children:`$15`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`yearly`,children:[(0,A.jsx)(x,{children:`Yearly`}),(0,A.jsx)(w,{children:`$144`}),(0,A.jsx)(C,{children:`Two months free`}),(0,A.jsx)(b,{})]})]})]}),(0,A.jsxs)(`div`,{className:`grid gap-2`,children:[(0,A.jsx)(p,{id:`compose-extras`,children:`Extras`}),(0,A.jsxs)(T,{type:`checkbox`,"aria-labelledby":`compose-extras`,name:`extras`,children:[(0,A.jsxs)(E,{value:`seats`,children:[(0,A.jsx)(x,{children:`Five more seats`}),(0,A.jsx)(w,{children:`+$20`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`storage`,children:[(0,A.jsx)(x,{children:`100 GB storage`}),(0,A.jsx)(w,{children:`+$5`}),(0,A.jsx)(b,{})]})]})]})]}),(0,A.jsxs)(h,{className:`flex-col items-stretch gap-2`,children:[(0,A.jsx)(f,{type:`submit`,children:`Continue`}),e===null?null:(0,A.jsxs)(`p`,{role:`status`,className:`text-xs break-all text-muted-foreground`,children:[`Posted `,e||`nothing`]})]})]})})}var L=e({ChoiceCardDisabledAndReadOnly:()=>R});function R(){return(0,A.jsxs)(`div`,{className:`grid w-full max-w-2xl gap-6 sm:grid-cols-2`,children:[(0,A.jsxs)(T,{type:`radio`,"aria-label":`Region`,defaultValue:`eu`,children:[(0,A.jsxs)(E,{value:`eu`,children:[(0,A.jsx)(x,{children:`Europe`}),(0,A.jsx)(C,{children:`Frankfurt`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`us`,children:[(0,A.jsx)(x,{children:`United States`}),(0,A.jsx)(C,{children:`Virginia`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`ap`,disabled:!0,children:[(0,A.jsx)(x,{children:`Asia Pacific`}),(0,A.jsx)(C,{children:`Coming soon: the arrow keys skip it`}),(0,A.jsx)(b,{})]})]}),(0,A.jsxs)(T,{type:`checkbox`,"aria-label":`Included features`,defaultValue:[`sso`,`audit`],readOnly:!0,children:[(0,A.jsxs)(E,{value:`sso`,children:[(0,A.jsx)(x,{children:`Single sign-on`}),(0,A.jsx)(C,{children:`Read-only: focusable, not editable`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`audit`,children:[(0,A.jsx)(x,{children:`Audit log`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`scim`,children:[(0,A.jsx)(x,{children:`SCIM provisioning`}),(0,A.jsx)(b,{})]})]})]})}var z=e({ChoiceCardHelpAndLayout:()=>V}),B=[{value:`acme`,title:`Acme Ads`,meta:`Acme`,description:`Ad spend and clicks per day.`},{value:`widget`,title:`Widget Mail`,meta:`Widget Mail`,description:`Every order and refund with its lines, discounts, shipping, payments, fulfillments and returns, the store's own sales reports per day, abandoned carts, and every product, variant and stock level, with every change kept.`,help:`Widget Mail sends its orders once an hour. The first load copies the last two years; after that only changes arrive.`},{value:`demo`,title:`Demo Shop`,meta:`Demo`,description:`Orders and products.`},{value:`example`,title:`Example Search`,meta:`Example Co`,description:`Search clicks per page and day.`}];function V(){return(0,A.jsx)(`div`,{className:`grid w-full max-w-2xl gap-6`,children:[void 0,1].map(e=>(0,A.jsx)(T,{type:`radio`,"aria-label":e?`Type, one line each`:`Type`,columns:2,defaultValue:`acme`,descriptionLines:e,children:B.map(e=>(0,A.jsxs)(E,{value:e.value,help:e.help?(0,A.jsx)(y,{label:`About ${e.title}`,title:e.title,children:e.help}):void 0,children:[(0,A.jsx)(x,{children:e.title}),(0,A.jsx)(w,{children:e.meta}),(0,A.jsx)(C,{children:e.description}),(0,A.jsx)(b,{})]},e.value))},e??0))})}var H=e({ChoiceCardInAField:()=>U});function U(){let[e,t]=(0,k.useState)(void 0);return(0,A.jsxs)(a,{invalid:e===void 0,className:`w-full max-w-md`,children:[(0,A.jsx)(i,{children:`Delivery`}),(0,A.jsxs)(T,{type:`radio`,value:e,onValueChange:t,children:[(0,A.jsxs)(E,{value:`standard`,children:[(0,A.jsx)(x,{children:`Standard`}),(0,A.jsx)(C,{children:`3 to 5 business days`}),(0,A.jsx)(b,{})]}),(0,A.jsxs)(E,{value:`express`,children:[(0,A.jsx)(x,{children:`Express`}),(0,A.jsx)(C,{children:`Next business day`}),(0,A.jsx)(b,{})]})]}),(0,A.jsx)(r,{children:`Orders placed before 2 pm ship the same day.`}),(0,A.jsx)(n,{match:!0,children:`Choose a delivery speed.`})]})}var W=e({ChoiceCardPlanPicker:()=>K}),G=[{value:`starter`,title:`Starter`,price:`Free`,description:`One project and community support.`,icon:(0,A.jsx)(D,{})},{value:`pro`,title:`Pro`,price:`$12 / mo`,description:`Unlimited projects and email support.`,icon:(0,A.jsx)(s,{})},{value:`business`,title:`Business`,price:`$40 / mo`,description:`SSO, audit logs and a shared workspace.`,icon:(0,A.jsx)(o,{})}];function K(){let[e,t]=(0,k.useState)(`pro`);return(0,A.jsxs)(`div`,{className:`grid w-full max-w-3xl gap-3`,children:[(0,A.jsx)(T,{type:`radio`,"aria-label":`Plan`,name:`plan`,columns:3,value:e,onValueChange:t,children:G.map(e=>(0,A.jsxs)(E,{value:e.value,children:[(0,A.jsx)(S,{children:e.icon}),(0,A.jsx)(x,{children:e.title}),(0,A.jsx)(w,{children:e.price}),(0,A.jsx)(C,{children:e.description}),(0,A.jsx)(b,{})]},e.value))}),(0,A.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`Plan: `,(0,A.jsx)(`span`,{className:`font-medium text-foreground`,children:e})]})]})}var q=`import { useState } from "react"
import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardMeta, ChoiceCardTitle } from "@kitora/ui/choice-card"

const ADD_ONS = [
  { value: "backups", title: "Daily backups", price: "+$4", description: "Thirty days of restore points." },
  { value: "domains", title: "Custom domains", price: "+$2", description: "Serve from your own hostname." },
  { value: "analytics", title: "Analytics", price: "+$6", description: "Traffic and conversion reports." },
  { value: "priority", title: "Priority support", price: "+$15", description: "A reply within four business hours." },
]

export function ChoiceCardAddOns() {
  const [addOns, setAddOns] = useState<string[]>(["backups"])
  return (
    <div className="grid w-full max-w-2xl gap-3">
      <ChoiceCardGroup type="checkbox" aria-label="Add-ons" name="addons" columns={2} value={addOns} onValueChange={setAddOns}>
        {ADD_ONS.map((a) => (
          <ChoiceCard key={a.value} value={a.value}>
            <ChoiceCardTitle>{a.title}</ChoiceCardTitle>
            <ChoiceCardMeta>{a.price}</ChoiceCardMeta>
            <ChoiceCardDescription>{a.description}</ChoiceCardDescription>
            <ChoiceCardIndicator />
          </ChoiceCard>
        ))}
      </ChoiceCardGroup>
      <p className="text-xs text-muted-foreground">
        Chosen: <span className="font-medium text-foreground">{addOns.length ? addOns.join(", ") : "none"}</span>
      </p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>l(()=>import(`./add-ons-CjBlw81J.js`),[]));var J=`import { ChoiceCard, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardMeta, ChoiceCardTitle } from "@kitora/ui/choice-card"

const SIZES = [
  { value: "xs", title: "XS", meta: "1 vCPU" },
  { value: "s", title: "S", meta: "2 vCPU" },
  { value: "m", title: "M", meta: "4 vCPU" },
  { value: "l", title: "L", meta: "8 vCPU" },
]

export function ChoiceCardColumns() {
  return (
    <div className="grid w-full max-w-3xl gap-6">
      <ChoiceCardGroup type="radio" aria-label="Machine size, four columns" columns={4} orientation="horizontal" defaultValue="m">
        {SIZES.map((s) => (
          <ChoiceCard key={s.value} value={s.value}>
            <ChoiceCardTitle>{s.title}</ChoiceCardTitle>
            <ChoiceCardMeta>{s.meta}</ChoiceCardMeta>
            <ChoiceCardIndicator />
          </ChoiceCard>
        ))}
      </ChoiceCardGroup>
      <ChoiceCardGroup type="radio" aria-label="Machine size, one column" defaultValue="s" className="max-w-sm">
        {SIZES.slice(0, 2).map((s) => (
          <ChoiceCard key={s.value} value={s.value}>
            <ChoiceCardTitle>{s.title}</ChoiceCardTitle>
            <ChoiceCardMeta>{s.meta}</ChoiceCardMeta>
            <ChoiceCardIndicator />
          </ChoiceCard>
        ))}
      </ChoiceCardGroup>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>l(()=>import(`./columns-DP_yKkjM.js`),[]));var Y=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@kitora/ui/card"
import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardMeta, ChoiceCardTitle } from "@kitora/ui/choice-card"
import { Label } from "@kitora/ui/label"

export function ChoiceCardComposeCheckout() {
  const [posted, setPosted] = useState<string | null>(null)
  return (
    <Card className="w-full max-w-lg">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setPosted(new URLSearchParams([...new FormData(event.currentTarget)].map(([key, value]) => [key, String(value)])).toString())
        }}
      >
        <CardHeader>
          <CardTitle>Upgrade your workspace</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label id="compose-billing">Billing</Label>
            <ChoiceCardGroup type="radio" aria-labelledby="compose-billing" name="billing" columns={2} defaultValue="yearly" required>
              <ChoiceCard value="monthly">
                <ChoiceCardTitle>Monthly</ChoiceCardTitle>
                <ChoiceCardMeta>$15</ChoiceCardMeta>
                <ChoiceCardIndicator />
              </ChoiceCard>
              <ChoiceCard value="yearly">
                <ChoiceCardTitle>Yearly</ChoiceCardTitle>
                <ChoiceCardMeta>$144</ChoiceCardMeta>
                <ChoiceCardDescription>Two months free</ChoiceCardDescription>
                <ChoiceCardIndicator />
              </ChoiceCard>
            </ChoiceCardGroup>
          </div>
          <div className="grid gap-2">
            <Label id="compose-extras">Extras</Label>
            <ChoiceCardGroup type="checkbox" aria-labelledby="compose-extras" name="extras">
              <ChoiceCard value="seats">
                <ChoiceCardTitle>Five more seats</ChoiceCardTitle>
                <ChoiceCardMeta>+$20</ChoiceCardMeta>
                <ChoiceCardIndicator />
              </ChoiceCard>
              <ChoiceCard value="storage">
                <ChoiceCardTitle>100 GB storage</ChoiceCardTitle>
                <ChoiceCardMeta>+$5</ChoiceCardMeta>
                <ChoiceCardIndicator />
              </ChoiceCard>
            </ChoiceCardGroup>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-2">
          <Button type="submit">Continue</Button>
          {posted !== null ? (
            <p role="status" className="text-xs break-all text-muted-foreground">
              Posted {posted || "nothing"}
            </p>
          ) : null}
        </CardFooter>
      </form>
    </Card>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>l(()=>import(`./compose-Cqjb-mlL.js`),[]));var X=`import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardTitle } from "@kitora/ui/choice-card"

export function ChoiceCardDisabledAndReadOnly() {
  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
      <ChoiceCardGroup type="radio" aria-label="Region" defaultValue="eu">
        <ChoiceCard value="eu">
          <ChoiceCardTitle>Europe</ChoiceCardTitle>
          <ChoiceCardDescription>Frankfurt</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
        <ChoiceCard value="us">
          <ChoiceCardTitle>United States</ChoiceCardTitle>
          <ChoiceCardDescription>Virginia</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
        <ChoiceCard value="ap" disabled>
          <ChoiceCardTitle>Asia Pacific</ChoiceCardTitle>
          <ChoiceCardDescription>Coming soon: the arrow keys skip it</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
      </ChoiceCardGroup>
      <ChoiceCardGroup type="checkbox" aria-label="Included features" defaultValue={["sso", "audit"]} readOnly>
        <ChoiceCard value="sso">
          <ChoiceCardTitle>Single sign-on</ChoiceCardTitle>
          <ChoiceCardDescription>Read-only: focusable, not editable</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
        <ChoiceCard value="audit">
          <ChoiceCardTitle>Audit log</ChoiceCardTitle>
          <ChoiceCardIndicator />
        </ChoiceCard>
        <ChoiceCard value="scim">
          <ChoiceCardTitle>SCIM provisioning</ChoiceCardTitle>
          <ChoiceCardIndicator />
        </ChoiceCard>
      </ChoiceCardGroup>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(X,()=>l(()=>import(`./disabled-and-read-only-BeT9GNQa.js`),[]));var Z=`import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardMeta, ChoiceCardTitle } from "@kitora/ui/choice-card"
import { ContextualHelp } from "@kitora/ui/contextual-help"

const TYPES = [
  { value: "acme", title: "Acme Ads", meta: "Acme", description: "Ad spend and clicks per day." },
  {
    value: "widget",
    title: "Widget Mail",
    meta: "Widget Mail",
    description:
      "Every order and refund with its lines, discounts, shipping, payments, fulfillments and returns, the store's own sales reports per day, abandoned carts, and every product, variant and stock level, with every change kept.",
    help: "Widget Mail sends its orders once an hour. The first load copies the last two years; after that only changes arrive.",
  },
  { value: "demo", title: "Demo Shop", meta: "Demo", description: "Orders and products." },
  { value: "example", title: "Example Search", meta: "Example Co", description: "Search clicks per page and day." },
]

// Cards in a row share the tallest one's height and keep their text at the top. Under the pointer an enabled card that
// is not chosen takes the card slot's hover surface. \`help\` puts a "?" at a card's top end, outside the radio: it is not
// part of the card's name, and pressing it opens the help without picking the card. The second group clamps every
// description to one line (\`descriptionLines\`); the whole text stays the card's description and shows in a tooltip.
export function ChoiceCardHelpAndLayout() {
  return (
    <div className="grid w-full max-w-2xl gap-6">
      {[undefined, 1 as const].map((lines) => (
        <ChoiceCardGroup key={lines ?? 0} type="radio" aria-label={lines ? "Type, one line each" : "Type"} columns={2} defaultValue="acme" descriptionLines={lines}>
          {TYPES.map((t) => (
            <ChoiceCard
              key={t.value}
              value={t.value}
              help={
                t.help ? (
                  <ContextualHelp label={\`About \${t.title}\`} title={t.title}>
                    {t.help}
                  </ContextualHelp>
                ) : undefined
              }
            >
              <ChoiceCardTitle>{t.title}</ChoiceCardTitle>
              <ChoiceCardMeta>{t.meta}</ChoiceCardMeta>
              <ChoiceCardDescription>{t.description}</ChoiceCardDescription>
              <ChoiceCardIndicator />
            </ChoiceCard>
          ))}
        </ChoiceCardGroup>
      ))}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>l(()=>import(`./help-and-layout-B4F2pT-G.js`),[]));var Q=`import { useState } from "react"
import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIndicator, ChoiceCardTitle } from "@kitora/ui/choice-card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@kitora/ui/field"

export function ChoiceCardInAField() {
  const [delivery, setDelivery] = useState<string | undefined>(undefined)
  const invalid = delivery === undefined
  return (
    <Field invalid={invalid} className="w-full max-w-md">
      <FieldLabel>Delivery</FieldLabel>
      <ChoiceCardGroup type="radio" value={delivery} onValueChange={setDelivery}>
        <ChoiceCard value="standard">
          <ChoiceCardTitle>Standard</ChoiceCardTitle>
          <ChoiceCardDescription>3 to 5 business days</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
        <ChoiceCard value="express">
          <ChoiceCardTitle>Express</ChoiceCardTitle>
          <ChoiceCardDescription>Next business day</ChoiceCardDescription>
          <ChoiceCardIndicator />
        </ChoiceCard>
      </ChoiceCardGroup>
      <FieldDescription>Orders placed before 2 pm ship the same day.</FieldDescription>
      <FieldError match>Choose a delivery speed.</FieldError>
    </Field>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>l(()=>import(`./in-a-field-BU7OwzAM.js`),[]));var $=`import { useState } from "react"
import { Building2, Rocket, Sprout } from "lucide-react"
import { ChoiceCard, ChoiceCardDescription, ChoiceCardGroup, ChoiceCardIcon, ChoiceCardIndicator, ChoiceCardMeta, ChoiceCardTitle } from "@kitora/ui/choice-card"

const PLANS = [
  { value: "starter", title: "Starter", price: "Free", description: "One project and community support.", icon: <Sprout /> },
  { value: "pro", title: "Pro", price: "$12 / mo", description: "Unlimited projects and email support.", icon: <Rocket /> },
  { value: "business", title: "Business", price: "$40 / mo", description: "SSO, audit logs and a shared workspace.", icon: <Building2 /> },
]

export function ChoiceCardPlanPicker() {
  const [plan, setPlan] = useState("pro")
  return (
    <div className="grid w-full max-w-3xl gap-3">
      <ChoiceCardGroup type="radio" aria-label="Plan" name="plan" columns={3} value={plan} onValueChange={setPlan}>
        {PLANS.map((p) => (
          <ChoiceCard key={p.value} value={p.value}>
            <ChoiceCardIcon>{p.icon}</ChoiceCardIcon>
            <ChoiceCardTitle>{p.title}</ChoiceCardTitle>
            <ChoiceCardMeta>{p.price}</ChoiceCardMeta>
            <ChoiceCardDescription>{p.description}</ChoiceCardDescription>
            <ChoiceCardIndicator />
          </ChoiceCard>
        ))}
      </ChoiceCardGroup>
      <p className="text-xs text-muted-foreground">
        Plan: <span className="font-medium text-foreground">{plan}</span>
      </p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>l(()=>import(`./plan-picker-3XlAhiiS.js`),[]));var te={"./demos/choice-card/add-ons.tsx":O,"./demos/choice-card/columns.tsx":N,"./demos/choice-card/compose.tsx":I,"./demos/choice-card/disabled-and-read-only.tsx":L,"./demos/choice-card/help-and-layout.tsx":z,"./demos/choice-card/in-a-field.tsx":H,"./demos/choice-card/plan-picker.tsx":W},ne={"./demos/choice-card/add-ons.tsx":q,"./demos/choice-card/columns.tsx":J,"./demos/choice-card/compose.tsx":Y,"./demos/choice-card/disabled-and-read-only.tsx":X,"./demos/choice-card/help-and-layout.tsx":Z,"./demos/choice-card/in-a-field.tsx":Q,"./demos/choice-card/plan-picker.tsx":$};export{te as modules,ne as sources};