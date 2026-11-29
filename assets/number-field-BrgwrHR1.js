import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{a as n,c as r,d as i,f as ee,h as te,i as a,l as ne,m as o,n as s,o as c,p as l,r as u,s as d,t as f,u as p}from"./number-input-CeTxjHJX.js";import{i as m,r as h,s as g,t as _}from"./field-CWNJemDE.js";import{t as re}from"./minus-DeNEcOOz.js";import{t as ie}from"./plus-CktK2z9f.js";import{Gc as ae,Oc as v,Vc as oe,ri as y}from"./index-8cM3uV-9.js";import{t as se}from"./label--mgWIx6o.js";import{a as ce,i as le,n as ue,o as b,t as x}from"./card-CH8auQ9m.js";import{t as S}from"./defaults-CmIYclVs.js";import{t as C}from"./separator-1YZJgIG2.js";var w=e({NumberFieldAppDefaults:()=>D}),T=oe(),E={numberField:{locale:`de-DE`,labels:{increase:`Erhöhen`,decrease:`Verringern`}}};function D(){return(0,T.jsx)(S,{...E,children:(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,T.jsx)(u,{"aria-label":`Menge`,defaultValue:1234.5,min:0,max:9999}),(0,T.jsx)(u,{"aria-label":`Preis`,defaultValue:19.9,min:0,max:999,format:{style:`currency`,currency:`EUR`}})]})})}var O=e({NumberFieldBuildYourOwn:()=>k});function k({value:e,defaultValue:t=3,onValueChange:n,name:r}){return(0,T.jsx)(i,{name:r,...p({value:e,defaultValue:t,onValueChange:n,locale:`en-US`,min:0,max:20}),className:`flex flex-col items-start gap-1`,children:(0,T.jsxs)(o,{className:`flex h-8 w-40 items-stretch rounded-md border border-input focus-within:ring-3 focus-within:ring-ring/50 data-disabled:opacity-50`,children:[(0,T.jsx)(ee,{"aria-label":`Seats`,className:`h-full min-w-0 flex-1 bg-transparent px-2.5 text-sm tabular-nums outline-none`}),(0,T.jsx)(te,{"aria-label":`Decrease`,className:`flex aspect-square h-full items-center justify-center text-muted-foreground hover:bg-muted data-disabled:opacity-50`,children:(0,T.jsx)(re,{"aria-hidden":`true`,className:`size-3`})}),(0,T.jsx)(l,{"aria-label":`Increase`,className:`flex aspect-square h-full items-center justify-center text-muted-foreground hover:bg-muted data-disabled:opacity-50`,children:(0,T.jsx)(ie,{"aria-hidden":`true`,className:`size-3`})})]})})}var A=e({NumberFieldComposeSeatPicker:()=>N}),j=t(ae(),1),M=12;function N(){let e=(0,j.useId)(),[t,n]=(0,j.useState)(5),r=(t??0)*M;return(0,T.jsxs)(`div`,{className:`grid w-full max-w-sm gap-3 rounded-lg border border-border bg-card p-4`,children:[(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,T.jsxs)(`div`,{className:`grid gap-1`,children:[(0,T.jsx)(se,{htmlFor:e,children:`Seats`}),(0,T.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`$`,M,` per seat / month`]})]}),(0,T.jsx)(f,{id:e,locale:`en-US`,value:t,onValueChange:n,min:1,max:50})]}),(0,T.jsxs)(`div`,{className:`flex items-center justify-between text-sm`,children:[(0,T.jsx)(`span`,{className:`text-muted-foreground`,children:`Total`}),(0,T.jsxs)(`span`,{className:`font-semibold tabular-nums`,children:[`$`,r,`/mo`]})]}),(0,T.jsx)(y,{className:`w-full`,disabled:t===null,children:`Update plan`})]})}var P=e({NumberFieldComposeSeats:()=>I}),F=12;function I(){let[e,t]=(0,j.useState)(5),r=(e??0)*F;return(0,T.jsxs)(x,{className:`w-full max-w-sm`,children:[(0,T.jsx)(ce,{children:(0,T.jsx)(b,{children:`Team plan`})}),(0,T.jsxs)(ue,{className:`grid gap-4`,children:[(0,T.jsxs)(_,{name:`seats`,children:[(0,T.jsx)(g,{children:`Seats`}),(0,T.jsx)(s,{value:e,onValueChange:t,min:1,max:50,children:(0,T.jsxs)(n,{children:[(0,T.jsx)(a,{}),(0,T.jsx)(d,{className:`text-center`}),(0,T.jsx)(c,{})]})}),(0,T.jsxs)(h,{children:[`$`,F,` per seat each month.`]})]}),(0,T.jsx)(C,{}),(0,T.jsxs)(`div`,{className:`flex items-center justify-between text-sm`,children:[(0,T.jsx)(`span`,{className:`text-muted-foreground`,children:`Total`}),(0,T.jsxs)(`span`,{className:`font-semibold tabular-nums`,children:[`$`,r,` / month`]})]})]}),(0,T.jsx)(le,{children:(0,T.jsx)(y,{className:`w-full`,disabled:e===null,children:`Update plan`})})]})}var L=e({NumberFieldDefault:()=>R});function R(){return(0,T.jsx)(s,{defaultValue:4,min:0,max:20,children:(0,T.jsxs)(n,{children:[(0,T.jsx)(a,{}),(0,T.jsx)(d,{"aria-label":`Quantity`,className:`text-center`}),(0,T.jsx)(c,{})]})})}var z=e({NumberFieldFormSubmit:()=>de});function de(){let[e,t]=(0,j.useState)(null);return(0,T.jsxs)(`form`,{className:`flex max-w-md flex-col gap-3 text-[13px]`,onSubmit:e=>{e.preventDefault(),t(JSON.stringify([...new FormData(e.currentTarget)].map(([e,t])=>[e,String(t)])))},children:[(0,T.jsx)(u,{name:`price`,locale:`de-DE`,format:{style:`currency`,currency:`EUR`},defaultValue:1234.5,min:0,"aria-label":`Price`}),(0,T.jsx)(u,{name:`seats`,required:!0,min:1,placeholder:`Seats`,"aria-label":`Seats`}),(0,T.jsx)(y,{type:`submit`,size:`sm`,className:`self-start`,children:`Submit`}),(0,T.jsxs)(`p`,{role:`status`,className:`text-muted-foreground`,children:[`FormData: `,(0,T.jsx)(`code`,{children:e??`not submitted`})]})]})}var B=e({NumberFieldFormat:()=>V});function V(){let[e,t]=(0,j.useState)(1234.5);return(0,T.jsxs)(`div`,{className:`grid w-full max-w-xs gap-3`,children:[(0,T.jsx)(s,{value:e,onValueChange:t,locale:`de-DE`,format:{style:`currency`,currency:`EUR`},min:0,step:.5,children:(0,T.jsx)(n,{className:`w-full`,children:(0,T.jsx)(d,{"aria-label":`Price in euro, German format`})})}),(0,T.jsx)(s,{defaultValue:.15,locale:`en-US`,format:{style:`percent`},step:.01,min:0,max:1,children:(0,T.jsx)(n,{className:`w-full`,children:(0,T.jsx)(d,{"aria-label":`Discount in percent`})})}),(0,T.jsx)(s,{defaultValue:80,locale:`en-US`,format:{style:`unit`,unit:`kilometer-per-hour`},min:0,max:300,step:10,allowWheelScrub:!0,children:(0,T.jsx)(n,{className:`w-full`,children:(0,T.jsx)(d,{"aria-label":`Speed limit`})})}),(0,T.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`Raw value of the first field: `,e===null?`empty`:e,`. Arrows step, Shift takes ten steps, Alt a tenth; the wheel steps the speed while it has focus.`]})]})}var H=e({NumberFieldInField:()=>fe});function fe(){return(0,T.jsxs)(_,{name:`guests`,className:`max-w-xs`,validationMode:`onBlur`,children:[(0,T.jsx)(g,{children:`Guests`}),(0,T.jsx)(s,{defaultValue:2,min:1,max:12,required:!0,children:(0,T.jsxs)(n,{children:[(0,T.jsx)(a,{}),(0,T.jsx)(d,{className:`text-center`}),(0,T.jsx)(c,{})]})}),(0,T.jsx)(h,{children:`Between 1 and 12. Clear the field and leave it to see the error.`}),(0,T.jsx)(m,{match:`valueMissing`,children:`Enter the number of guests.`})]})}var pe=e({NumberFieldKitNumberInput:()=>me});function me(){return(0,T.jsx)(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:(0,T.jsxs)(`div`,{className:`grid gap-3`,children:[(0,T.jsx)(f,{locale:`en-US`,defaultValue:1,min:0,max:100,step:1,"aria-label":`Quantity`}),(0,T.jsx)(f,{locale:`en-US`,defaultValue:4.5,min:0,max:10,step:.5,"aria-label":`Rating`})]})})}var he=e({NumberFieldPreset:()=>ge});function ge(){let[e,t]=(0,j.useState)(3);return(0,T.jsxs)(`div`,{className:`grid gap-4`,children:[(0,T.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,T.jsx)(u,{locale:`en-US`,value:e,onValueChange:t,min:0,max:20,"aria-label":`Quantity`}),(0,T.jsxs)(`p`,{className:`text-xs text-muted-foreground`,"aria-live":`polite`,children:[`Committed: `,e??`empty`]})]}),(0,T.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,T.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`A percent steps by one percent; the wheel steps while the input has focus (stepOnWheel)`}),(0,T.jsx)(u,{locale:`en-US`,format:{style:`percent`},defaultValue:.25,min:0,max:1,stepOnWheel:!0,"aria-label":`Discount`})]}),(0,T.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,T.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`No steppers, a placeholder and your own stepper names (labels)`}),(0,T.jsx)(u,{locale:`en-US`,steppers:!1,placeholder:`Any amount`,"aria-label":`Amount`,labels:{increase:`More`,decrease:`Less`}})]})]})}var _e=e({NumberFieldScrub:()=>ve});function ve(){return(0,T.jsxs)(s,{defaultValue:100,min:0,max:500,step:1,children:[(0,T.jsxs)(r,{className:`text-sm font-medium`,children:[(0,T.jsx)(`label`,{htmlFor:`scrub-width`,children:`Width`}),(0,T.jsx)(ne,{})]}),(0,T.jsx)(n,{children:(0,T.jsx)(d,{id:`scrub-width`})}),(0,T.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Press the label and drag sideways to change the value.`})]})}var U=`import { NumberFieldControl } from "@kitora/ui/number-field"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"

// Set once at the app's root: every number field below formats in German and names its steppers in German.
const GERMAN: UIDefaults = { numberField: { locale: "de-DE", labels: { increase: "Erhöhen", decrease: "Verringern" } } }

export function NumberFieldAppDefaults() {
  return (
    <UIDefaultsProvider {...GERMAN}>
      <div className="flex flex-wrap items-center gap-3">
        <NumberFieldControl aria-label="Menge" defaultValue={1234.5} min={0} max={9999} />
        <NumberFieldControl aria-label="Preis" defaultValue={19.9} min={0} max={999} format={{ style: "currency", currency: "EUR" }} />
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(U,()=>v(()=>import(`./app-defaults-DKOW6UD2.js`),[]));var W=`import { MinusIcon, PlusIcon } from "lucide-react"
import { NumberField, numberFieldModelOptions } from "@kitora/primitives/react"

/**
 * A number input with − / + steppers built from the primitives' parts only: \`NumberField.Root\`, \`Group\`, \`Input\`, \`Decrement\`
 * and \`Increment\`, set up with \`numberFieldModelOptions\` (commit on blur or Enter, Shift / Page Up for ten steps). The steppers
 * stay out of the tab order (the input's arrow keys do the same) and \`name\` posts the raw number.
 */
export function NumberFieldBuildYourOwn({
  value,
  defaultValue = 3,
  onValueChange,
  name,
}: {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  name?: string
}) {
  return (
    <NumberField.Root name={name} {...numberFieldModelOptions({ value, defaultValue, onValueChange, locale: "en-US", min: 0, max: 20 })} className="flex flex-col items-start gap-1">
      <NumberField.Group className="flex h-8 w-40 items-stretch rounded-md border border-input focus-within:ring-3 focus-within:ring-ring/50 data-disabled:opacity-50">
        <NumberField.Input aria-label="Seats" className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-sm tabular-nums outline-none" />
        <NumberField.Decrement aria-label="Decrease" className="flex aspect-square h-full items-center justify-center text-muted-foreground hover:bg-muted data-disabled:opacity-50">
          <MinusIcon aria-hidden="true" className="size-3" />
        </NumberField.Decrement>
        <NumberField.Increment aria-label="Increase" className="flex aspect-square h-full items-center justify-center text-muted-foreground hover:bg-muted data-disabled:opacity-50">
          <PlusIcon aria-hidden="true" className="size-3" />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>v(()=>import(`./build-your-own-BgLkZNDr.js`),[]));var G=`import { useId, useState } from "react"
import { NumberInput } from "@kitora/pickers/ui"
import { Button } from "@kitora/ui/button"
import { Label } from "@kitora/ui/label"

const pricePerSeat = 12

export function NumberFieldComposeSeatPicker() {
  const id = useId()
  const [seats, setSeats] = useState<number | null>(5)
  const total = (seats ?? 0) * pricePerSeat
  return (
    <div className="grid w-full max-w-sm gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-1">
          <Label htmlFor={id}>Seats</Label>
          <p className="text-xs text-muted-foreground">\${pricePerSeat} per seat / month</p>
        </div>
        <NumberInput id={id} locale="en-US" value={seats} onValueChange={setSeats} min={1} max={50} />
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Total</span>
        <span className="font-semibold tabular-nums">\${total}/mo</span>
      </div>
      <Button className="w-full" disabled={seats === null}>
        Update plan
      </Button>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>v(()=>import(`./compose-seat-picker-CHAAmUxP.js`),[]));var K=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@kitora/ui/card"
import { Field, FieldDescription, FieldLabel } from "@kitora/ui/field"
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@kitora/ui/number-field"
import { Separator } from "@kitora/ui/separator"

const pricePerSeat = 12

export function NumberFieldComposeSeats() {
  const [seats, setSeats] = useState<number | null>(5)
  const total = (seats ?? 0) * pricePerSeat
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Field name="seats">
          <FieldLabel>Seats</FieldLabel>
          <NumberField value={seats} onValueChange={setSeats} min={1} max={50}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput className="text-center" />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldDescription>\${pricePerSeat} per seat each month.</FieldDescription>
        </Field>
        <Separator />
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total</span>
          <span className="font-semibold tabular-nums">\${total} / month</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled={seats === null}>
          Update plan
        </Button>
      </CardFooter>
    </Card>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>v(()=>import(`./compose-Dp9e8YxF.js`),[]));var q=`import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@kitora/ui/number-field"

export function NumberFieldDefault() {
  return (
    <NumberField defaultValue={4} min={0} max={20}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Quantity" className="text-center" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>v(()=>import(`./default-sLdlrN3w.js`),[]));var J=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { NumberFieldControl } from "@kitora/ui/number-field"

/** \`name\` posts the raw number (not the formatted text) with a plain \`<form>\`; \`required\` refuses the submit while the field is empty. */
export function NumberFieldFormSubmit() {
  const [posted, setPosted] = useState<string | null>(null)
  return (
    <form
      className="flex max-w-md flex-col gap-3 text-[13px]"
      onSubmit={(event) => {
        event.preventDefault()
        setPosted(JSON.stringify([...new FormData(event.currentTarget)].map(([key, value]) => [key, String(value)])))
      }}
    >
      <NumberFieldControl name="price" locale="de-DE" format={{ style: "currency", currency: "EUR" }} defaultValue={1234.5} min={0} aria-label="Price" />
      <NumberFieldControl name="seats" required min={1} placeholder="Seats" aria-label="Seats" />
      <Button type="submit" size="sm" className="self-start">
        Submit
      </Button>
      <p role="status" className="text-muted-foreground">
        FormData: <code>{posted ?? "not submitted"}</code>
      </p>
    </form>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>v(()=>import(`./form-submit-DLPC0Eki.js`),[]));var Y=`import { useState } from "react"
import { NumberField, NumberFieldGroup, NumberFieldInput } from "@kitora/ui/number-field"

export function NumberFieldFormat() {
  const [price, setPrice] = useState<number | null>(1234.5)
  return (
    <div className="grid w-full max-w-xs gap-3">
      <NumberField value={price} onValueChange={setPrice} locale="de-DE" format={{ style: "currency", currency: "EUR" }} min={0} step={0.5}>
        <NumberFieldGroup className="w-full">
          <NumberFieldInput aria-label="Price in euro, German format" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField defaultValue={0.15} locale="en-US" format={{ style: "percent" }} step={0.01} min={0} max={1}>
        <NumberFieldGroup className="w-full">
          <NumberFieldInput aria-label="Discount in percent" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField defaultValue={80} locale="en-US" format={{ style: "unit", unit: "kilometer-per-hour" }} min={0} max={300} step={10} allowWheelScrub>
        <NumberFieldGroup className="w-full">
          <NumberFieldInput aria-label="Speed limit" />
        </NumberFieldGroup>
      </NumberField>
      <p className="text-xs text-muted-foreground">Raw value of the first field: {price === null ? "empty" : price}. Arrows step, Shift takes ten steps, Alt a tenth; the wheel steps the speed while it has focus.</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>v(()=>import(`./format-t-ovpQft.js`),[]));var X=`import { Field, FieldDescription, FieldError, FieldLabel } from "@kitora/ui/field"
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@kitora/ui/number-field"

export function NumberFieldInField() {
  return (
    <Field name="guests" className="max-w-xs" validationMode="onBlur">
      <FieldLabel>Guests</FieldLabel>
      <NumberField defaultValue={2} min={1} max={12} required>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput className="text-center" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Between 1 and 12. Clear the field and leave it to see the error.</FieldDescription>
      <FieldError match="valueMissing">Enter the number of guests.</FieldError>
    </Field>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(X,()=>v(()=>import(`./in-field-Bo1WvM2K.js`),[]));var Z=`import { NumberInput } from "@kitora/pickers/ui"

export function NumberFieldKitNumberInput() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="grid gap-3">
        <NumberInput locale="en-US" defaultValue={1} min={0} max={100} step={1} aria-label="Quantity" />
        <NumberInput locale="en-US" defaultValue={4.5} min={0} max={10} step={0.5} aria-label="Rating" />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>v(()=>import(`./kit-number-input-Cd91Wv4F.js`),[]));var Q=`import { useState } from "react"
import { NumberFieldControl } from "@kitora/ui/number-field"

/** The preset: the group, the input and − / + steppers; typing commits on blur or Enter, the arrow keys and the steppers step at once. */
export function NumberFieldPreset() {
  const [quantity, setQuantity] = useState<number | null>(3)
  return (
    <div className="grid gap-4">
      <div className="grid gap-1.5">
        <NumberFieldControl locale="en-US" value={quantity} onValueChange={setQuantity} min={0} max={20} aria-label="Quantity" />
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Committed: {quantity ?? "empty"}
        </p>
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs text-muted-foreground">A percent steps by one percent; the wheel steps while the input has focus (stepOnWheel)</span>
        <NumberFieldControl locale="en-US" format={{ style: "percent" }} defaultValue={0.25} min={0} max={1} stepOnWheel aria-label="Discount" />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs text-muted-foreground">No steppers, a placeholder and your own stepper names (labels)</span>
        <NumberFieldControl locale="en-US" steppers={false} placeholder="Any amount" aria-label="Amount" labels={{ increase: "More", decrease: "Less" }} />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>v(()=>import(`./preset-43Sr85v_.js`),[]));var $=`import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldScrubArea, NumberFieldScrubAreaCursor } from "@kitora/ui/number-field"

export function NumberFieldScrub() {
  return (
    <NumberField defaultValue={100} min={0} max={500} step={1}>
      <NumberFieldScrubArea className="text-sm font-medium">
        <label htmlFor="scrub-width">Width</label>
        <NumberFieldScrubAreaCursor />
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldInput id="scrub-width" />
      </NumberFieldGroup>
      <p className="text-xs text-muted-foreground">Press the label and drag sideways to change the value.</p>
    </NumberField>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>v(()=>import(`./scrub-area-h78LFYq5.js`),[]));var ye={"./demos/number-field/app-defaults.tsx":w,"./demos/number-field/build-your-own.tsx":O,"./demos/number-field/compose-seat-picker.tsx":A,"./demos/number-field/compose.tsx":P,"./demos/number-field/default.tsx":L,"./demos/number-field/form-submit.tsx":z,"./demos/number-field/format.tsx":B,"./demos/number-field/in-field.tsx":H,"./demos/number-field/kit-number-input.tsx":pe,"./demos/number-field/preset.tsx":he,"./demos/number-field/scrub-area.tsx":_e},be={"./demos/number-field/app-defaults.tsx":U,"./demos/number-field/build-your-own.tsx":W,"./demos/number-field/compose-seat-picker.tsx":G,"./demos/number-field/compose.tsx":K,"./demos/number-field/default.tsx":q,"./demos/number-field/form-submit.tsx":J,"./demos/number-field/format.tsx":Y,"./demos/number-field/in-field.tsx":X,"./demos/number-field/kit-number-input.tsx":Z,"./demos/number-field/preset.tsx":Q,"./demos/number-field/scrub-area.tsx":$};export{ye as modules,be as sources};