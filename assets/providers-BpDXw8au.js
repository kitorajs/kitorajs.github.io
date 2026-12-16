import{i as e}from"./toaster-SiDSK9Em.js";import{En as t,Kc as n,Nc as r,_t as i,ai as a,ci as o,ii as s,jn as c,ni as l,q as u,ri as d}from"./index-CHmuHawV.js";import{t as f}from"./contextual-help-C3xrHWf5.js";import{t as p}from"./search-input-DGlcPzuf.js";import{n as m}from"./lib-CJbXkqNy.js";var h=n();function g({children:t}){return(0,h.jsxs)(u,{storageKey:`app:language`,children:[(0,h.jsx)(s,{children:(0,h.jsx)(c,{children:t})}),(0,h.jsx)(e,{})]})}function _(){return(0,h.jsx)(g,{children:(0,h.jsxs)(l,{children:[(0,h.jsx)(a,{render:(0,h.jsx)(o,{onClick:()=>i(`Saved`)}),children:`Save`}),(0,h.jsx)(d,{children:`Saves your changes`})]})})}var v=`import type { ReactNode } from "react"
import { toast, Toaster } from "@kitora/feedback"
import { OverlayUiProvider } from "@kitora/overlay"
import { LanguageProvider } from "@kitora/theme/react"
import { Button } from "@kitora/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@kitora/ui/tooltip"

/** Wrap your app once, at the root: the design language, tooltips' shared delay, the overlay stack, and one toaster. */
function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider storageKey="app:language">
      <TooltipProvider>
        <OverlayUiProvider>{children}</OverlayUiProvider>
      </TooltipProvider>
      <Toaster />
    </LanguageProvider>
  )
}

export function AppProviders() {
  return (
    <Providers>
      <Tooltip>
        <TooltipTrigger render={<Button onClick={() => toast("Saved")} />}>Save</TooltipTrigger>
        <TooltipContent>Saves your changes</TooltipContent>
      </Tooltip>
    </Providers>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>r(()=>import(`./app-providers-BGsTwSt_.js`),[]));var y={contextualHelp:{size:`sm`,width:`18rem`,closeButton:!0,labels:{close:`Fermer`}},searchInput:{placeholder:`Rechercher…`,labels:{clear:`Effacer la recherche`}}};function b({children:e}){return(0,h.jsx)(t,{...y,children:e})}function x(){return(0,h.jsx)(b,{children:(0,h.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-2`,children:[(0,h.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Projets`,(0,h.jsx)(f,{label:`À propos des projets`,title:`Projets`,children:`Un projet regroupe les tâches d'une équipe.`})]}),(0,h.jsx)(p,{"aria-label":`Projets`})]})})}var S=`import type { ReactNode } from "react"
import { ContextualHelp } from "@kitora/ui/contextual-help"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"
import { SearchInput } from "@kitora/ui/search-input"

// Defined once, at module scope, so the parts below re-render only when it changes. Plain data (strings, numbers,
// booleans, elements) can come from a server component too.
const DEFAULTS: UIDefaults = {
  contextualHelp: { size: "sm", width: "18rem", closeButton: true, labels: { close: "Fermer" } },
  searchInput: { placeholder: "Rechercher…", labels: { clear: "Effacer la recherche" } },
}

/** Every ContextualHelp and SearchInput below takes these defaults; a prop on one use still wins. */
function Defaults({ children }: { children: ReactNode }) {
  return <UIDefaultsProvider {...DEFAULTS}>{children}</UIDefaultsProvider>
}

export function UiDefaults() {
  return (
    <Defaults>
      <div className="flex max-w-sm flex-col gap-2">
        <div className="flex items-center gap-1 text-sm font-medium">
          Projets
          <ContextualHelp label="À propos des projets" title="Projets">
            Un projet regroupe les tâches d'une équipe.
          </ContextualHelp>
        </div>
        <SearchInput aria-label="Projets" />
      </div>
    </Defaults>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>r(()=>import(`./ui-defaults-Darz-9j_.js`),[]));function C(e){let t={a:`a`,code:`code`,li:`li`,p:`p`,ul:`ul`,...m(),...e.components},{Api:n,Relies:r,Snippet:i}=t;return n||T(`Api`,!0),r||T(`Relies`,!0),i||T(`Snippet`,!0),(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(t.p,{children:`Most components work without a provider. Four live at the root of an app, once:`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`LanguageProvider`}),` from `,(0,h.jsx)(n,{package:`@kitora/theme`}),` holds the design language (tokens, component styles, layout presets) and remembers the choice under its `,(0,h.jsx)(t.code,{children:`storageKey`}),`. Use `,(0,h.jsx)(t.code,{children:`ThemeProvider`}),` instead when the same provider should also own light, dark and density.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`TooltipProvider`}),` from `,(0,h.jsx)(n,{name:`Tooltip`}),` shares one open delay between tooltips, so moving from one to the next opens it at once.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`OverlayUiProvider`}),` from `,(0,h.jsx)(n,{package:`@kitora/overlay`}),` runs the overlay stack: dialogs, sheets, drawers and confirms opened from code, and the image preview's lightbox.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`Toaster`}),` from `,(0,h.jsx)(n,{package:`@kitora/feedback`}),` draws every `,(0,h.jsx)(t.code,{children:`toast(…)`}),` raised anywhere in the app.`]}),`
`]}),`
`,(0,h.jsx)(i,{title:`The root of an app`,source:v,children:(0,h.jsx)(_,{})}),`
`,(0,h.jsxs)(t.p,{children:[`One more is optional. `,(0,h.jsx)(t.code,{children:`UIDefaultsProvider`}),` from `,(0,h.jsx)(n,{package:`@kitora/ui`}),` (`,(0,h.jsx)(t.code,{children:`@kitora/ui/defaults`}),`) sets the defaults of ui parts once instead of on every use: one prop per part (`,(0,h.jsx)(t.code,{children:`contextualHelp`}),`, `,(0,h.jsx)(t.code,{children:`searchInput`}),`, `,(0,h.jsx)(t.code,{children:`bulkActionBar`}),`, `,(0,h.jsx)(t.code,{children:`passwordInput`}),`, `,(0,h.jsx)(t.code,{children:`secretInput`}),`, `,(0,h.jsx)(t.code,{children:`numberField`}),`, `,(0,h.jsx)(t.code,{children:`otpField`}),`, `,(0,h.jsx)(t.code,{children:`filterBar`}),`, `,(0,h.jsx)(t.code,{children:`apiKeyCard`}),`, `,(0,h.jsx)(t.code,{children:`iconButton`}),`), each with that part's own props and words. `,(0,h.jsx)(t.code,{children:`iconButton={{ name: "tooltip" }}`}),` shows every icon-only control's name in Kitora's tooltip (also on keyboard focus) instead of the browser's `,(0,h.jsx)(t.code,{children:`title`}),`, the kits' own icon buttons included; `,(0,h.jsx)(t.code,{children:`"none"`}),` shows no hover name at all, for an app that explains its controls elsewhere. A prop on the use wins, then the nearest provider, then the outer ones, then the part's built-in default; `,(0,h.jsx)(t.code,{children:`labels`}),` and `,(0,h.jsx)(t.code,{children:`classNames`}),` merge key by key, so an inner provider that changes one word keeps the others. A part that does not read it costs nothing. The `,(0,h.jsx)(t.a,{href:`/components/contextual-help#app-wide-defaults`,children:`ContextualHelp page`}),` shows it in French.`]}),`
`,(0,h.jsxs)(t.p,{children:[`Inside a form, one rule decides every word that both the form's message catalog and a ui part define (the help panel's close button, external-link note and loading line, the password and secret eyes, the secret field's paste button, its two clipboard messages and masking hint, the clear button of a choice field's filter box): a prop on the use first (`,(0,h.jsx)(t.code,{children:`FieldConfigProvider helpProps`}),` counts as one), then the form's catalog when your app supplied that word (a translated catalog such as `,(0,h.jsx)(t.code,{children:`MESSAGE_BUNDLES.de`}),`, an `,(0,h.jsx)(t.code,{children:`I18nProvider`}),` translation, or a key you reworded with `,(0,h.jsx)(t.code,{children:`FieldConfigProvider messages`}),`), then `,(0,h.jsx)(t.code,{children:`UIDefaultsProvider`}),`, then the catalog's English. So an app that translates through `,(0,h.jsx)(t.code,{children:`UIDefaultsProvider`}),` writes each word once, an app that translated the form catalog keeps it, and an app with neither sees the words it always did. A placeholder is not shared: a filter box keeps the catalog's "Filter…". The same order holds for a secret field's masking: the field's `,(0,h.jsx)(t.code,{children:`masking`}),`, then `,(0,h.jsx)(t.code,{children:`FieldConfigProvider secretMasking`}),`, then `,(0,h.jsx)(t.code,{children:`UIDefaultsProvider secretInput.masking`}),`, then `,(0,h.jsx)(t.code,{children:`password`}),`. The `,(0,h.jsx)(t.a,{href:`/kits/form/i18n`,children:`forms i18n page`}),` shows both.`]}),`
`,(0,h.jsx)(i,{title:`Defaults for ui parts`,source:S,children:(0,h.jsx)(x,{})}),`
`,(0,h.jsx)(r,{on:[`src/routes/__root.tsx`,`packages/ui/src/defaults.ts`,`src/docs/examples/getting-started/ui-defaults.tsx`,`packages/theme/src/react/index.tsx`,`packages/overlay/src/ui/provider.tsx`,`packages/feedback/src/ui/toaster.tsx`]})]})}function w(e={}){let{wrapper:t}={...m(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(C,{...e})}):C(e)}function T(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{w as default};