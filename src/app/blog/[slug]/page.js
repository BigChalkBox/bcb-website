import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import BlogArticle from '../../../components/blog/BlogArticle'
import { getArticleBySlug, getAllSlugs, getRelatedArticles } from '../articles'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
    return getAllSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
    const { slug } = await params
    const article = getArticleBySlug(slug)
    if (!article) return {}

    // metaTitle/metaDescription: SERP-length overrides; the on-page H1 keeps article.title
    const metaTitle = article.metaTitle || article.title
    const metaDescription = article.metaDescription || article.description

    return {
        title: article.metaTitle ? { absolute: article.metaTitle } : article.title,
        description: metaDescription,
        alternates: {
            canonical: `https://bigchalkbox.com/blog/${article.slug}`,
        },
        openGraph: {
            images: OG_IMAGES,
            title: metaTitle,
            description: metaDescription,
            url: `https://bigchalkbox.com/blog/${article.slug}`,
            type: 'article',
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authors: article.author ? [article.author.name] : ['BCBX Innovations Private Limited'],
            tags: article.tags,
        },
        twitter: {
            card: 'summary_large_image',
            images: TWITTER_IMAGES,
            title: metaTitle,
            description: metaDescription,
        },
    }
}

export default async function BlogArticlePage({ params }) {
    const { slug } = await params
    const article = getArticleBySlug(slug)

    if (!article) {
        notFound()
    }

    // Speakable — tells AI crawlers, voice assistants, and answer engines
    // exactly which CSS regions contain the highest-value, citable content.
    // h1 = article title; .hero-answer-text = the direct factual answer.
    const speakableSpec = {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.hero-answer-text'],
    }

    // HowTo schema — generated automatically for Tutorial-category articles.
    // Each section maps to a HowToStep, enabling rich results in Google,
    // Siri, Google Assistant, and AI answer engines for procedural queries.
    const howToSchema =
        article.category === 'Tutorial' && article.sections && article.sections.length > 0
            ? {
                  '@type': 'HowTo',
                  name: article.title,
                  description: article.description,
                  totalTime: article.readTime ? `PT${parseInt(article.readTime)}M` : undefined,
                  step: article.sections.filter((section) => section.heading).map((section, index) => ({
                      '@type': 'HowToStep',
                      position: index + 1,
                      name: section.heading,
                      text: section.content,
                      url: `https://bigchalkbox.com/blog/${article.slug}#step-${index + 1}`,
                  })),
              }
            : null

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: article.title,
                description: article.description,
                datePublished: article.publishedAt,
                dateModified: article.updatedAt,
                url: `https://bigchalkbox.com/blog/${article.slug}`,
                // speakable — points AI engines at .hero-answer-text for citation
                speakable: speakableSpec,
                // abstract maps heroAnswer — the direct, AI-citable factual summary
                abstract: article.heroAnswer,
                author: article.author && article.author.type === 'Organization' ? {
                    '@type': 'Organization',
                    name: article.author.name,
                    url: 'https://bigchalkbox.com',
                } : article.author ? {
                    '@type': 'Person',
                    name: article.author.name,
                    jobTitle: article.author.credentials,
                    url: 'https://bigchalkbox.com/about'
                } : {
                    '@type': 'Organization',
                    name: 'BCBX Innovations Private Limited',
                    url: 'https://bigchalkbox.com',
                },
                publisher: {
                    '@type': 'Organization',
                    '@id': 'https://bigchalkbox.com/#organization',
                    name: 'BCBX Innovations Private Limited',
                    url: 'https://bigchalkbox.com',
                    logo: {
                        '@type': 'ImageObject',
                        url: 'https://bigchalkbox.com/logo/logo.png',
                    },
                },
                mainEntityOfPage: {
                    '@type': 'WebPage',
                    '@id': `https://bigchalkbox.com/blog/${article.slug}`,
                },
                keywords: article.tags.join(', '),
                articleSection: article.category,
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: 'https://bigchalkbox.com',
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Blog',
                        item: 'https://bigchalkbox.com/blog',
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: article.title,
                        item: `https://bigchalkbox.com/blog/${article.slug}`,
                    },
                ],
            },
            // FAQPage — inline Q&A for rich result eligibility and AI answer extraction
            ...(article.faqItems && article.faqItems.length > 0
                ? [
                      {
                          '@type': 'FAQPage',
                          mainEntity: article.faqItems.map(faq => ({
                              '@type': 'Question',
                              name: faq.question,
                              acceptedAnswer: {
                                  '@type': 'Answer',
                                  text: faq.answer,
                              },
                          })),
                      },
                  ]
                : []),
            // HowTo — conditional on Tutorial category
            ...(howToSchema ? [howToSchema] : []),
        ],
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <BlogArticle article={article} relatedArticles={getRelatedArticles(article)} />
        </>
    )
}
