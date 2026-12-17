import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./bell-CbsxkyBA.js";import{t as n}from"./credit-card-Dgwli2uZ.js";import{s as r}from"./kit-docs-BxfkL8FS.js";import{t as i}from"./key-round-Gx2G2bGn.js";import{t as a}from"./mail-DkyJQXNL.js";import{Qc as o,nl as s,qi as c,zc as l}from"./index-YT43GRdg.js";import{n as u}from"./context-D2wTGwHi.js";import{i as d,o as f,r as p}from"./sidebar-D85BOYmR.js";import{c as m,o as h}from"./parts-B5PGxNNn.js";import{t as g}from"./-kits.auth.shared-D_CZj0vZ.js";import{t as _}from"./context-DSD_evom.js";import{o as v,s as y}from"./use-action-BYhzDn6X.js";import{i as b,n as x,r as S,t as C}from"./profile-SyZBUPtT.js";import"./kit-gallery-CdCi00Sn.js";import{t as w}from"./example-DPrX31pq.js";var T=c(`user-round`,[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]]),E=e(s(),1),D=o(),O={id:`usr_ada`,name:`Ada Lovelace`,email:v.email,emailVerified:!0,username:`ada`},k={profile:T,email:a,password:i,notifications:t,billing:n},A=[{id:`settings`,label:``,items:[{id:`profile`,label:`Profile`,href:`/profile`,icon:{name:`profile`}},{id:`email`,label:`Email`,href:`/email`,icon:{name:`email`}},{id:`password`,label:`Password`,href:`/password`,icon:{name:`password`}},{id:`notifications`,label:`Notifications`,href:`/notifications`,icon:{name:`notifications`},disabled:!0,badge:{text:`soon`}},{id:`billing`,label:`Billing`,href:`/billing`,icon:{name:`billing`},disabled:!0,badge:{text:`soon`}}]}];function j(){let[e]=(0,E.useState)(()=>y(O)),[t,n]=(0,E.useState)(O),[r,i]=(0,E.useState)(`/profile`),a=(0,D.jsxs)(`div`,{className:`flex items-center gap-2 px-2 py-1.5 text-[13px]`,children:[(0,D.jsx)(b,{user:t,size:28}),(0,D.jsxs)(`div`,{className:`min-w-0`,children:[(0,D.jsx)(`div`,{className:`truncate font-medium`,children:t.name}),(0,D.jsx)(`div`,{className:`truncate text-[11.5px] text-muted-foreground`,children:t.email})]})]});return(0,D.jsx)(_,{account:e,children:(0,D.jsxs)(`div`,{className:`h-full min-h-0 text-[13px]`,children:[(0,D.jsx)(h,{}),(0,D.jsx)(u,{icons:k,location:r,label:`Settings`,defaultState:{width:208},children:(0,D.jsx)(m,{sidebar:(0,D.jsx)(p,{header:a,children:(0,D.jsx)(d,{nav:A,onNavigate:(e,t)=>{t.preventDefault(),i(e.href??r)}})}),children:(0,D.jsx)(`div`,{className:`h-full min-w-0 overflow-y-auto p-4 sm:p-6`,children:(0,D.jsxs)(`div`,{className:`mx-auto grid max-w-2xl gap-4`,children:[(0,D.jsxs)(`header`,{className:`flex items-start gap-2`,children:[(0,D.jsx)(f,{}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h1`,{className:`text-[16px] font-semibold tracking-tight`,children:`Account`}),(0,D.jsxs)(`p`,{className:`text-muted-foreground`,children:[`Password for the demo: `,(0,D.jsx)(`code`,{className:`font-mono`,children:v.password})]})]})]}),r===`/profile`?(0,D.jsx)(S,{user:t,onSaved:n}):null,r===`/email`?(0,D.jsx)(x,{user:t}):null,r===`/password`?(0,D.jsx)(C,{userInputs:[t.name,t.email]}):null]})})})})]})})}var M=`import { useState } from "react"
import { Bell, CreditCard, KeyRound, Mail, UserRound } from "lucide-react"
import { Sidebar, SidebarLayout, SidebarNav, SidebarProvider, SidebarStyles, SidebarTrigger, type NavSection } from "@kitora/sidebar"
import { AuthKitProvider, ChangePasswordForm, createFakeAccountAdapter, EmailSettings, FAKE_AUTH, ProfileSettings, UserAvatar, type AuthUser } from "@kitora/auth"

