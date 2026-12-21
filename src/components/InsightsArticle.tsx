import WebflowScripts from '@/components/WebflowScripts'
import type { ReactNode } from 'react'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import PageCta from '@/components/PageCta'
import FaqAccordion from '@/components/FaqAccordion'
import SiteChrome from '@/components/SiteChrome'
import InnerButton from '@/components/InnerButton'
import InsightsTagIcon from '@/components/InsightsTagIcon'
import { articleSchema, breadcrumbList, faqPage, personAndy } from '@/lib/schema'
import type { InsightArticle } from '@/lib/insights'
import { relatedInsights, relatedQuestionLabel } from '@/lib/insights-related'
import { ANDY_INSIGHTS_BIO } from '@/lib/andy-bio'
import { ANDY, SITE } from '@/lib/site'
import '@/app/how-it-works-headings.css'

export default function InsightsArticle({
  article,
  children,
}: {
  article: InsightArticle
  children: ReactNode
}) {
  const url = `${SITE}/insights/${article.slug}`
  const related = relatedInsights(article)
  const ogImage = article.ogImage
    ? article.ogImage.startsWith('http')
      ? article.ogImage
      : `${SITE}${article.ogImage}`
    : undefined

  return (
    <>
      <JsonLd
        data={articleSchema({
          url,
          headline: article.h1,
          description: article.description,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          image: ogImage,
        })}
      />
      <JsonLd
        data={breadcrumbList([
          { name: 'Home', url: SITE },
          { name: 'Insights', url: `${SITE}/insights` },
          { name: article.h1, url },
        ])}
      />
      <JsonLd data={faqPage(url, article.faqs)} />
      <JsonLd data={personAndy()} />
      <SiteChrome current="insights">
        <PageHero
          tagline={article.tag}
          title={article.h1}
          description={
            <>
              {article.answer}
              <span className="insights-last-reviewed">Last reviewed {article.dateModified}</span>
            </>
          }
          taglineIcon={<InsightsTagIcon slug={article.slug} />}
          wide
          motion={false}
          timeline={null}
        />

        <section className="section_content7 insights-article">
          <div className="padding-global">
            <div className="container-large">
              <div className="padding-section-large">
                <div className="content7_component">
                  <div className="max-width-large align-center">
                    <div className="content7_content-wrapper">
                      <div className="text-rich-text w-richtext">
                        {article.takeaways && article.takeaways.length > 0 ? (
                          <div
                            className="features-typography-card insights-callout insights-takeaways"
                            aria-label="Key takeaways"
                          >
                            <div className="features-typography-card-single">
                              <div className="text-style-tagline">Key takeaways</div>
                              <ul className="insights-takeaways-list">
                                {article.takeaways.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Top-Left.svg" loading="lazy" alt="" className="features-typography-card-shape top-left" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Top-Right.svg" loading="lazy" alt="" className="features-typography-card-shape top-right" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Bottom-Left.svg" loading="lazy" alt="" className="features-typography-card-shape bottom-left" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Bottom-Right.svg" loading="lazy" alt="" className="features-card-shape-bottom-right" />
                          </div>
                        ) : null}
                        {children}
                        {article.pullQuote ? (
                          <blockquote className="insights-pull-quote">{article.pullQuote}</blockquote>
                        ) : null}
                        {article.figures?.map((fig) => (
                          <figure key={fig.src} className="insights-figure">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={fig.src}
                              alt={fig.alt}
                              width={fig.width}
                              height={fig.height}
                              loading="lazy"
                            />
                            <figcaption>{fig.caption}</figcaption>
                          </figure>
                        ))}
                        {article.workedExample ? (
                          <div className="features-typography-card insights-callout insights-worked-example">
                            <div className="features-typography-card-single">
                              <h3>{article.workedExample.title}</h3>
                              <ol>
                                {article.workedExample.rows.map((row) => (
                                  <li key={row}>{row}</li>
                                ))}
                              </ol>
                              <p>{article.workedExample.note}</p>
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Top-Left.svg" loading="lazy" alt="" className="features-typography-card-shape top-left" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Top-Right.svg" loading="lazy" alt="" className="features-typography-card-shape top-right" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Bottom-Left.svg" loading="lazy" alt="" className="features-typography-card-shape bottom-left" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/Features-Card-Shape-Bottom-Right.svg" loading="lazy" alt="" className="features-card-shape-bottom-right" />
                          </div>
                        ) : null}
                        {article.sources && article.sources.length > 0 ? (
                          <div className="insights-sources">
                            <h2>Sources and method</h2>
                            <ul>
                              {article.sources.map((src) => (
                                <li key={src.url}>
                                  <a href={src.url} rel="noopener noreferrer" target="_blank">
                                    {src.label}
                                  </a>
                                  {src.note ? `. ${src.note}` : null}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                        <div className="features-typography-card insights-callout">
                          <div className="features-typography-card-single">
                            <div className="text-style-tagline">Carry cost calculator</div>
                            <p>
                              {article.ctaLead ??
                                'Put your loan, rate, and monthly burn on the calculator.'}{' '}
                              <a
                                href="/carry-cost-calculator"
                                data-cta={`Insights CTA - ${article.slug}`}
                              >
                                Run the carry cost calculator
                              </a>
                              .
                            </p>
                            <div className="features-button-wrapper">
                              <div className="primary-button-wrapper">
                                <InnerButton
                                  href="/carry-cost-calculator"
                                  label="Carry Cost Calc"
                                  cta={`Insights CTA - ${article.slug}`}
                                />
                              </div>
                            </div>
                          </div>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/Features-Card-Shape-Top-Left.svg" loading="lazy" alt="" className="features-typography-card-shape top-left" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/Features-Card-Shape-Top-Right.svg" loading="lazy" alt="" className="features-typography-card-shape top-right" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/Features-Card-Shape-Bottom-Left.svg" loading="lazy" alt="" className="features-typography-card-shape bottom-left" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/Features-Card-Shape-Bottom-Right.svg" loading="lazy" alt="" className="features-card-shape-bottom-right" />
                        </div>
                      </div>

                      {/* End of body — before related / FAQ */}
                      <div className="insights-author-in-body">
                        <a href="/about" className="testimonial-author-wrapper insights-author-footer-link">
                          <div className="testimonial-author-image-wrap">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/images/founder/andy-miami-square.webp"
                              alt={`${ANDY.name}, ${ANDY.jobTitle} of wowdesign`}
                              className="testimonial-author-image"
                              width={64}
                              height={64}
                            />
                          </div>
                          <div className="testimonial-author-name-bio-wrapper">
                            <div className="testimonial-author-name">{ANDY.name}</div>
                            <div className="testimonial-author-bio">Founder, wowdesign</div>
                            <p className="insights-author-bio-text">{ANDY_INSIGHTS_BIO}</p>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="section insights-related" aria-label="Related questions">
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-section-large">
                  <div className="max-width-large align-center">
                    <h2 className="insights-related-heading">Related questions</h2>
                    <ul className="insights-related-list">
                      {related.map((item) => (
                        <li key={item.slug}>
                          <a href={`/insights/${item.slug}`}>
                            <span className="insights-related-tag">{item.tag}</span>
                            <span className="insights-related-q">{relatedQuestionLabel(item)}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <FaqAccordion items={article.faqs} />

        <PageCta
          ctaData={`Insights CTA - ${article.slug}`}
          lead={article.ctaLead}
          title={article.ctaTitle}
        />
      </SiteChrome>
      <WebflowScripts motion={false} />
    </>
  )
}
