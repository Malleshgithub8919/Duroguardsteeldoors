import Button from '../common/Button.jsx';
import PhotographyFallback from '../common/PhotographyFallback.jsx';

export default function ProductCard({ product }) {
  const name = product.name || 'Steel Door Collection';
  const image = product.images?.[0];
  const detailsPath = `/products/${encodeURIComponent(product.id)}`;

  return (
    <article className="product-card">
      <div className="product-card__media">
        {image?.src ? (
          <img
            alt={image.alt || name}
            decoding="async"
            height={image.height}
            loading="lazy"
            sizes={image.sizes}
            src={image.src}
            srcSet={image.srcSet}
            width={image.width}
          />
        ) : (
          <PhotographyFallback
            label="Original product photograph pending."
            variant="product"
          />
        )}
      </div>
      <div className="product-card__content">
        <h3>{name}</h3>
        {product.category ? (
          <p className="product-card__category">{product.category}</p>
        ) : null}
        {product.description ? <p>{product.description}</p> : null}
        <Button to={detailsPath} variant="secondary">
          View Details
        </Button>
      </div>
    </article>
  );
}
