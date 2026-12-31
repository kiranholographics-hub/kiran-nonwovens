import { Link, Navigate, useParams } from 'react-router-dom';

import Seo from '../components/Seo.jsx';
import Media from '../components/Media.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SpecTable, { OrderingTable } from '../components/SpecTable.jsx';
import TabPanel, { RuledList } from '../components/TabPanel.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import StickyQuote from '../components/StickyQuote.jsx';
import ProductCard, { ProductGrid } from '../components/ProductCard.jsx';
import Note from '../components/Note.jsx';
import { useCatalogue } from '../CatalogueContext.jsx';
import { ORDERING, PLANT } from '../data/catalog.js';
import { PARTNER } from '../data/locations.js';
import Faq from '../components/Faq.jsx';
import GuideLinks from '../components/GuideLinks.jsx';
import { guides } from '../data/guides.js';
import { productFaq, plain } from '../data/seo.js';
import { productDetails } from '../data/productDetails.js';

// Free calculators that fit each product area, linked under the buying notes.
const TOOL_LINKS = {
  roll: '[geotextile roll calculator](/guides/geotextile-roll-weight-and-coverage)',
  container: '[rolls per container calculator](/guides/rolls-per-container-nonwoven-felt-india)',
  density: '[GSM, thickness and density calculator](/guides/felt-thickness-vs-gsm)',
  oz: '[GSM to oz/yd² converter](/guides/gsm-to-oz-geotextile-conversion)',
};
const toolsLine = (category) => {
  const keys =
    category === 'geotextile' ? ['roll', 'oz', 'container'] : ['density', 'oz', 'container'];
  const links = keys.map((k) => TOOL_LINKS[k]);
  return `Free tools for working out your order: the ${links[0]}, the ${links[1]} and the ${links[2]}.`;
};
import RichText from '../components/RichText.jsx';
import { SITE, VIDEOS, breadcrumbLd, faqLd } from '../lib.js';
import NotFound from './NotFound.jsx';
import './Products.css';
import './Product.css';

/**
 * Up to GUIDES_PER_PRODUCT guides for each product page, so every guide is
 * linked from a product page as well as linking to one. One product (PP
 * geotextile) is named by most guides, so a guide already shown on an earlier
 * product goes to the next product that names it; a guide's own main product
 * (first in its relatedProducts) comes first.
 */
const GUIDES_PER_PRODUCT = 8;
let guideMap = null;
function guidesByProduct(products) {
  if (guideMap) return guideMap;
  const taken = new Set();
  const map = {};
  for (const p of products) {
    const key = `${p.category}/${p.slug}`;
    map[key] = guides
      .filter((g) => !taken.has(g.slug) && g.relatedProducts?.includes(key))
      .sort((a, b) => a.relatedProducts.indexOf(key) - b.relatedProducts.indexOf(key))
      .slice(0, GUIDES_PER_PRODUCT)
      .map((g) => g.slug);
    map[key].forEach((s) => taken.add(s));
  }
  guideMap = map;
  return map;
}

