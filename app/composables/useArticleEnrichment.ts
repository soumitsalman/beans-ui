import { nextTick, onMounted, onScopeDispose, watch, type Ref } from 'vue'
import type { NewsArticle } from '~/types/news'
import type { ArticleEnrichment } from '#shared/actions'

export function useArticleEnrichment(articles: Ref<NewsArticle[]>) {
  const { executeAction } = useBeansActions()
  const requested = new WeakSet<NewsArticle>()
  let _disposed = false
  async function enrich(): Promise<void> {
    if (import.meta.server || _disposed) return
    const pending = articles.value.filter(article => article.id && !requested.has(article))
    pending.forEach(article => requested.add(article))
    await nextTick()
    for (let offset = 0; offset < pending.length; offset += 5) {
      const batch = pending.slice(offset, offset + 5)
      void executeAction<Record<string, ArticleEnrichment>>('article_enrichment', {
        articles: batch.map(article => ({ id: article.id, story_id: article.story_id, source_id: article.source?.id }))
      }).then((result) => {
        if (_disposed) return
        for (const article of batch) {
          if (articles.value.includes(article) && result[article.id]) Object.assign(article, result[article.id])
        }
      }).catch(() => {})
    }
  }
  onMounted(() => {
    void enrich()
    watch(articles, () => {
      void enrich()
    })
  })
  onScopeDispose(() => {
    _disposed = true
  })
}
