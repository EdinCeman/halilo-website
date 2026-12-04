import { copy as fallback, type Copy, type Lang } from '~~/shared/siteContent'

// Re-export the content types so existing imports keep working:
//   import type { Service, Menu } from '~/composables/useSiteContent'
export type { Lang, Service, Step, EventItem, Quote, Menu, Copy } from '~~/shared/siteContent'

type RemoteContent = Partial<Record<Lang, Partial<Copy>>>

/**
 * Site content composable.
 *
 * `fallback` (bundled in shared/siteContent.ts) is the source of truth when
 * Contentful is unreachable or not yet configured — so the site always renders.
 * When Contentful returns content, `hydrate()` layers it on top per locale.
 */
export function useSiteContent() {
  // Language is stored in a cookie so it is known on the server too (no
  // wrong-language flash) and persists across refreshes. Default: Slovenian.
  const activeLang = useCookie<Lang>('halilo-lang', {
    default: () => 'si',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/',
  })
  const remote = useState<RemoteContent | null>('site-content', () => null)

  const t = computed<Copy>(() => {
    const base = fallback[activeLang.value]
    const override = remote.value?.[activeLang.value]
    return override ? { ...base, ...override } : base
  })

  const lang = computed<Lang>(() => activeLang.value)

  function setLang(next: Lang) {
    activeLang.value = next
  }

  function toggleLang() {
    activeLang.value = activeLang.value === 'en' ? 'si' : 'en'
  }

  function hydrate(content: RemoteContent | null | undefined) {
    if (content && (content.en || content.si)) remote.value = content
  }

  return { t, lang, setLang, toggleLang, hydrate }
}
