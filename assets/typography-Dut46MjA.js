import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-RTRzvQ44.js";import{Ai as n,Ko as r,Ni as i,Qc as a,nl as o,ts as s,zc as c}from"./index-5_MGVkUx.js";import{t as l}from"./badge-DcjcUR3X.js";import{n as u,t as d}from"./card-Co5GkOQ3.js";o();var f=a(),p=i(`font-[var(--font-sans)] font-semibold text-foreground text-balance`,{variants:{size:{"4xl":`text-4xl leading-[1.1] tracking-[-0.025em]`,"3xl":`text-3xl leading-[1.15] tracking-[-0.02em]`,"2xl":`text-2xl leading-tight tracking-[-0.015em]`,xl:`text-xl leading-snug tracking-[-0.01em]`,lg:`text-lg leading-snug tracking-[-0.005em]`,md:`text-base leading-normal`,sm:`text-sm leading-normal`}}}),m={1:`3xl`,2:`2xl`,3:`xl`,4:`lg`,5:`md`,6:`sm`};function h({level:e=2,size:t,className:i,render:a,...o}){let c=t??m[e];return r({defaultTagName:`h${e}`,props:s({className:n(p({size:c}),i)},o),render:a,state:{slot:`heading`,level:String(e),size:c}})}var g=i(`font-[var(--font-sans)]`,{variants:{size:{xs:`text-xs leading-[1.45]`,sm:`text-[13px] leading-[1.5]`,md:`text-sm leading-[1.55]`,lg:`text-base leading-[1.6]`},tone:{foreground:`text-foreground`,muted:`text-muted-foreground`,destructive:`text-destructive`},weight:{normal:`font-normal`,medium:`font-medium`,semibold:`font-semibold`}},defaultVariants:{size:`sm`}}),_=`overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical]`;function v({size:e,tone:i,weight:a,truncate:o=!1,lineClamp:c,className:l,style:u,render:d,...p}){let m=c!==void 0&&c>0?Math.floor(c):void 0,h=o&&m===void 0,v=r({defaultTagName:`p`,props:s({className:n(g({size:e,tone:i,weight:a}),m?_:void 0,l),style:m?{WebkitLineClamp:m,...u}:u},p),render:d,state:{slot:`text`,size:e??`sm`,tone:i??void 0,truncate:h||void 0,clamp:m}});if(!h)return v;let y=v;return(0,f.jsx)(t,{render:y,children:y.props.children})}function y({className:e,render:t,...i}){return r({defaultTagName:`blockquote`,props:s({className:n(`border-s-2 border-border-strong ps-4 text-sm leading-[1.6] text-foreground/85 italic [&_footer]:mt-2 [&_footer]:text-[13px] [&_footer]:text-muted-foreground [&_footer]:not-italic`,e)},i),render:t,state:{slot:`blockquote`}})}var b={disc:`list-disc`,circle:`list-[circle]`,square:`list-[square]`,decimal:`list-decimal`,"lower-alpha":`list-[lower-alpha]`,"upper-alpha":`list-[upper-alpha]`,"lower-roman":`list-[lower-roman]`,"upper-roman":`list-[upper-roman]`,none:`list-none`};function x({ordered:e=!1,marker:t,spacing:i=`sm`,className:a,render:o,...c}){let l=t??(e?`decimal`:`disc`);return r({defaultTagName:e?`ol`:`ul`,props:s({className:n(`text-sm leading-[1.6] marker:text-muted-foreground`,b[l],l===`none`?`ps-0`:`ps-5`,i===`sm`&&`space-y-1`,i===`md`&&`space-y-2`,a)},c),render:o,state:{slot:`list`,marker:l}})}function S({className:e,render:t,...i}){return r({defaultTagName:`li`,props:s({className:n(`ps-1`,e)},i),render:t,state:{slot:`list-item`}})}var C=e({TypographyBlockquoteAndList:()=>w});function w(){return(0,f.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-5`,children:[(0,f.jsxs)(y,{cite:`https://example.com/handbook`,children:[`Ship small changes often; a small change is easy to review and easy to roll back.`,(0,f.jsx)(`footer`,{children:`The engineering handbook`})]}),(0,f.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-3`,children:[(0,f.jsxs)(x,{children:[(0,f.jsx)(S,{children:`Design`}),(0,f.jsx)(S,{children:`Build`}),(0,f.jsx)(S,{children:`Ship`})]}),(0,f.jsxs)(x,{ordered:!0,children:[(0,f.jsx)(S,{children:`Fork`}),(0,f.jsx)(S,{children:`Branch`}),(0,f.jsx)(S,{children:`Open a PR`})]}),(0,f.jsxs)(x,{ordered:!0,marker:`lower-alpha`,spacing:`md`,children:[(0,f.jsx)(S,{children:`Draft`}),(0,f.jsx)(S,{children:`Review`}),(0,f.jsx)(S,{children:`Publish`})]})]})]})}var T=e({TypographyComposeReleaseNote:()=>E});function E(){return(0,f.jsx)(d,{className:`w-full max-w-md`,children:(0,f.jsxs)(u,{className:`flex flex-col gap-3`,children:[(0,f.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,f.jsx)(l,{variant:`secondary`,children:`v2.4`}),(0,f.jsx)(v,{size:`xs`,tone:`muted`,render:(0,f.jsx)(`span`,{}),children:`Released 12 November`})]}),(0,f.jsx)(h,{level:3,size:`lg`,children:`Faster builds and a new rating field`}),(0,f.jsx)(v,{tone:`muted`,lineClamp:2,children:`This release halves cold build times by caching the dependency graph between runs and adds a rating field to forms, with half stars and read-only mode.`}),(0,f.jsxs)(x,{spacing:`sm`,children:[(0,f.jsx)(S,{children:`Build cache on by default`}),(0,f.jsx)(S,{children:`Rating field with half stars`}),(0,f.jsx)(S,{children:`Right-to-left fixes in menus`})]})]})})}var D=e({TypographyHeadings:()=>O});function O(){return(0,f.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,f.jsx)(h,{level:1,children:`Level 1 · 3xl`}),(0,f.jsx)(h,{level:2,children:`Level 2 · 2xl`}),(0,f.jsx)(h,{level:3,children:`Level 3 · xl`}),(0,f.jsx)(h,{level:4,children:`Level 4 · lg`}),(0,f.jsx)(h,{level:2,size:`sm`,className:`text-muted-foreground uppercase tracking-wide`,children:`Level 2 drawn small`})]})}var k=e({TypographyText:()=>j}),A=`Deployments roll out region by region. Each region waits for its health checks before the next one starts, so a bad build stops after the first region instead of reaching every customer at once.`;function j(){return(0,f.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,f.jsx)(v,{size:`lg`,children:`Large body text, 16px.`}),(0,f.jsx)(v,{children:`Default body text, 13px, in the colour around it.`}),(0,f.jsx)(v,{size:`xs`,tone:`muted`,children:`Extra small muted text for captions and hints.`}),(0,f.jsx)(v,{tone:`destructive`,weight:`medium`,children:`The API key was revoked.`}),(0,f.jsx)(v,{truncate:!0,className:`max-w-64`,children:A}),(0,f.jsx)(v,{lineClamp:2,tone:`muted`,children:A})]})}var M=`import { Blockquote, List, ListItem } from "@kitora/ui/typography"

