export interface NewsCategory {
  slug: string
  label: string
  description: string
  category_values: string[]
}

export const CATEGORY_GROUPS: NewsCategory[] = [
  {
    slug: 'tech-and-innovation',
    label: 'Tech & Innovation',
    description: 'AI, software, cybersecurity, chips, robotics, and consumer devices.',
    category_values: [
      'artificial_intelligence',
      'software_and_data_engineering',
      'computing_infrastructure_and_hardware',
      'cybersecurity_and_privacy',
      'consumer_electronics_and_robotics'
    ]
  },
  {
    slug: 'business-and-markets',
    label: 'Business & Markets',
    description: 'Economics, accounting, finance, companies, marketing, and employment.',
    category_values: [
      'economics_accounting_and_finance',
      'business_marketing_and_employment'
    ]
  },
  {
    slug: 'science-and-health',
    label: 'Science & Health',
    description: 'Health, biology, biotechnology, physical sciences, and mathematics.',
    category_values: [
      'health_and_wellness',
      'biology_and_biotechnology',
      'physical_sciences_and_mathematics'
    ]
  },
  {
    slug: 'climate-and-energy',
    label: 'Climate & Energy',
    description: 'Climate, Earth and space systems, environment, and agriculture.',
    category_values: [
      'earth_space_climate_and_environment',
      'agriculture_and_food_production'
    ]
  },
  {
    slug: 'world-and-politics',
    label: 'World & Politics',
    description: 'Government, politics, law, public safety, education, and global affairs.',
    category_values: [
      'politics_and_global_affairs',
      'law_crime_and_public_safety',
      'education_and_humanities'
    ]
  },
  {
    slug: 'culture-and-lifestyle',
    label: 'Culture & Lifestyle',
    description: 'Arts, media, sports, food and travel, fashion, home, family, and society.',
    category_values: [
      'civil_rights_migration_and_society',
      'sports_and_recreation',
      'arts_culture_media_and_entertainment',
      'food_dining_and_travel',
      'fashion_beauty_and_consumer_affairs',
      'home_family_and_pets'
    ]
  },
  {
    slug: 'industry-and-infrastructure',
    label: 'Industry & Infrastructure',
    description: 'Manufacturing, transport, logistics, housing, and construction.',
    category_values: [
      'industry_and_manufacturing',
      'transportation_and_logistics',
      'construction_housing_and_real_estate'
    ]
  }
]

export function findCategory(slug: string): NewsCategory | undefined {
  return CATEGORY_GROUPS.find(category => category.slug === slug)
}
