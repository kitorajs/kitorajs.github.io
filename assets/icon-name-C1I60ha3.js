import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./circle-dot-D6YiEwGM.js";import{t as n}from"./pin-BcevSwHi.js";import{En as r,Kc as i,Nc as a,Tn as o,ki as s}from"./index-CHmuHawV.js";import{t as c}from"./badge-CiWiceQm.js";var l=e({IconNameAppWide:()=>d}),u=i();function d(){let e=`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`;return(0,u.jsx)(r,{iconButton:{name:`tooltip`,tooltipSide:`bottom`},children:(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(o,{label:`Pin panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(n,{className:`size-4`})})}),(0,u.jsx)(o,{label:`Close panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(s,{className:`size-4`})})})]})})}var f=e({IconNameDefault:()=>p});function p(){let e=`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`;return(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(o,{label:`Pin panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(n,{className:`size-4`})})}),(0,u.jsx)(o,{label:`Close panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(s,{className:`size-4`})})})]})}var m=e({IconNameHint:()=>h});function h(){return(0,u.jsx)(r,{iconButton:{name:`tooltip`},children:(0,u.jsx)(o,{label:`Last deploy 12 minutes ago, from main`,hint:!0,children:(0,u.jsx)(`button`,{type:`button`,className:`rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,u.jsxs)(c,{variant:`outline`,className:`gap-1`,children:[(0,u.jsx)(t,{className:`size-3 text-emerald-600`,"aria-hidden":!0}),`Live`]})})})})}var g=`import { Pin, X } from "lucide-react"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconName } from "@kitora/ui/icon-name"

/** \`iconButton={{ name: "tooltip" }}\` once for the app: every name shows in Kitora's tooltip, on hover and keyboard focus. */
export function IconNameAppWide() {
  const button = "grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  return (
    <UIDefaultsProvider iconButton={{ name: "tooltip", tooltipSide: "bottom" }}>
      <div className="flex items-center gap-1">
        <IconName label="Pin panel">
          <button type="button" className={button}>
            <Pin className="size-4" />
          </button>
        </IconName>
        <IconName label="Close panel">
          <button type="button" className={button}>
            <X className="size-4" />
          </button>
        </IconName>
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(g,()=>a(()=>import(`./app-wide-BLLHLTpu.js`),[]));var _=`import { Pin, X } from "lucide-react"
import { IconName } from "@kitora/ui/icon-name"

/** A kit's own icon buttons: unset, the name shows as the browser's title, and a string label names an unnamed button. */
export function IconNameDefault() {
  const button = "grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  return (
    <div className="flex items-center gap-1">
      <IconName label="Pin panel">
        <button type="button" className={button}>
          <Pin className="size-4" />
        </button>
      </IconName>
      <IconName label="Close panel">
        <button type="button" className={button}>
          <X className="size-4" />
        </button>
      </IconName>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(_,()=>a(()=>import(`./default-tI3cU_Eo.js`),[]));var v=`import { CircleDot } from "lucide-react"
import { Badge } from "@kitora/ui/badge"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconName } from "@kitora/ui/icon-name"

/** \`hint\`: a short hint about something that has its own text; it never becomes the accessible name. */
export function IconNameHint() {
  return (
    <UIDefaultsProvider iconButton={{ name: "tooltip" }}>
      <IconName label="Last deploy 12 minutes ago, from main" hint>
        <button type="button" className="rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <Badge variant="outline" className="gap-1">
            <CircleDot className="size-3 text-emerald-600" aria-hidden />
            Live
          </Badge>
        </button>
      </IconName>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>a(()=>import(`./hint-BhKxtBRB.js`),[]));var y={"./demos/icon-name/app-wide.tsx":l,"./demos/icon-name/default.tsx":f,"./demos/icon-name/hint.tsx":m},b={"./demos/icon-name/app-wide.tsx":g,"./demos/icon-name/default.tsx":_,"./demos/icon-name/hint.tsx":v};export{y as modules,b as sources};