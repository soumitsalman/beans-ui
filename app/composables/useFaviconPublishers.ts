import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import type { NewsPublisher } from '~/types/news'
import { configuredSourceFavicon } from '~/utils/source'

export function useFaviconPublishers(publishers: MaybeRefOrGetter<NewsPublisher[] | undefined>) {
  const _failed_favicons = ref(new Set<string>())

  watch(() => toValue(publishers), () => {
    _failed_favicons.value = new Set()
  })

  const favicon_publishers = computed(() => (toValue(publishers) ?? []).filter((publisher) => {
    const favicon = configuredSourceFavicon(publisher)
    return Boolean(favicon && !_failed_favicons.value.has(favicon))
  }))

  function hideFavicon(favicon?: string): void {
    if (!favicon || _failed_favicons.value.has(favicon)) return
    const next_favicons = new Set(_failed_favicons.value)
    next_favicons.add(favicon)
    _failed_favicons.value = next_favicons
  }

  return { favicon_publishers, hideFavicon }
}
