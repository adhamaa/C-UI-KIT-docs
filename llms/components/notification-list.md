# NotificationList

Import: `import { NotificationList } from '@adhamaa/ui-kit/notifications'`

The notification list every app shows: Unread and Read tabs, rows grouped under Today and Older, "Mark as read" per unread row and "Mark all as read". It only draws. [NotificationInbox](?path=/docs/components-notifications-notificationinbox--docs) connects it to Novu and puts it in the bell's popover. Use the list on its own for a full page, such as InfraCivic's notifications page, and feed it from anywhere.

```tsx
import { NotificationList } from '@adhamaa/ui-kit/notifications'
```

```tsx
const Default = () => <Demo initial={sample} />;
```

## Usage

The list is controlled: you hold the tab and pass the rows for that tab, newest first. Each handler you pass turns on its control. Leave out `onMarkRead` and rows have no "Mark as read".

```tsx
import {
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
```

A row is a `NotificationItem`:

```ts
type NotificationItem = {
  id: string
  title: string
  body?: string
  createdAt: string // ISO timestamp
  unread: boolean
  link?: string // passed back to onOpen
}
```

### Empty

With no rows, the tab says "No unread notifications" or "No read notifications".

```tsx
const Empty = () => <Demo initial={[]} />;
```

## How it works

- **Groups:** rows from today (local time) go under Today, the rest under Older. Rows keep the order you pass.
- **Dates:** "March 3" this year, "March 3, 2025" in earlier years. Pass `now` to fix the reference time in tests and stories.
- **Mark all as read** shows only in the Unread tab, and only when it has rows.
- **Load more:** with `hasMore`, `onLoadMore` runs when the end of the list scrolls into view. Without IntersectionObserver it shows a "Load more" button instead.
- **Text:** titles and bodies are shown as text, never as HTML. HTML entities such as `&amp;` are decoded first, so Novu's escaped text reads normally.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tab` (required) | `'unread' \| 'read'` | | The selected tab |
| `onTabChange` (required) | `(tab) => void` | | Called when the user picks a tab |
| `items` (required) | `readonly NotificationItem[]` | | Rows of the current tab, newest first |
| `onOpen` | `(item) => void` | | Called when a row is clicked |
| `onMarkRead` | `(item) => void` | | Shows "Mark as read" on unread rows |
| `onMarkAllRead` | `() => void` | | Shows "Mark all as read" in the Unread tab when it has rows |
| `loading` | `boolean` | `false` | Shows a loading state instead of the empty message |
| `hasMore` | `boolean` | `false` | More rows can be loaded |
| `onLoadMore` | `() => void` | | Loads the next page |
| `heading` | `ReactNode` | `'Notifications'` | The heading above the tabs |
| `now` | `Date` | now | Reference time for Today/Older and the date format |
| `className` | `string` | | Class for the root element |

## Styling

The list uses the kit's CSS variables, so it follows `defineTheme()` and dark mode: `--ui-primary` for the selected tab and the links, `--kit-info` for the unread dot and `--ui-border` for the read dot. Its classes start with `kit-notifications` (the list) and `kit-notification` (a row).

## Accessibility

The tabs are the kit's `Tabs`, labelled "Notification status", and arrow keys move between them. Today and Older are headings that label their groups. Each row is a button, and "Mark as read" is a separate button beside it.

## Related

- **NotificationInbox**: the bell that wraps this list and connects it to Novu.
- **Tabs** and **Popover**: what the list and the bell are built from.

Web page: https://adhamaa.github.io/C-UI-KIT-docs/?path=/docs/components-notifications-notificationlist--docs
