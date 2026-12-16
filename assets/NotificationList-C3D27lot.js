import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,r as o,u as s}from"./blocks-K9UGnbI6.js";import{i as c,n as l,r as u,t as d}from"./NotificationList.stories-JebqzTVw.js";function f(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(i,{of:u}),`
`,(0,m.jsx)(t.h1,{id:`notificationlist`,children:`NotificationList`}),`
`,(0,m.jsxs)(t.p,{children:[`The notification list every app shows: Unread and Read tabs, rows grouped under Today and Older, "Mark as read" per unread row and "Mark all as read". It only draws. `,(0,m.jsx)(t.a,{href:`?path=/docs/components-notifications-notificationinbox--docs`,children:`NotificationInbox`}),` connects it to Novu and puts it in the bell's popover. Use the list on its own for a full page, such as InfraCivic's notifications page, and feed it from anywhere.`]}),`
`,(0,m.jsx)(a,{language:`tsx`,dark:!0,code:`import { NotificationList } from '@adhamaa/ui-kit/notifications'`}),`
`,(0,m.jsx)(o,{of:d}),`
`,(0,m.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,m.jsxs)(t.p,{children:[`The list is controlled: you hold the tab and pass the rows for that tab, newest first. Each handler you pass turns on its control. Leave out `,(0,m.jsx)(t.code,{children:`onMarkRead`}),` and rows have no "Mark as read".`]}),`
`,(0,m.jsx)(t.pre,{children:(0,m.jsx)(t.code,{className:`language-tsx`,children:`import {
  type NotificationItem,
  NotificationList,
  type NotificationTab,
} from '@adhamaa/ui-kit/notifications'

const [tab, setTab] = useState<NotificationTab>('unread')

<NotificationList
  tab={tab}
  onTabChange={setTab}
  items={items.filter((item) => item.unread === (tab === 'unread'))}
  onOpen={(item) => {
    markRead(item.id)
    if (item.link) router.push(item.link)
  }}
  onMarkRead={(item) => markRead(item.id)}
  onMarkAllRead={markAllRead}
  hasMore={hasMore}
  onLoadMore={fetchMore}
/>
`})}),`
`,(0,m.jsxs)(t.p,{children:[`A row is a `,(0,m.jsx)(t.code,{children:`NotificationItem`}),`:`]}),`
`,(0,m.jsx)(t.pre,{children:(0,m.jsx)(t.code,{className:`language-ts`,children:`type NotificationItem = {
  id: string
  title: string
  body?: string
  createdAt: string // ISO timestamp
  unread: boolean
  link?: string // passed back to onOpen
}
`})}),`
`,(0,m.jsx)(t.h3,{id:`empty`,children:`Empty`}),`
`,(0,m.jsx)(t.p,{children:`With no rows, the tab says "No unread notifications" or "No read notifications".`}),`
`,(0,m.jsx)(o,{of:l}),`
`,(0,m.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Groups:`}),` rows from today (local time) go under Today, the rest under Older. Rows keep the order you pass.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Dates:`}),` "March 3" this year, "March 3, 2025" in earlier years. Pass `,(0,m.jsx)(t.code,{children:`now`}),` to fix the reference time in tests and stories.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Mark all as read`}),` shows only in the Unread tab, and only when it has rows.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Load more:`}),` with `,(0,m.jsx)(t.code,{children:`hasMore`}),`, `,(0,m.jsx)(t.code,{children:`onLoadMore`}),` runs when the end of the list scrolls into view. Without IntersectionObserver it shows a "Load more" button instead.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Text:`}),` titles and bodies are shown as text, never as HTML. HTML entities such as `,(0,m.jsx)(t.code,{children:`&amp;`}),` are decoded first, so Novu's escaped text reads normally.`]}),`
`]}),`
`,(0,m.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,m.jsxs)(t.table,{children:[(0,m.jsx)(t.thead,{children:(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.th,{children:`Prop`}),(0,m.jsx)(t.th,{children:`Type`}),(0,m.jsx)(t.th,{children:`Default`}),(0,m.jsx)(t.th,{children:`Description`})]})}),(0,m.jsxs)(t.tbody,{children:[(0,m.jsxs)(t.tr,{children:[(0,m.jsxs)(t.td,{children:[(0,m.jsx)(t.code,{children:`tab`}),` (required)`]}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`'unread' | 'read'`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`The selected tab`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsxs)(t.td,{children:[(0,m.jsx)(t.code,{children:`onTabChange`}),` (required)`]}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`(tab) => void`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Called when the user picks a tab`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsxs)(t.td,{children:[(0,m.jsx)(t.code,{children:`items`}),` (required)`]}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`readonly NotificationItem[]`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Rows of the current tab, newest first`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`onOpen`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`(item) => void`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Called when a row is clicked`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`onMarkRead`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`(item) => void`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Shows "Mark as read" on unread rows`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`onMarkAllRead`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`() => void`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Shows "Mark all as read" in the Unread tab when it has rows`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`loading`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`boolean`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`false`})}),(0,m.jsx)(t.td,{children:`Shows a loading state instead of the empty message`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`hasMore`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`boolean`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`false`})}),(0,m.jsx)(t.td,{children:`More rows can be loaded`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`onLoadMore`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`() => void`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Loads the next page`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`heading`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`ReactNode`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`'Notifications'`})}),(0,m.jsx)(t.td,{children:`The heading above the tabs`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`now`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`Date`})}),(0,m.jsx)(t.td,{children:`now`}),(0,m.jsx)(t.td,{children:`Reference time for Today/Older and the date format`})]}),(0,m.jsxs)(t.tr,{children:[(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`className`})}),(0,m.jsx)(t.td,{children:(0,m.jsx)(t.code,{children:`string`})}),(0,m.jsx)(t.td,{}),(0,m.jsx)(t.td,{children:`Class for the root element`})]})]})]}),`
`,(0,m.jsx)(t.h2,{id:`styling`,children:`Styling`}),`
`,(0,m.jsxs)(t.p,{children:[`The list uses the kit's CSS variables, so it follows `,(0,m.jsx)(t.code,{children:`defineTheme()`}),` and dark mode: `,(0,m.jsx)(t.code,{children:`--ui-primary`}),` for the selected tab and the links, `,(0,m.jsx)(t.code,{children:`--kit-info`}),` for the unread dot and `,(0,m.jsx)(t.code,{children:`--ui-border`}),` for the read dot. Its classes start with `,(0,m.jsx)(t.code,{children:`kit-notifications`}),` (the list) and `,(0,m.jsx)(t.code,{children:`kit-notification`}),` (a row).`]}),`
`,(0,m.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,m.jsxs)(t.p,{children:[`The tabs are the kit's `,(0,m.jsx)(t.code,{children:`Tabs`}),`, labelled "Notification status", and arrow keys move between them. Today and Older are headings that label their groups. Each row is a button, and "Mark as read" is a separate button beside it.`]}),`
`,(0,m.jsx)(t.h2,{id:`related`,children:`Related`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`NotificationInbox`}),`: the bell that wraps this list and connects it to Novu.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Tabs`}),` and `,(0,m.jsx)(t.strong,{children:`Popover`}),`: what the list and the bell are built from.`]}),`
`]})]})}function p(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=t(),r(),s(),c()})))()}h();export{p as default};