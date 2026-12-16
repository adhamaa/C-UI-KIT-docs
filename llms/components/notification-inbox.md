# NotificationInbox

The notification bell every app uses. It shows the signed-in user's notifications from **this app only** in their tenant, sent through the shared Novu workflow by `@adhamaa/notify`. The bell shows the unread count and opens [NotificationList](?path=/story/components-notifications-notificationlist--default) in a popover: Unread and Read tabs, rows grouped under Today and Older, "Mark as read" and "Mark all as read". It follows the kit theme and colour scheme.

```tsx
import { NotificationInbox } from '@adhamaa/ui-kit/notifications'
```

There is no live example on this page: the inbox needs a Novu environment and a signed-in subscriber. The [NotificationList](?path=/story/components-notifications-notificationlist--default) story shows the list it opens.

## Install

The inbox lives in its own entry point, `@adhamaa/ui-kit/notifications`, and needs Novu's React package. Install it only in apps that show the bell:

```bash
yarn add @novu/react
```

Version 3.21 or newer. Without it, importing the entry point fails with a "module not found" error naming `@novu/react`.

## Usage

The browser never sees the Novu secret. The app's own server route reads the session, signs the subscriber and tenant with `@adhamaa/notify`, and returns them. The bell fetches that route and passes the result on:

```ts
// app/api/notifications/subscriber/route.ts
import { notificationContext, signContext, signSubscriber } from '@adhamaa/notify'
import { NextResponse } from 'next/server'
import { auth } from '@/auth'

export async function GET() {
  const session = await auth()
  const subscriberId = session?.user?.user_id // Keycloak preferred_username
  const tenant = session?.user?.tenantUuid
  if (!subscriberId || !tenant) {
    return NextResponse.json({ message: 'Not signed in' }, { status: 401 })
  }

  const secret = process.env.NOVU_SECRET_KEY
  return NextResponse.json(
    secret
      ? {
          subscriberId,
          tenant,
          subscriberHash: signSubscriber(subscriberId, secret),
          contextHash: signContext(notificationContext(tenant), secret),
        }
      : { subscriberId, tenant },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
```

```tsx
'use client'
import { NotificationInbox } from '@adhamaa/ui-kit/notifications'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

export function NotificationBell() {
  const router = useRouter()
  const { data: subscriber } = useQuery({
    queryKey: ['notification-subscriber'],
    queryFn: () =>
      fetch('/api/notifications/subscriber', { cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : null,
      ),
    staleTime: Infinity,
  })

  if (!subscriber) return null

  return (
    <NotificationInbox
      applicationIdentifier={process.env.NEXT_PUBLIC_NOVU_APP_ID!}
      subscriberId={subscriber.subscriberId}
      tenant={subscriber.tenant}
      subscriberHash={subscriber.subscriberHash}
      contextHash={subscriber.contextHash}
      backendUrl={process.env.NEXT_PUBLIC_NOVU_API_URL}
      socketUrl={process.env.NEXT_PUBLIC_NOVU_WS_URL}
      app="civion"
      onNavigate={(path) => router.push(path)}
    />
  )
}
```

## How it works

- **Tenant:** the inbox sends `{ tenant }` as its Novu context, and Novu shows only notifications triggered with exactly the same context. `@adhamaa/notify` triggers with that context, so a user who belongs to two tenants sees only the current one's.
- **HMAC:** pass `subscriberHash` and `contextHash` once HMAC is on in the Novu environment. Without them, a Novu environment with HMAC on rejects the inbox.
- **This app only:** the inbox, its unread count and "Mark all as read" keep only notifications whose `payload.app` equals `app`. The keys are `civion` (subcon claims), `civision` (main claims and works), `swifto` and `user-management`. Pass an array, such as `app={['civion', 'civision']}`, for a portal that shows several apps.
- **Tabs:** Unread lists unread notifications and Read the read ones, newest first, grouped under Today and Older. More load as the list scrolls.
- **Opening a row** marks it read, closes the popover and hands its link to `onNavigate`. "Mark as read" and "Mark all as read" keep the popover open.
- **Live:** new notifications and the unread count update over Novu's websocket, without a reload.
- **Links:** a notification's `redirect_url` is handed to `onNavigate`. Use the router for paths inside the app, and `window.location.assign` for links to another app.
- **Region:** Novu Cloud US is the default. Set `backendUrl` and `socketUrl` for another region or a self-hosted Novu.

## Props

See the props of `NotificationInbox` on the docs page or in its TypeScript types.

## Styling

The bell and list use the kit's CSS variables, so they follow `defineTheme()` and dark mode with nothing extra: `--ui-primary` for the selected tab and the links, `--kit-info` for the unread dot, `--ui-border` for the read dot. Pass `className` for the bell button.

### Exports

| Export | What it is |
| --- | --- |
| `NotificationList` | The list on its own, fed with `NotificationItem`s, for a page such as InfraCivic's notifications |
| `formatNotificationDate(date, now?)` | "March 3" this year, "March 3, 2025" before |
| `splitByDay(items, now?)` | Splits items into Today and Older |
| `decodeEntities(text)` | Undoes the HTML escaping Novu applies to text |

## Accessibility

Built on Novu's React hooks and the kit's `Popover` and `Tabs`. The bell is a button named with the unread count ("Notifications, 3 unread"). The popover closes on Escape and returns focus to the bell, arrow keys move between the tabs, and every row and link is a button.

## Related

- **@adhamaa/notify** (in the C-UI-KIT repository): sends the notifications, and signs the subscriber and context on the server.
- **AppShell**: put the bell in `AppShell.Header`.
- **Toast**: for short messages about something the user just did, not for notifications that need to stay.

Web page: https://adhamaa.github.io/C-UI-KIT-docs/?path=/docs/components-notifications-notificationinbox--docs
