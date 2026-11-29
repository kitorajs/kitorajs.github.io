import{n as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,n,r}from"./check-list-DuGmJqBm.js";import{Oc as i,Vc as a,ri as o}from"./index-C7oV_IYY.js";var s=e({CheckListGroupsAndActions:()=>l}),c=a();function l(){return(0,c.jsxs)(n,{"aria-label":`Access checks`,labels:{passed:`Granted`,failed:`Missing`},className:`w-full max-w-lg`,children:[(0,c.jsxs)(r,{heading:`Storage`,children:[(0,c.jsx)(t,{status:`passed`,title:`May list the buckets`,description:`Granted.`}),(0,c.jsx)(t,{status:`passed`,title:`May create buckets`,description:`Granted.`})]}),(0,c.jsx)(r,{heading:`Warehouse`,children:(0,c.jsx)(t,{status:`failed`,title:`May run load jobs`,description:(0,c.jsxs)(c.Fragment,{children:[`Ask your administrator for the role `,(0,c.jsx)(`code`,{children:`Job User`}),`. `,(0,c.jsx)(`a`,{href:`https://example.com/docs/roles`,children:`Which roles?`})]}),action:(0,c.jsx)(o,{size:`sm`,variant:`outline`,children:`Check again`})})})]})}var u=e({CheckListResults:()=>d});function d(){return(0,c.jsxs)(n,{"aria-label":`Pre-flight checks`,className:`w-full max-w-md`,children:[(0,c.jsx)(t,{status:`passed`,title:`The build finished`,description:`12 packages built in 41 s.`}),(0,c.jsx)(t,{status:`failed`,title:`The database is reachable`,description:`Connection refused on port 5432: start the database, then check again.`}),(0,c.jsx)(t,{status:`running`,title:`The migrations are up to date`,description:`Checking…`}),(0,c.jsx)(t,{status:`skipped`,title:`The search index is warm`,description:`Not checked: the database comes first.`})]})}var f=`import { CheckList, CheckListGroup, CheckListItem } from "@kitora/feedback"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(f,()=>i(()=>import(`./groups-and-actions-wdm3x9s8.js`),[]));var p=`import { CheckList, CheckListItem } from "@kitora/feedback"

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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(p,()=>i(()=>import(`./results-BZNFb_kI.js`),[]));var m={"./demos/check-list/groups-and-actions.tsx":s,"./demos/check-list/results.tsx":u},h={"./demos/check-list/groups-and-actions.tsx":f,"./demos/check-list/results.tsx":p};export{m as modules,h as sources};