import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./circle-dot-DzGg7g7P.js";import{t as n}from"./pin-DcNGuhvN.js";import{Pi as r,Rc as i,Zc as a,ar as o,lr as s}from"./index-D4B7C8-8.js";import{t as c}from"./badge-DSG76Gbs.js";var l=e({IconNameAppWide:()=>d}),u=a();function d(){let e=`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`;return(0,u.jsx)(s,{iconButton:{name:`title`},children:(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(o,{label:`Pin panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(n,{className:`size-4`})})}),(0,u.jsx)(o,{label:`Close panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(r,{className:`size-4`})})})]})})}var f=e({IconNameDefault:()=>p});function p(){let e=`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`;return(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(o,{label:`Pin panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(n,{className:`size-4`})})}),(0,u.jsx)(o,{label:`Close panel`,children:(0,u.jsx)(`button`,{type:`button`,className:e,children:(0,u.jsx)(r,{className:`size-4`})})})]})}var m=e({IconNameHint:()=>h});function h(){return(0,u.jsx)(u.Fragment,{children:(0,u.jsx)(o,{label:`Last deploy 12 minutes ago, from main`,hint:!0,children:(0,u.jsx)(`button`,{type:`button`,className:`rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,u.jsxs)(c,{variant:`outline`,className:`gap-1`,children:[(0,u.jsx)(t,{className:`size-3 text-emerald-600`,"aria-hidden":!0}),`Live`]})})})})}var g=`import { Pin, X } from "lucide-react"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { IconName } from "@kitora/ui/icon-name"

/** \`iconButton={{ name: "title" }}\` once for the app: every name shows as the browser's title instead of Kitora's tooltip. */
export function IconNameAppWide() {
  const button = "grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  return (
    <UIDefaultsProvider iconButton={{ name: "title" }}>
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(g,()=>i(()=>import(`./app-wide-BZZAdPP_.js`),[]));var _=`import { Pin, X } from "lucide-react"
import { IconName } from "@kitora/ui/icon-name"

/** A kit's own icon buttons: unset, the name shows in Kitora's tooltip, and a string label names an unnamed button. */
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(_,()=>i(()=>import(`./default-DTzVvF-r.js`),[]));var v=`import { CircleDot } from "lucide-react"
import { Badge } from "@kitora/ui/badge"
import { IconName } from "@kitora/ui/icon-name"

/** \`hint\`: a short hint about something that has its own text; it never becomes the accessible name. */
export function IconNameHint() {
  return (
    <>
      <IconName label="Last deploy 12 minutes ago, from main" hint>
        <button type="button" className="rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <Badge variant="outline" className="gap-1">
            <CircleDot className="size-3 text-emerald-600" aria-hidden />
            Live
          </Badge>
        </button>
      </IconName>
    </>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>i(()=>import(`./hint-C0BePonA.js`),[]));var y={"./demos/icon-name/app-wide.tsx":l,"./demos/icon-name/default.tsx":f,"./demos/icon-name/hint.tsx":m},b={"./demos/icon-name/app-wide.tsx":g,"./demos/icon-name/default.tsx":_,"./demos/icon-name/hint.tsx":v};export{y as modules,b as sources};