const initialUser: AuthUser = { id: "usr_ada", name: "Ada Lovelace", email: FAKE_AUTH.email, emailVerified: true, username: "ada" }

// The settings nav is @kitora/sidebar: active row from \`location\`, a sheet on phones.
const ICONS = { profile: UserRound, email: Mail, password: KeyRound, notifications: Bell, billing: CreditCard }
const NAV: readonly NavSection[] = [
  {
    id: "settings",
    label: "",
    items: [
      { id: "profile", label: "Profile", href: "/profile", icon: { name: "profile" } },
      { id: "email", label: "Email", href: "/email", icon: { name: "email" } },
      { id: "password", label: "Password", href: "/password", icon: { name: "password" } },
      { id: "notifications", label: "Notifications", href: "/notifications", icon: { name: "notifications" }, disabled: true, badge: { text: "soon" } },
      { id: "billing", label: "Billing", href: "/billing", icon: { name: "billing" }, disabled: true, badge: { text: "soon" } },
    ],
  },
]

export function AccountSettingsPage() {
  // one adapter for the whole page, through the provider; each preset reads it
  const [account] = useState(() => createFakeAccountAdapter(initialUser))
  const [user, setUser] = useState(initialUser)
  // page state stands in for the router's pathname
  const [location, setLocation] = useState("/profile")
  const header = (
    <div className="flex items-center gap-2 px-2 py-1.5 text-[13px]">
      <UserAvatar user={user} size={28} />
      <div className="min-w-0">
        <div className="truncate font-medium">{user.name}</div>
        <div className="truncate text-[11.5px] text-muted-foreground">{user.email}</div>
      </div>
    </div>
  )
  return (
    <AuthKitProvider account={account}>
      <div className="h-full min-h-0 text-[13px]">
        <SidebarStyles />
        <SidebarProvider icons={ICONS} location={location} label="Settings" defaultState={{ width: 208 }}>
          <SidebarLayout sidebar={<Sidebar header={header}><SidebarNav nav={NAV} onNavigate={(item, event) => { event.preventDefault(); setLocation(item.href ?? location) }} /></Sidebar>}>
            <div className="h-full min-w-0 overflow-y-auto p-4 sm:p-6">
              <div className="mx-auto grid max-w-2xl gap-4">
                <header className="flex items-start gap-2">
                  <SidebarTrigger />
                  <div>
                    <h1 className="text-[16px] font-semibold tracking-tight">Account</h1>
                    <p className="text-muted-foreground">Password for the demo: <code className="font-mono">{FAKE_AUTH.password}</code></p>
                  </div>
                </header>
                {location === "/profile" ? <ProfileSettings user={user} onSaved={setUser} /> : null}
                {location === "/email" ? <EmailSettings user={user} /> : null}
                {location === "/password" ? <ChangePasswordForm userInputs={[user.name, user.email]} /> : null}
              </div>
            </div>
          </SidebarLayout>
        </SidebarProvider>
      </div>
    </AuthKitProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>l(()=>import(`./account-settings-WXE2oY5B.js`),[]));function N(){return(0,D.jsxs)(`div`,{children:[(0,D.jsx)(r,{title:`Account settings`,children:`A settings page with a section nav. One AccountAdapter goes into AuthKitProvider; ProfileSettings, EmailSettings and ChangePasswordForm read it from there.`}),(0,D.jsx)(w,{n:1,title:`An account page`,blurb:`Profile (the sidebar updates on save), email change with pending verification, and password change.`,code:M,children:(0,D.jsx)(g,{testId:`account-settings`,height:640,children:(0,D.jsx)(j,{})})})]})}export{N as component};