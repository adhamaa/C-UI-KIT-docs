# AppSwitcher

Import: `import { AppSwitcher } from '@adhamaa/ui-kit'`

The header button that opens the list of InfraCivic apps. The list is the same in every app and is hardcoded in the kit.

```tsx
import { AppSwitcher } from '@adhamaa/ui-kit'
```

```tsx
const Playground = () => <AppSwitcher currentApp="civion" />;
```

## Examples

### In an app's header

`currentApp` highlights the app you're in and opens it in the same tab. The others open in a new tab. `links` replaces the kit's URLs, which point at `infracivic.net`, so pass them from the app's env in any environment on another domain.

```tsx
<AppSwitcher
  currentApp="civion"
  links={{ civision: process.env.NEXT_PUBLIC_MAIN_CLAIM_APP_URL }}
/>
```

### Adding a URL or turning an app on and off

Edit `APP_GROUPS` in `packages/ui-kit/src/components/AppSwitcher/apps.tsx`, then release the kit. `disabled: true` greys an app out and stops it opening. An app with an empty `url` is greyed out too. `links` doesn't turn on an app that's disabled in the kit.

The list doesn't check what the user can access. Each app has to do that itself.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `currentApp` | `'group' \| 'portal' \| 'swifto' \| 'administration' \| 'flowcraft' \| 'athenaeum' \| 'pavion' \| 'civion' \| 'civision' \| 'more'` |  | The app this is rendered in. Its row is highlighted and opens in the same tab. |
| `links` | `Partial<Record<AppSwitcherAppKey, string>>` |  | URLs to use instead of the kit's own, per app, for environments on another domain. An empty or missing one keeps the kit's URL. It doesn't turn on an app the kit has disabled. |
| `icon` | `ReactNode` | `<AppsIcon />` | The trigger button's icon. |
| `aria-label` | `string` | `'Switch app'` | Accessible name of the trigger. |
| `className` | `string` |  | Classes for the trigger button. |
| `contentClassName` | `string` |  | Classes for the panel. |

## Styling

| Selector | Part |
| --- | --- |
| `.kit-button.kit-icon-button` | The trigger (`className` adds to it) |
| `.kit-popover.kit-app-switcher` | The panel (`contentClassName` adds to it) |
| `.kit-app-switcher__group` | A group of apps |
| `.kit-app-switcher__app` | An app's row; `[data-current]` on the current one, `:disabled` when off |
| `.kit-app-switcher__tile` | The logo tile |

The panel uses the app's own font. Logo tiles keep their colours in dark mode.

## Accessibility

The panel is a [Popover](?path=/docs/components-overlays-popover--docs) named after the trigger that holds lists of links. The current app has `aria-current`. Disabled apps are disabled buttons.

| Key | Does |
| --- | --- |
| Enter, Space | On the trigger, opens or closes the panel |
| Tab | Moves through the apps, skipping disabled ones |
| Escape | Closes the panel and returns focus to the trigger |

## Related

- **Popover**: a floating panel of any content.
- **AppShell**: the page layout whose header this sits in.

Web page: https://adhamaa.github.io/C-UI-KIT-docs/?path=/docs/components-navigation-appswitcher--docs
