import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ClipboardList, FileText } from "lucide-react";
import { InquiryBand, PageHero, SectionHeading } from "@/components/ui";
import { productCatalog } from "@/lib/product-catalog";
import { localePath } from "@/lib/i18n/config";
import { getProductDocumentId, productDocuments } from "@/lib/product-documents";
import { createPageMetadata } from "@/lib/seo";
import {
  articleBreadcrumbSchema,
  articleStructuredData,
  getTechnicalArticle,
  technicalArticles,
} from "@/lib/technical-articles";

const localizedWovenProductPages = [
  { locale: "fr", lang: "fr", label: "Fiche produit : tissu de fibre de carbone", shortLabel: "FR" },
  { locale: "es", lang: "es", label: "Ficha de producto: tejido de fibra de carbono", shortLabel: "ES" },
  { locale: "pt-br", lang: "pt-BR", label: "Página do produto: tecido de fibra de carbono", shortLabel: "PT-BR" },
] as const;

type TechnicalArticleProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return technicalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: TechnicalArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getTechnicalArticle(slug);

  if (!article) {
    return { title: "Technical Article Not Found" };
  }

  return createPageMetadata({
    title: article.title,
    description: article.description,
    path: `/technical-center/${article.slug}`,
    image: article.image,
    keywords: [
      "carbon fiber technical guide",
      "carbon fiber material comparison",
      "carbon fiber selection guide",
      article.title,
    ],
  });
}

