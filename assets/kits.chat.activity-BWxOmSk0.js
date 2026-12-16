import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./circle-check-L9ejL_Lc.js";import{s as n}from"./kit-docs-BoW1wTRy.js";import{t as r}from"./file-up-0_0aonhh.js";import{t as i}from"./message-square-CHDey0lu.js";import{t as a}from"./user-plus-CfUDbYiE.js";import{Rc as o,Zc as s,os as c,tl as l}from"./index-D4B7C8-8.js";import"./kit-gallery-TZ1_t4SW.js";import{t as u}from"./example-EbCS4TYG.js";import{t as d}from"./-kits.chat.shared-C2jNABl9.js";import{t as f}from"./activity-CADMzhB0.js";import{c as p,o as m,t as h}from"./fixtures-DTNZmXwE.js";var g=e(l(),1),_=s();function v(e){switch(e.kind){case`comment`:return(0,_.jsx)(i,{});case`status`:return(0,_.jsx)(t,{});case`assign`:return(0,_.jsx)(a,{});default:return(0,_.jsx)(r,{})}}function y(){let e=c();return(0,_.jsx)(`div`,{className:`h-full overflow-y-auto p-4`,children:(0,_.jsx)(f,{events:(0,g.useMemo)(()=>p(e),[e]),now:e,users:m,kinds:h,icon:v})})}var b=`import { useMemo } from "react"
import { CheckCircle2, FileUp, MessageSquare, UserPlus } from "lucide-react"
import { usePageTime } from "@kitora/primitives/react"
import { ActivityFeed, type ActivityEvent } from "@kitora/chat"
import { ACTIVITY_KINDS, USERS, seedActivity } from "./fixtures"

/** One icon per activity kind, drawn on the timeline rail. */
function kindIcon(e: ActivityEvent) {
  switch (e.kind) {
    case "comment":
      return <MessageSquare />
    case "status":
      return <CheckCircle2 />
    case "assign":
      return <UserPlus />
    default:
      return <FileUp />
  }
}

/** A project activity feed: day headings, a timeline rail with kind icons, excerpts and kind filters. */
export function ActivityFeedDemo() {
  // "now" fixed for the page: the build's in the server HTML, the visitor's right after hydration
  const now = usePageTime()
  const events = useMemo(() => seedActivity(now), [now])
  return (
    <div className="h-full overflow-y-auto p-4">
      <ActivityFeed events={events} now={now} users={USERS} kinds={ACTIVITY_KINDS} icon={kindIcon} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(b,()=>o(()=>import(`./activity-feed-CcCKhnxf.js`),[]));function x(){return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(n,{title:`Activity feed`,children:`What happened, by whom, grouped by day. Excerpts render the same markup as messages, mentions included.`}),(0,_.jsx)(u,{n:1,title:`A project feed`,blurb:`Kind icons on the rail, filter chips per kind, sticky day headings, relative times.`,code:b,children:(0,_.jsx)(d,{testId:`activity`,height:520,children:(0,_.jsx)(y,{})})})]})}export{x as component};