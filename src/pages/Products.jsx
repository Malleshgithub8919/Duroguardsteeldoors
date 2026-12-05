import { useState } from 'react';
import { Search } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import { products } from '../data/products.js';
import { siteInfo } from '../data/site.js';
import usePageMetadata from '../hooks/usePageMetadata.js';
import { filterProducts, getProductCategories } from '../utils/filterProducts.js';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const categories = getProductCategories(products);
  const filteredProducts = filterProducts(
    products,
    searchQuery,
    selectedCategory,
  );

  usePageMetadata(
    'Products | DuroGuard Steel Doors',
    'Browse approved DuroGuard Steel Doors product information and contact us with an enquiry.',
  );

  return (
    <>
      <header className="catalogue-hero">
        <img
          alt=""
          aria-hidden="true"
          className="catalogue-hero__image"
          decoding="async"
          height={768}
          src="/images/banners/products-hero-banner.png"
          width={1638}
        />
        <Container className="catalogue-hero__content">
          <p className="eyebrow catalogue-hero__eyebrow">
            DuroGuard Steel Doors
          </p>
          <h1 className="catalogue-hero__title">Our Products</h1>
          <p className="catalogue-hero__description">
            Browse our steel door designs or contact us directly for product enquiries.
          </p>
        </Container>
      </header>

      <section aria-label="Product catalogue" className="catalogue-section">
        <Container>
          <form
            aria-label="Search and filter products"
            className="catalogue-filters"
            onSubmit={(event) => event.preventDefault()}
            role="search"
          >
            <label className="catalogue-filter" htmlFor="product-search">
              <span className="catalogue-filter__label">Search products</span>
              <span className="catalogue-filter__search-control">
                <Search aria-hidden="true" size={18} />
                <input
                  autoComplete="off"
                  className="catalogue-filter__input"
                  id="product-search"
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search by name or details"
                  type="search"
                  value={searchQuery}
                />
              </span>
            </label>

            <label className="catalogue-filter" htmlFor="product-category">
              <span className="catalogue-filter__label">Category</span>
              <select
                className="catalogue-filter__input"
                disabled={categories.length === 0}
                id="product-category"
                onChange={(event) => setSelectedCategory(event.target.value)}
                value={selectedCategory}
              >
                {categories.length === 0 ? (
                  <option value="">No approved categories available</option>
                ) : (
                  <>
                    <option value="">All categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </label>
          </form>

          {products.length === 0 ? (
            <div className="catalogue-state" role="status">
              <p className="eyebrow">Catalogue information pending</p>
              <h2>No approved product listings yet</h2>
              <p>
                Product names, categories, details, and original photographs
                will appear here once they are supplied and approved.
              </p>
              <div className="catalogue-state__actions">
                <Button href={siteInfo.phoneHref}>Call for an Enquiry</Button>
                <Button
                  href={siteInfo.whatsappHref}
                  rel="noreferrer"
                  target="_blank"
                  variant="secondary"
                >
                  <WhatsAppIcon aria-hidden="true" size={17} />
                  WhatsApp Enquiry
                </Button>
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <p aria-live="polite" className="catalogue-results-count">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="catalogue-state" role="status">
              <h2>No matching products</h2>
              <p>Try another search or choose a different category.</p>
              <button
                className="button button--secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                }}
                type="button"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