export function TypographyBlockquoteAndList() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Blockquote cite="https://example.com/handbook">
        Ship small changes often; a small change is easy to review and easy to roll back.
        <footer>The engineering handbook</footer>
      </Blockquote>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <List>
          <ListItem>Design</ListItem>
          <ListItem>Build</ListItem>
          <ListItem>Ship</ListItem>
        </List>
        <List ordered>
          <ListItem>Fork</ListItem>
          <ListItem>Branch</ListItem>
          <ListItem>Open a PR</ListItem>
        </List>
        <List ordered marker="lower-alpha" spacing="md">
          <ListItem>Draft</ListItem>
          <ListItem>Review</ListItem>
          <ListItem>Publish</ListItem>
        </List>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>c(()=>import(`./blockquote-and-list-apasuRNq.js`),[]));var N=`import { Badge } from "@kitora/ui/badge"
import { Card, CardContent } from "@kitora/ui/card"
import { Heading, List, ListItem, Text } from "@kitora/ui/typography"

export function TypographyComposeReleaseNote() {
  return (
    <Card className="w-full max-w-md">
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">v2.4</Badge>
          <Text size="xs" tone="muted" render={<span />}>
            Released 12 November
          </Text>
        </div>
        <Heading level={3} size="lg">
          Faster builds and a new rating field
        </Heading>
        <Text tone="muted" lineClamp={2}>
          This release halves cold build times by caching the dependency graph between runs and adds a rating field to forms, with half stars and read-only mode.
        </Text>
        <List spacing="sm">
          <ListItem>Build cache on by default</ListItem>
          <ListItem>Rating field with half stars</ListItem>
          <ListItem>Right-to-left fixes in menus</ListItem>
        </List>
      </CardContent>
    </Card>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(N,()=>c(()=>import(`./compose-Nj74sMm2.js`),[]));var P=`import { Heading } from "@kitora/ui/typography"

export function TypographyHeadings() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Heading level={1}>Level 1 · 3xl</Heading>
      <Heading level={2}>Level 2 · 2xl</Heading>
      <Heading level={3}>Level 3 · xl</Heading>
      <Heading level={4}>Level 4 · lg</Heading>
      <Heading level={2} size="sm" className="text-muted-foreground uppercase tracking-wide">
        Level 2 drawn small
      </Heading>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>c(()=>import(`./headings-D9MpnMdy.js`),[]));var F=`import { Text } from "@kitora/ui/typography"

const LONG =
  "Deployments roll out region by region. Each region waits for its health checks before the next one starts, so a bad build stops after the first region instead of reaching every customer at once."

export function TypographyText() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Text size="lg">Large body text, 16px.</Text>
      <Text>Default body text, 13px, in the colour around it.</Text>
      <Text size="xs" tone="muted">
        Extra small muted text for captions and hints.
      </Text>
      <Text tone="destructive" weight="medium">
        The API key was revoked.
      </Text>
      <Text truncate className="max-w-64">
        {LONG}
      </Text>
      <Text lineClamp={2} tone="muted">
        {LONG}
      </Text>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>c(()=>import(`./text-BIyzk00Q.js`),[]));var I={"./demos/typography/blockquote-and-list.tsx":C,"./demos/typography/compose.tsx":T,"./demos/typography/headings.tsx":D,"./demos/typography/text.tsx":k},L={"./demos/typography/blockquote-and-list.tsx":M,"./demos/typography/compose.tsx":N,"./demos/typography/headings.tsx":P,"./demos/typography/text.tsx":F};export{I as modules,L as sources};