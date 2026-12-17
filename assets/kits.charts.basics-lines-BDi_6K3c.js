import{s as e}from"./kit-docs-BxfkL8FS.js";import{Qc as t,zc as n}from"./index-YT43GRdg.js";import{n as r}from"./use-width-DxVBHWAF.js";import{o as i,s as a,t as o}from"./cartesian-BfEwaYVx.js";import"./kit-gallery-CdCi00Sn.js";import{t as s}from"./example-DPrX31pq.js";var c=t(),l=[{day:new Date(Date.UTC(2026,9,5)),web:820,ios:410,android:380},{day:new Date(Date.UTC(2026,9,6)),web:900,ios:460,android:350},{day:new Date(Date.UTC(2026,9,7)),web:760,ios:520,android:420},{day:new Date(Date.UTC(2026,9,8)),web:1040,ios:480,android:470},{day:new Date(Date.UTC(2026,9,9)),web:1120,ios:560,android:510},{day:new Date(Date.UTC(2026,9,10)),web:980,ios:610,android:540},{day:new Date(Date.UTC(2026,9,11)),web:1210,ios:640,android:590}];function u(){return(0,c.jsx)(r,{timeZone:`UTC`,children:(0,c.jsx)(o,{title:`Sign-ins by platform`,stacked:!0,data:l,x:e=>e.day,series:[{key:`web`,label:`Web`,value:e=>e.web},{key:`ios`,label:`iOS`,value:e=>e.ios},{key:`android`,label:`Android`,value:e=>e.android}]})})}var d=`import { AreaChart, ChartConfigProvider } from "@kitora/charts"

// Days, so UTC midnights; the chart shows them in UTC, the same day for every reader.

const DATA = [
  { day: new Date(Date.UTC(2026, 9, 5)), web: 820, ios: 410, android: 380 },
  { day: new Date(Date.UTC(2026, 9, 6)), web: 900, ios: 460, android: 350 },
  { day: new Date(Date.UTC(2026, 9, 7)), web: 760, ios: 520, android: 420 },
  { day: new Date(Date.UTC(2026, 9, 8)), web: 1040, ios: 480, android: 470 },
  { day: new Date(Date.UTC(2026, 9, 9)), web: 1120, ios: 560, android: 510 },
  { day: new Date(Date.UTC(2026, 9, 10)), web: 980, ios: 610, android: 540 },
  { day: new Date(Date.UTC(2026, 9, 11)), web: 1210, ios: 640, android: 590 },
]

/** Stacked areas over dates: \`stacked\` piles the series; the tooltip adds a total. */
export function BasicArea() {
  return (
    <ChartConfigProvider timeZone="UTC">
    <AreaChart
      title="Sign-ins by platform"
      stacked
      data={DATA}
      x={(d) => d.day}
      series={[
        { key: "web", label: "Web", value: (d) => d.web },
        { key: "ios", label: "iOS", value: (d) => d.ios },
        { key: "android", label: "Android", value: (d) => d.android },
      ]}
    />
    </ChartConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(d,()=>n(()=>import(`./area-DCnTeIXS.js`),[]));var f=[{week:`W1`,orders:312,target:300},{week:`W2`,orders:288,target:310},{week:`W3`,orders:341,target:320},{week:`W4`,orders:365,target:330},{week:`W5`,orders:322,target:340},{week:`W6`,orders:384,target:350},{week:`W7`,orders:401,target:360},{week:`W8`,orders:377,target:370}];function p(){return(0,c.jsx)(i,{title:`Orders against target`,data:f,x:e=>e.week,series:[{key:`orders`,label:`Orders`,value:e=>e.orders,type:`bar`},{key:`target`,label:`Target`,value:e=>e.target,type:`line`,dashed:!0}]})}var m=`import { ComboChart } from "@kitora/charts"

const DATA = [
  { week: "W1", orders: 312, target: 300 },
  { week: "W2", orders: 288, target: 310 },
  { week: "W3", orders: 341, target: 320 },
  { week: "W4", orders: 365, target: 330 },
  { week: "W5", orders: 322, target: 340 },
  { week: "W6", orders: 384, target: 350 },
  { week: "W7", orders: 401, target: 360 },
  { week: "W8", orders: 377, target: 370 },
]

