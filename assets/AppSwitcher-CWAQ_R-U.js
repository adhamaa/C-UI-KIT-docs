import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,c as a,l as o,n as s,r as c,u as l}from"./blocks-K9UGnbI6.js";import{n as u,r as d,t as f}from"./AppSwitcher.stories-DCht-d2-.js";function p(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{of:f}),`
`,(0,h.jsx)(t.h1,{id:`appswitcher`,children:`AppSwitcher`}),`
`,(0,h.jsx)(t.p,{children:`The header button that opens the list of InfraCivic apps. The list is the same in every app and is hardcoded in the kit.`}),`
`,(0,h.jsx)(o,{language:`tsx`,dark:!0,code:`import { AppSwitcher } from '@adhamaa/ui-kit'`}),`
`,(0,h.jsx)(c,{of:u}),`
`,(0,h.jsx)(t.h2,{id:`playground`,children:`Playground`}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,h.jsx)(t.h3,{id:`in-an-apps-header`,children:`In an app's header`}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`currentApp`}),` highlights the app you're in and opens it in the same tab. The others open in a new tab. `,(0,h.jsx)(t.code,{children:`links`}),` replaces the kit's URLs, which point at `,(0,h.jsx)(t.code,{children:`infracivic.net`}),`, so pass them from the app's env in any environment on another domain.`]}),`
`,(0,h.jsx)(o,{language:`tsx`,dark:!0,code:`<AppSwitcher
currentApp="civion"
links={{ civision: process.env.NEXT_PUBLIC_MAIN_CLAIM_APP_URL }}
/>`}),`
`,(0,h.jsx)(t.h3,{id:`adding-a-url-or-turning-an-app-on-and-off`,children:`Adding a URL or turning an app on and off`}),`
`,(0,h.jsxs)(t.p,{children:[`Edit `,(0,h.jsx)(t.code,{children:`APP_GROUPS`}),` in `,(0,h.jsx)(t.code,{children:`packages/ui-kit/src/components/AppSwitcher/apps.tsx`}),`, then release the kit. `,(0,h.jsx)(t.code,{children:`disabled: true`}),` greys an app out and stops it opening. An app with an empty `,(0,h.jsx)(t.code,{children:`url`}),` is greyed out too. `,(0,h.jsx)(t.code,{children:`links`}),` doesn't turn on an app that's disabled in the kit.`]}),`
`,(0,h.jsx)(t.p,{children:`The list doesn't check what the user can access. Each app has to do that itself.`}),`
`,(0,h.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,h.jsx)(s,{of:f}),`
`,(0,h.jsx)(t.h2,{id:`styling`,children:`Styling`}),`
`,(0,h.jsxs)(t.table,{children:[(0,h.jsx)(t.thead,{children:(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.th,{children:`Selector`}),(0,h.jsx)(t.th,{children:`Part`})]})}),(0,h.jsxs)(t.tbody,{children:[(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`.kit-button.kit-icon-button`})}),(0,h.jsxs)(t.td,{children:[`The trigger (`,(0,h.jsx)(t.code,{children:`className`}),` adds to it)`]})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`.kit-popover.kit-app-switcher`})}),(0,h.jsxs)(t.td,{children:[`The panel (`,(0,h.jsx)(t.code,{children:`contentClassName`}),` adds to it)`]})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`.kit-app-switcher__group`})}),(0,h.jsx)(t.td,{children:`A group of apps`})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`.kit-app-switcher__app`})}),(0,h.jsxs)(t.td,{children:[`An app's row; `,(0,h.jsx)(t.code,{children:`[data-current]`}),` on the current one, `,(0,h.jsx)(t.code,{children:`:disabled`}),` when off`]})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`.kit-app-switcher__tile`})}),(0,h.jsx)(t.td,{children:`The logo tile`})]})]})]}),`
`,(0,h.jsx)(t.p,{children:`The panel uses the app's own font. Logo tiles keep their colours in dark mode.`}),`
`,(0,h.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,h.jsxs)(t.p,{children:[`The panel is a `,(0,h.jsx)(t.a,{href:`?path=/docs/components-overlays-popover--docs`,children:`Popover`}),` named after the trigger that holds lists of links. The current app has `,(0,h.jsx)(t.code,{children:`aria-current`}),`. Disabled apps are disabled buttons.`]}),`
`,(0,h.jsxs)(t.table,{children:[(0,h.jsx)(t.thead,{children:(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.th,{children:`Key`}),(0,h.jsx)(t.th,{children:`Does`})]})}),(0,h.jsxs)(t.tbody,{children:[(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:`Enter, Space`}),(0,h.jsx)(t.td,{children:`On the trigger, opens or closes the panel`})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:`Tab`}),(0,h.jsx)(t.td,{children:`Moves through the apps, skipping disabled ones`})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:`Escape`}),(0,h.jsx)(t.td,{children:`Closes the panel and returns focus to the trigger`})]})]})]}),`
`,(0,h.jsx)(t.h2,{id:`related`,children:`Related`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Popover`}),`: a floating panel of any content.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`AppShell`}),`: the page layout whose header this sits in.`]}),`
`]})]})}function m(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),r(),l(),d()})))()}g();export{m as default};