export default async function TechnicalArticlePage({ params }: TechnicalArticleProps) {
  const { slug } = await params;
  const article = getTechnicalArticle(slug);

  if (!article) notFound();

  const recommendedProducts = article.recommendedProducts
    .map((productSlug) => productCatalog.find((product) => product.slug === productSlug))
    .filter((product) => product !== undefined);
  const downloadableDocuments = article.recommendedProducts
    .flatMap((productSlug) =>
      productDocuments.filter((document) => document.productSlug === productSlug),
    )
    .filter((document) => article.sources?.some((source) => source.url.endsWith(document.href)))
    .filter(
      (document, index, documents) =>
        documents.findIndex((candidate) => candidate.href === document.href) === index,
    );
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <PageHero
        index="Technical guide"
        eyebrow="Technical Center"
        title={article.title}
        copy={article.quickAnswer}
        image={article.image}
        visualLabel={`${article.title} technical guide image`}
      />

      <section className="section">
        <div className="site-shell article-layout">
          <aside className="product-anchor-rail">
            <strong>Article sections</strong>
            <a href="#definition">Definition</a>
            <a href="#comparison">Comparison table</a>
            <a href="#selection">Selection advice</a>
            <a href="#applications">Applications</a>
            <a href="#specifications">Specifications</a>
            {downloadableDocuments.length > 0 ? <a href="#documents">Documents</a> : null}
            <a href="#rfq">RFQ information</a>
            <a href="#faq">FAQ</a>
            {article.sources ? <a href="#sources">Sources</a> : null}
          </aside>

          <div className="article-content-stack">
            <section className="product-detail-card quick-answer-card">
              <div>
                <div className="eyebrow">Quick Answer</div>
                <h2>{article.title} in one minute.</h2>
                <p>{article.quickAnswer}</p>
                {article.reviewedAt ? (
                  <p className="article-review-date">Technical review: {article.reviewedAt}</p>
                ) : null}
              </div>
            </section>

            {article.slug === "3k-200gsm-carbon-fiber-fabric-selection-rfq-guide" ? (
              <section className="product-detail-card" id="localized-product-pages">
                <h2 className="mb-2 text-xl font-bold leading-snug">Woven fabric product pages by language</h2>
                <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                  This guide is in English. The localized product pages include the woven-fabric quotation form.
                </p>
                <nav aria-label="Localized woven fabric product pages">
                  <ul className="article-source-list">
                    {localizedWovenProductPages.map(({ locale, lang, label, shortLabel }) => (
                      <li key={locale}>
                        <Link href={localePath("/products/carbon-fiber-woven-fabric", locale)} lang={lang}>
                          <strong>{label}</strong>
                          <span>{shortLabel}</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </section>
            ) : null}

            <section className="product-detail-card" id="definition">
              <SectionHeading eyebrow="Definition" title="What the terms mean." />
              <p className="article-lede">{article.definition}</p>
            </section>

            <section className="product-detail-card" id="comparison">
              <SectionHeading eyebrow="Comparison table" title="Key differences for material selection." />
              <div className="table-wrap">
                <table className="technical-table">
                  <thead>
                    <tr>
                      {article.comparison.columns.map((column) => (
                        <th key={column}>{column}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.comparison.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, index) => (
                          <td key={`${cell}-${index}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="product-detail-card" id="selection">
              <SectionHeading eyebrow="Selection advice" title="How engineers and buyers should choose." />
              <div className="choice-grid">
                {article.selectionAdvice.map((item, index) => (
                  <article key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="product-detail-card" id="applications">
              <SectionHeading eyebrow="Common applications" title="Where this comparison matters." />
              <div className="product-application-grid">
                {article.applications.map((item) => (
                  <div key={item}>
                    <ClipboardList size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="product-detail-card" id="specifications">
              <SectionHeading eyebrow="Common specifications" title="Typical values to confirm." />
              <div className="table-wrap">
                <table className="technical-table">
                  <thead>
                    <tr>
                      <th>Specification</th>
                      <th>Typical options</th>
                    </tr>
                  </thead>
                  <tbody>
                    {article.specifications.map((row) => (
                      <tr key={row.join("|")}>
                        <td>{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {downloadableDocuments.length > 0 ? (
              <section className="product-detail-card" id="documents">
                <SectionHeading
                  eyebrow="Verified product documents"
                  title="Download the references used in this guide."
                  copy="These English PDFs are tied to the listed product scope. Confirm the final order specification and required batch documents in the RFQ."
                />
                <div className="tds-download-list">
                  {downloadableDocuments.map((document) => (
                    <a
                      className="tds-download-card"
                      data-analytics-event="tds_download"
                      data-product-slug={document.productSlug}
                      data-document-title={document.title}
                      data-document-type={document.type}
                      data-document-id={getProductDocumentId(document)}
                      download
                      href={document.href}
                      key={document.href}
                    >
                      <FileText size={23} />
                      <span>
                        <strong>Download {document.type}</strong>
                        <small>{document.title}</small>
                        <small>{document.revision} · {document.language} · {document.fileSize}</small>
                      </span>
                      <ArrowRight size={18} />
                    </a>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="product-detail-card">
              <div className="section-title-row">
                <div>
                  <div className="eyebrow">Recommended products</div>
                  <h2>Product pages to compare next.</h2>
                </div>
                <Link href="/products" className="text-link">
                  Product center <ArrowRight size={17} />
                </Link>
              </div>
              <div className="related-product-grid">
                {recommendedProducts.map((product) => (
                  <Link href={`/products/${product.slug}`} key={product.slug}>
                    <Image
                      src={product.image}
                      alt={product.visualLabel}
                      fill
                      sizes="(max-width: 760px) 50vw, 14vw"
                    />
                    <span>{product.name}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="product-detail-card" id="rfq">
              <SectionHeading
                eyebrow="RFQ information"
                title="Details needed before quotation."
                copy="Clear RFQ information helps avoid wrong material selection and repeated emails."
              />
              <div className="rfq-required-grid">
                {article.rfqInformation.map((item) => (
                  <div key={item}>
                    <ClipboardList size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="product-detail-card product-faq-section" id="faq">
              <SectionHeading eyebrow="FAQ" title="Common technical questions." />
              <div className="product-faq-grid">
                {article.faqs.map((faq) => (
                  <article key={faq.question}>
                    <h2>{faq.question}</h2>
                    <p>{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>

            {article.sources ? (
              <section className="product-detail-card" id="sources">
                <SectionHeading
                  eyebrow="Primary references"
                  title="Sources reviewed for this guide."
                  copy="These references support the general process guidance. Final material approval must use the selected product, resin and process documentation."
                />
                <ul className="article-source-list">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} rel="noreferrer">
                        <strong>{source.title}</strong>
                        <span>{source.publisher}</span>
                        <ArrowRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </section>

      <InquiryBand
        product={article.slug === "3k-200gsm-carbon-fiber-fabric-selection-rfq-guide" ? "Woven Carbon Fiber Fabric" : undefined}
        message={article.slug === "3k-200gsm-carbon-fiber-fabric-selection-rfq-guide" ? "Please quote FRPH-WCF-3K200-T (3K, 200 g/m² twill dry carbon fabric). My target width, roll length, quantity and end use are below." : undefined}
        cta={article.slug === "300gsm-vs-600gsm-biaxial-carbon-ncf" ? {
          href: "/products/carbon-fiber-multiaxial-ncf-fabric#ncf-rfq-form",
          label: "Request a quote for carbon NCF",
          copy: "Share your fiber directions, areal weight, roll width, resin process and quantity in the carbon NCF quote form.",
        } : undefined}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleStructuredData(article),
            articleBreadcrumbSchema(article),
            faqSchema,
          ]),
        }}
      />
    </>
  );
}