/** Bars and a line on one value axis: give each series its \`type\`. */
export function BasicCombo() {
  return (
    <ComboChart
      title="Orders against target"
      data={DATA}
      x={(d) => d.week}
      series={[
        { key: "orders", label: "Orders", value: (d) => d.orders, type: "bar" },
        { key: "target", label: "Target", value: (d) => d.target, type: "line", dashed: true },
      ]}
    />
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(m,()=>n(()=>import(`./combo-CAPkb-Xl.js`),[]));var h=e=>new Date(Date.UTC(2026,10,e)),g=[12,13,14,15,16,17,18,19,20,21,22,23,24,25].map((e,t)=>({day:h(e),web:820+t*38+t%3*60,mobile:410+t*22+t%4*30}));function _(){return(0,c.jsx)(o,{title:`Visits`,description:`Web and mobile, last 14 days`,stacked:!0,height:200,data:g,x:e=>e.day,series:[{key:`web`,label:`Web`,value:e=>e.web},{key:`mobile`,label:`Mobile`,value:e=>e.mobile}]})}function v(){return(0,c.jsx)(r,{timeZone:`UTC`,children:(0,c.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,c.jsxs)(`div`,{"data-chart-cell-box":`phone`,className:`flex w-full max-w-[390px] flex-col gap-2`,children:[(0,c.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`A phone, 390 px: a one-column grid`}),(0,c.jsx)(`div`,{className:`grid gap-3 rounded-xl border border-dashed border-border p-4`,children:(0,c.jsx)(`section`,{className:`rounded-lg border border-border bg-card p-4`,children:(0,c.jsx)(_,{})})})]}),(0,c.jsxs)(`div`,{"data-chart-cell-box":`pane`,className:`flex w-full max-w-[300px] flex-col gap-2`,children:[(0,c.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`A 300 px pane: a flex row`}),(0,c.jsx)(`div`,{className:`flex gap-3 rounded-xl border border-dashed border-border p-4`,children:(0,c.jsx)(`section`,{className:`flex-1 rounded-lg border border-border bg-card p-3`,children:(0,c.jsx)(_,{})})})]})]})})}var y=`import { AreaChart, ChartConfigProvider } from "@kitora/charts"

// Days, so UTC midnights; the chart shows them in UTC, the same day for every reader.
const day = (d: number) => new Date(Date.UTC(2026, 10, d))
const VISITS = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map((d, i) => ({ day: day(d), web: 820 + i * 38 + (i % 3) * 60, mobile: 410 + i * 22 + (i % 4) * 30 }))

function Visits() {
  return (
    <AreaChart
      title="Visits"
      description="Web and mobile, last 14 days"
      stacked
      height={200}
      data={VISITS}
      x={(d) => d.day}
      series={[
        { key: "web", label: "Web", value: (d) => d.web },
        { key: "mobile", label: "Mobile", value: (d) => d.mobile },
      ]}
    />
  )
}

/**
 * Charts in grid cells and flex items that have no \`min-w-0\`, the way a dashboard card is usually written. A chart
 * is drawn at its box's measured width, and that drawing never holds the cell wider than its column: the cards
 * shrink with the page, the chart is measured again and drawn at the new width, and nothing scrolls sideways.
 */
export function ChartInGridCell() {
  return (
    <ChartConfigProvider timeZone="UTC">
      <div className="flex flex-wrap items-start gap-6">
        <div data-chart-cell-box="phone" className="flex w-full max-w-[390px] flex-col gap-2">
          <span className="text-xs text-muted-foreground">A phone, 390 px: a one-column grid</span>
          <div className="grid gap-3 rounded-xl border border-dashed border-border p-4">
            <section className="rounded-lg border border-border bg-card p-4">
              <Visits />
            </section>
          </div>
        </div>
        <div data-chart-cell-box="pane" className="flex w-full max-w-[300px] flex-col gap-2">
          <span className="text-xs text-muted-foreground">A 300 px pane: a flex row</span>
          <div className="flex gap-3 rounded-xl border border-dashed border-border p-4">
            <section className="flex-1 rounded-lg border border-border bg-card p-3">
              <Visits />
            </section>
          </div>
        </div>
      </div>
    </ChartConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(y,()=>n(()=>import(`./grid-cell-DspwzuGB.js`),[]));var b=[{month:`Jan`,users:1200,sessions:2100},{month:`Feb`,users:1450,sessions:2380},{month:`Mar`,users:1380,sessions:2600},{month:`Apr`,users:1720,sessions:2950},{month:`May`,users:1960,sessions:3120},{month:`Jun`,users:2240,sessions:3480}];function x(){return(0,c.jsx)(a,{title:`Monthly active users`,data:b,x:e=>e.month,series:[{key:`users`,label:`Users`,value:e=>e.users},{key:`sessions`,label:`Sessions`,value:e=>e.sessions}]})}var S=`import { LineChart } from "@kitora/charts"

const DATA = [
  { month: "Jan", users: 1200, sessions: 2100 },
  { month: "Feb", users: 1450, sessions: 2380 },
  { month: "Mar", users: 1380, sessions: 2600 },
  { month: "Apr", users: 1720, sessions: 2950 },
  { month: "May", users: 1960, sessions: 3120 },
  { month: "Jun", users: 2240, sessions: 3480 },
]

/** The smallest line chart: rows, an x accessor, and one entry per series. */
export function BasicLine() {
  return (
    <LineChart
      title="Monthly active users"
      data={DATA}
      x={(d) => d.month}
      series={[
        { key: "users", label: "Users", value: (d) => d.users },
        { key: "sessions", label: "Sessions", value: (d) => d.sessions },
      ]}
    />
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(S,()=>n(()=>import(`./line-TxgRVQTW.js`),[]));function C(){return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(e,{title:`Basics: lines and areas`,children:"A chart is rows, an `x` accessor and a list of series. The width follows the container; `height` sets the plot."}),(0,c.jsx)(s,{n:1,title:`A line chart`,blurb:`Two series over categories. Hover for the crosshair; click a legend entry to hide a series.`,code:S,children:(0,c.jsx)(x,{})}),(0,c.jsx)(s,{n:2,title:`Stacked areas over dates`,blurb:"Dates on x get calendar ticks; `stacked` piles the series and the tooltip adds a total.",code:d,children:(0,c.jsx)(u,{})}),(0,c.jsx)(s,{n:3,title:`Bars and a line together`,blurb:"A combo chart: each series names its `type`. One value axis, always.",code:m,children:(0,c.jsx)(p,{})}),(0,c.jsx)(s,{n:4,title:`In a grid cell on a phone`,blurb:"Dashboard cards written the usual way, a grid cell or a flex item with no `min-w-0`. The chart never holds its card wider than the column: the card shrinks with the page and the chart is drawn again at the new width, so a phone never scrolls sideways.",code:y,children:(0,c.jsx)(v,{})})]})}export{C as component};