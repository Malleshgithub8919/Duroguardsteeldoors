import { useParams } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import PhotographyFallback from '../components/common/PhotographyFallback.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { products } from '../data/products.js';
import { siteInfo } from '../data/site.js';
import usePageMetadata from '../hooks/usePageMetadata.js';
import NotFound from './NotFound.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((entry) => entry.id === id);
  const images = (product?.images ?? []).filter((image) => image.src);
  const specifications = (product?.specifications ?? []).filter(
    (specification) =>
      specification.label?.trim() && specification.value?.trim(),
  );

  usePageMetadata(
    product
      ? `${product.name} | DuroGuard Steel Doors`
      : 'Page Not Found | DuroGuard Steel Doors',
    product
      ? product.description ||
        'View approved product information and contact DuroGuard Steel Doors.'
      : 'The requested page could not be found.',
  );

  if (!product) {
    return <NotFound />;
  }

  return (
    <article className="product-detail page-section">
      <Container>
        <Button className="product-detail__back" to="/products" variant="text">
          Back to Products
        </Button>
        <div className="product-detail__layout">
          <div
            aria-label={`${product.name} photographs`}
            className="product-detail__gallery"
          >
            {images.length > 0 ? (
              images.map((image, index) => (
                <img
                  alt={image.alt || product.name}
                  className="product-detail__image"
                  decoding="async"
                  height={image.height}
                  key={image.src}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes={image.sizes}
                  src={image.src}
                  srcSet={image.srcSet}
                  width={image.width}
                />
              ))
            ) : (
              <PhotographyFallback
                label="Original product photograph pending."
                variant="product"
              />
            )}
          </div>

          <div className="product-detail__content">
            {product.category ? (
              <p className="eyebrow">{product.category}</p>
            ) : null}
            <h1 className="product-detail__title">{product.name}</h1>
            {product.description ? (
              <p className="product-detail__description">
                {product.description}
              </p>
            ) : null}

            {specifications.length > 0 ? (
              <section
                aria-labelledby="product-specifications-title"
                className="product-detail__specifications"
              >
                <h2 id="product-specifications-title">Product Details</h2>
                <dl>
                  {specifications.map(({ label, value }) => (
                    <div className="product-detail__specification" key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <div
              aria-label="Product enquiries"
              className="product-detail__actions"
            >
              <Button href={siteInfo.phoneHref}>Call to Enquire</Button>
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
        </div>
      </Container>
    </article>
  );
}