export default function Product() {
  const { category, slug } = useParams();
  const { products, productBySlug, productsIn, areaName } = useCatalogue();
  const product = productBySlug(slug);

  if (!product) return <NotFound />;

  // A product reached under the wrong business area redirects to its real one,
  // so there is only ever one canonical URL per product.
  if (product.category !== category) {
    return (
      <Navigate to={`/products/${product.category}/${product.slug}`} replace />
    );
  }

  const area = areaName(product.category);
  const details = productDetails(product.slug);

  // Full copy from the company's product-description document. The first
  // paragraph leads the page; the rest reads as the overview below it.
  const paragraphs = product.description?.length
    ? product.description
    : [product.shortDescription];
  const [leadParagraph, ...moreParagraphs] = paragraphs;
  const related = productsIn(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const chips = [
    product.specs?.process,
    product.specs?.width
      ? `Up to ${product.specs.width.split('–').pop().trim()}`
      : null,
    product.specs?.gsmMin != null
      ? `${product.specs.gsmMin}–${product.specs.gsmMax} GSM`
      : null,
  ].filter(Boolean);

  const tabs = [
    {
      id: 'specifications',
      label: 'Specifications',
      content: (
        <>
          <SpecTable
            specs={product.specs}
            gsmConfirmed={product.gsmConfirmed}
            caption={`Specifications for ${product.name}`}
          />
          {product.specNote ? (
            <Note>{product.specNote}</Note>
          ) : null}
          {!product.gsmConfirmed ? (
            <Note>
              This material is made to order across our full{' '}
              {PLANT.gsmLabel} GSM range. Tell us the GSM, thickness, width and
              colour your application needs and we will confirm exact figures
              with your quote.
            </Note>
          ) : null}
        </>
      ),
    },
    {
      id: 'applications',
      label: 'Applications',
      content: <RuledList items={product.applications} />,
    },
    {
      id: 'ordering',
      label: 'Ordering',
      content: (
        <OrderingTable caption={`Ordering terms for ${product.name}`} />
      ),
    },
    // The Downloads tab only exists once there is something to download.
    ...(product.downloads?.length
      ? [
          {
            id: 'downloads',
            label: 'Downloads',
            content: (
              <RuledList
                items={product.downloads.map((d) => (
                  <a key={d.url} href={d.url}>
                    {d.label}
                  </a>
                ))}
              />
            ),
          },
        ]
      : []),
  ];

  // Structured data, built only from what we actually know: the product's own
  // copy and the plant capability. No price, rating or stock is claimed.
  const faqs = productFaq(product);
  const specProps = [
    product.specs?.process && ['Process', product.specs.process],
    product.specs?.gsmMin != null && [
      'GSM range',
      `${product.specs.gsmMin}–${product.specs.gsmMax}`,
    ],
    product.specs?.width && ['Roll width', product.specs.width],
    ['Roll length', ORDERING.rollLength],
    product.specs?.fibre && [
      'Fibre',
      [].concat(product.specs.fibre).join(', '),
    ],
  ].filter(Boolean);
  const trail = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: `/products/${product.category}`, label: area },
    { label: product.name },
  ];
  const buyerGuides = guidesByProduct(products)[`${product.category}/${product.slug}`] || [];
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    category: area,
    url: `${SITE.url}/products/${product.category}/${product.slug}`,
    brand: { '@type': 'Brand', name: SITE.name },
    manufacturer: { '@type': 'Organization', name: PARTNER.name },
    ...(product.images?.[0] ? { image: `${SITE.url}${product.images[0]}` } : {}),
    additionalProperty: specProps.map(([name, value]) => ({
      '@type': 'PropertyValue',
      name,
      value,
    })),
  };
  const jsonLd = [
    productLd,
    breadcrumbLd(trail),
    faqLd(faqs.map((f) => ({ q: f.q, a: plain(f.a) }))),
  ];

  return (
    <>
      <Seo
        title={product.seo?.title || product.name}
        description={product.seo?.metaDescription || product.shortDescription}
        path={`/products/${product.category}/${product.slug}`}
        jsonLd={jsonLd}
      />

      <PageHero
        trail={trail}
        kicker={area}
        title={product.name}
        lead={leadParagraph}
        video={VIDEOS.product}
        variant={2}
      >
        <a href="#enquiry" className="btn btn--light">
          Get quote
        </a>
        <Link to="/contact#enquiry" className="btn btn--ghost-light">
          Request a sample
        </Link>
      </PageHero>

      <section className="block product__main">
        <div className="wrap">
          <div className="product__grid">
            <Media
              className="product__image"
              src={product.images?.[0]}
              priority
              alt={`${product.name} — nonwoven roll by Kiran Nonwovens`}
              variant={2}
              label={`${product.name} photography — pending`}
            />

            <div>
              <p className="product__made">
                Produced at our manufacturing partner&apos;s plant,{' '}
                <Link to="/manufacturing">{PARTNER.name}</Link>, Phagi, Jaipur.
                You can ask for a sample before a bulk order.
              </p>
              <ul className="product__chips" aria-label="Key figures">
                {chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>

              <h2 className="sr-only">Product details</h2>
              <TabPanel tabs={tabs} deepLink />
            </div>
          </div>
        </div>
      </section>

      {moreParagraphs.length ? (
        <section className="block product__overview">
          <div className="wrap">
            <div className="narrow">
              <p className="eyebrow">Overview</p>
              <h2>About {product.name}</h2>
              {moreParagraphs.map((text) => (
                <p key={text.slice(0, 32)}>{text}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {details ? (
        <section className="block product__choose">
          <div className="wrap">
            <div className="narrow">
              <p className="eyebrow">Buying notes</p>
              <h2>{details.h}</h2>
              {details.p.map((text) => (
                <p key={text.slice(0, 32)}>
                  <RichText text={text} />
                </p>
              ))}
            </div>
            {details.table ? (
              <div className="product__choose-table">
                <table>
                  <thead>
                    <tr>
                      {details.table.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {details.table.rows.map((row) => (
                      <tr key={row[0]}>
                        {details.table.head.map((_, i) =>
                          i === 0 ? (
                            <th key={i} scope="row">
                              {row[0]}
                            </th>
                          ) : (
                            <td key={i}>
                              <RichText text={row[i] || '—'} />
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <div className="narrow">
              <h3>What to tell us when you ask for a quote</h3>
              <ul className="product__choose-list">
                {details.specify.map((item) => (
                  <li key={item.slice(0, 32)}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
              <p className="product__tools">
                <RichText text={toolsLine(product.category)} />
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section className={`block${moreParagraphs.length ? ' block--sand' : ''}`}>
        <div className="wrap">
          <h2>{product.featuresLabel || 'Features'}</h2>
          <RuledList items={product.features} />
        </div>
      </section>

      {buyerGuides.length ? (
        <section className="block">
          <div className="wrap">
            <p className="eyebrow">Buyer guides</p>
            <h2>Guides for {product.name}</h2>
            <GuideLinks slugs={buyerGuides} />
          </div>
        </section>
      ) : null}

      <section className="block">
        <div className="wrap">
          <Faq
            items={faqs}
            title={`${product.name}: common questions`}
            id="product-faq"
          />
        </div>
      </section>

      <section
        className={`block${moreParagraphs.length ? '' : ' block--sand'}`}
        id="enquiry"
      >
        <div className="wrap">
          <div className="narrow">
            <p className="eyebrow">Enquiry</p>
            <h2>Request a quote for {product.name}</h2>
            <EnquiryForm
              product={product.name}
              source={`/products/${product.category}/${product.slug}`}
            />
          </div>
        </div>
      </section>

      {related.length ? (
        <section className={`block${moreParagraphs.length ? ' block--sand' : ''}`}>
          <div className="wrap">
            <div className="section-head">
              <h2>More in {area}</h2>
              <Link to={`/products/${product.category}`} className="section-link">
                All {area} products
              </Link>
            </div>
            <div className="product__related">
              <ProductGrid>
                {related.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 90}>
                    <ProductCard product={p} variant={(i % 2) + 1} />
                  </Reveal>
                ))}
              </ProductGrid>
            </div>
          </div>
        </section>
      ) : null}

      <StickyQuote productName={product.name} />
    </>
  );
}
