import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./badge-check-DwrVNurd.js";import{i as n,n as r,r as i}from"./check-list-quAGjEwM.js";import{Rc as a,Zc as o,lr as s,pi as c}from"./index-D4B7C8-8.js";var l=e({CheckListGroupsAndActions:()=>d}),u=o();function d(){return(0,u.jsxs)(r,{"aria-label":`Access checks`,labels:{passed:`Granted`,failed:`Missing`},className:`w-full max-w-lg`,children:[(0,u.jsxs)(i,{heading:`Storage`,children:[(0,u.jsx)(n,{status:`passed`,title:`May list the buckets`,description:`Granted.`}),(0,u.jsx)(n,{status:`passed`,title:`May create buckets`,description:`Granted.`})]}),(0,u.jsx)(i,{heading:`Warehouse`,children:(0,u.jsx)(n,{status:`failed`,title:`May run load jobs`,description:(0,u.jsxs)(u.Fragment,{children:[`Ask your administrator for the role `,(0,u.jsx)(`code`,{children:`Job User`}),`. `,(0,u.jsx)(`a`,{href:`https://example.com/docs/roles`,children:`Which roles?`})]}),action:(0,u.jsx)(c,{size:`sm`,variant:`outline`,children:`Check again`})})})]})}var f=e({CheckListResults:()=>p});function p(){return(0,u.jsxs)(r,{"aria-label":`Pre-flight checks`,className:`w-full max-w-md`,children:[(0,u.jsx)(n,{status:`passed`,title:`The build finished`,description:`12 packages built in 41 s.`}),(0,u.jsx)(n,{status:`failed`,title:`The database is reachable`,description:`Connection refused on port 5432: start the database, then check again.`}),(0,u.jsx)(n,{status:`running`,title:`The migrations are up to date`,description:`Checking…`}),(0,u.jsx)(n,{status:`skipped`,title:`The search index is warm`,description:`Not checked: the database comes first.`})]})}var m=e({CheckListStatusesOfYourOwn:()=>g}),h={waived:{label:`Waived`,tone:`accent`,icon:(0,u.jsx)(t,{}),outcome:`neutral`}};function g(){return(0,u.jsx)(s,{checkList:{statuses:h},children:(0,u.jsxs)(r,{"aria-label":`Access checks`,className:`w-full max-w-lg`,children:[(0,u.jsx)(n,{status:`passed`,title:`The address answers`,description:`It answered in 120 ms.`}),(0,u.jsx)(n,{status:`passed`,title:`The key is accepted`,description:`It answered a token.`}),(0,u.jsx)(n,{status:`elsewhere`,title:`It gives a working token for each consumer`,description:`Not checked here: each consumer's own test asks for its token.`}),(0,u.jsx)(n,{status:`limited`,title:`May list the project's buckets`,description:`Not allowed: listing the buckets in project acme-prod. Only needed to pick a bucket from a list; type an existing bucket's name instead.`}),(0,u.jsx)(n,{status:`waived`,title:`The region matches the data's region`,description:`Waived by alice@example.com for this test project.`})]})})}var _=`import { CheckList, CheckListGroup, CheckListItem } from "@kitora/feedback"
import { Button } from "@kitora/ui/button"

// Sections under headings (each heading names its own list) and an action at a line's end. A description may hold
// a link or inline code; \`labels\` replaces the spoken status names with a domain's words.
export function CheckListGroupsAndActions() {
  return (
    <CheckList aria-label="Access checks" labels={{ passed: "Granted", failed: "Missing" }} className="w-full max-w-lg">
      <CheckListGroup heading="Storage">
        <CheckListItem status="passed" title="May list the buckets" description="Granted." />
        <CheckListItem status="passed" title="May create buckets" description="Granted." />
      </CheckListGroup>
      <CheckListGroup heading="Warehouse">
        <CheckListItem
          status="failed"
          title="May run load jobs"
          description={
            <>
              Ask your administrator for the role <code>Job User</code>. <a href="https://example.com/docs/roles">Which roles?</a>
            </>
          }
          action={
            <Button size="sm" variant="outline">
              Check again
            </Button>
          }
        />
      </CheckListGroup>
    </CheckList>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(_,()=>a(()=>import(`./groups-and-actions-zzE9lVoi.js`),[]));var v=`import { CheckList, CheckListItem } from "@kitora/feedback"

// One line per check: the status icon, a title and the sentence under it. Each status is spoken by name ("Passed",
// "Failed", "Not checked", "Checking"), so neither the colour nor the icon is the only signal.
export function CheckListResults() {
  return (
    <CheckList aria-label="Pre-flight checks" className="w-full max-w-md">
      <CheckListItem status="passed" title="The build finished" description="12 packages built in 41 s." />
      <CheckListItem status="failed" title="The database is reachable" description="Connection refused on port 5432: start the database, then check again." />
      <CheckListItem status="running" title="The migrations are up to date" description="Checking…" />
      <CheckListItem status="skipped" title="The search index is warm" description="Not checked: the database comes first." />
    </CheckList>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>a(()=>import(`./results-a3FiJmTw.js`),[]));var y=`import { CheckList, CheckListItem, type CheckStatusDefinition } from "@kitora/feedback"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { BadgeCheck } from "lucide-react"

// Two built-in results that are neither a pass nor a failure: \`elsewhere\` (another check answers this line) and
// \`limited\` (an optional permission is missing; the main job works). An app's own status (\`waived\` here) is defined
// once, app-wide, through UIDefaultsProvider's \`checkList\` key: its icon, tone and spoken name, and how it counts.
const statuses: Record<string, CheckStatusDefinition> = {
  waived: { label: "Waived", tone: "accent", icon: <BadgeCheck />, outcome: "neutral" },
}

export function CheckListStatusesOfYourOwn() {
  return (
    <UIDefaultsProvider checkList={{ statuses }}>
      <CheckList aria-label="Access checks" className="w-full max-w-lg">
        <CheckListItem status="passed" title="The address answers" description="It answered in 120 ms." />
        <CheckListItem status="passed" title="The key is accepted" description="It answered a token." />
        <CheckListItem status="elsewhere" title="It gives a working token for each consumer" description="Not checked here: each consumer's own test asks for its token." />
        <CheckListItem
          status="limited"
          title="May list the project's buckets"
          description="Not allowed: listing the buckets in project acme-prod. Only needed to pick a bucket from a list; type an existing bucket's name instead."
        />
        <CheckListItem status="waived" title="The region matches the data's region" description="Waived by alice@example.com for this test project." />
      </CheckList>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(y,()=>a(()=>import(`./statuses-of-your-own-DOPvW-ri.js`),[]));var b={"./demos/check-list/groups-and-actions.tsx":l,"./demos/check-list/results.tsx":f,"./demos/check-list/statuses-of-your-own.tsx":m},x={"./demos/check-list/groups-and-actions.tsx":_,"./demos/check-list/results.tsx":v,"./demos/check-list/statuses-of-your-own.tsx":y};export{b as modules,x as sources};