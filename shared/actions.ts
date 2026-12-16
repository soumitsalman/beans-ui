import type { FeedSnapshot } from '../app/types/discovery'
import type { NewsArticle, NewsStory, NewsSource } from '../app/types/news'

export interface FeedInput {
  home_default?: boolean
  default_tags?: string[]
  trend_country?: string
  categories?: string[]
  q?: string
  tags?: string[]
  source_id?: string
  cursor?: string | null
  from?: string
  source_cursor?: string | null
  seen_ids?: string[]
}

export interface StoryAction {
  story: NewsStory
}

export type ArticleEnrichmentInput = Pick<NewsArticle, 'id' | 'story_id'> & { source_id?: string | null }
export type ArticleEnrichment = Pick<NewsArticle, 'confidence' | 'other_publishers'>

export type StoryEnrichment = Pick<NewsStory, 'confidence' | 'other_publishers'>

export interface SourceAction {
  source: NewsSource
  feed: FeedSnapshot
}
