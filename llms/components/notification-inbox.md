# NotificationInbox

The notification bell and inbox every app uses. It shows the signed-in user's notifications from every app in their tenant, sent through the shared Novu workflow by `@adhamaa/notify`, and follows the kit theme and colour scheme.

```tsx
import { NotificationInbox } from '@adhamaa/ui-kit/notifications'
```

There is no live example on this page: the inbox needs a Novu environment and a signed-in subscriber.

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
      apps={[
        { key: 'civion', label: 'Subcon Claim' },
        { key: 'civision', label: 'Main Claim' },
      ]}
      onNavigate={(path) => router.push(path)}
    />
  )
}
```

## How it works

- **Tenant:** the inbox sends `{ tenant }` as its Novu context, and Novu shows only notifications triggered with exactly the same context. `@adhamaa/notify` triggers with that context, so a user who belongs to two tenants sees only the current one's.
- **HMAC:** pass `subscriberHash` and `contextHash` once HMAC is on in the Novu environment. Without them, a Novu environment with HMAC on rejects the inbox.
- **Tabs:** with `apps`, the inbox shows an "All" tab, then one tab per app that keeps notifications whose `payload.app` equals the app's `key`. Leave `apps` out for a single list. Rename the first tab with `allTabLabel`.
- **Links:** a notification's `redirect_url` is handed to `onNavigate`. Use the router for paths inside the app, and `window.location.assign` for links to another app.
- **Region:** Novu Cloud US is the default. Set `backendUrl` and `socketUrl` for another region or a self-hosted Novu.

## Props

See the props of `NotificationInbox` on the docs page or in its TypeScript types.

## Styling

The inbox maps Novu's colour variables onto the kit's CSS variables (`--ui-background`, `--ui-primary`, `--ui-radius`…), so it follows `defineTheme()` and dark mode with nothing extra. The mapping is exported as `kitInboxVariables`.

To change one thing, pass Novu `appearance`. It's merged over the kit theme, and its `variables` over `kitInboxVariables`:

```tsx
<NotificationInbox {...props} appearance={{ variables: { colorPrimary: '#b58b2c' } }} />
```

`localization` takes Novu's text overrides, to translate the inbox:

```tsx
<NotificationInbox {...props} allTabLabel="Semua" localization={{ 'inbox.filters.labels.default': 'Peti masuk' }} />
```

### Helpers

| Export | What it is |
| --- | --- |
| `kitInboxVariables` | Novu `appearance.variables` pointing at the kit's CSS variables |
| `inboxTabs(apps, allTabLabel?)` | The Novu `tabs` the inbox builds from `apps`, for apps that render Novu's `Inbox` themselves |
| `NotificationApp` | The type of one `apps` entry: `{ key, label }` |

## Accessibility

Built on Novu's [Inbox](https://docs.novu.co/platform/inbox/overview). The bell is a button with an unread count, and the inbox opens as a popover you can move through and close from the keyboard.

## Related

- **@adhamaa/notify** (in the C-UI-KIT repository): sends the notifications, and signs the subscriber and context on the server.
- **AppShell**: put the bell in `AppShell.Header`.
- **Toast**: for short messages about something the user just did, not for notifications that need to stay.

Web page: https://adhamaa.github.io/C-UI-KIT-docs/?path=/docs/components-notifications-notificationinbox--docs
