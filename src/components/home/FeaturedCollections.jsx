import { useEffect, useRef, useState } from 'react';
import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { products } from '../../data/products.js';
import ProductCard from '../products/ProductCard.jsx';

export default function FeaturedCollections() {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);

  useEffect(() => {
    if (isPaused || featuredProducts.length < 2) {
      return undefined;
    }

    let activeIndex = 0;
    const intervalId = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || window.innerWidth >= 80 * 16) {
        return;
      }

      activeIndex = (activeIndex + 1) % featuredProducts.length;
      const card = track.children[activeIndex];
      if (card) {
        track.scrollTo({
          behavior: 'smooth',
          left: card.offsetLeft,
        });
      }
    }, 1600);

    return () => window.clearInterval(intervalId);
  }, [featuredProducts.length, isPaused]);

  return (
    <section
      aria-labelledby="featured-collections-title"
      className="home-section collections-section"
      id="collections"
    >
      <Container>
        <div className="home-section__heading-row">
          <div>
            <p className="eyebrow">Our Products</p>
            <SectionHeading
              as="h2"
              className="home-section__heading"
              description="Explore our designer entrance and wood-finish steel door collections."
              id="featured-collections-title"
              title="Featured Steel Doors"
            />
          </div>
          <Button to="/products" variant="secondary">
            View All Products
          </Button>
        </div>
        {featuredProducts.length > 0 ? (
          <div
            className="product-grid product-grid--featured"
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            ref={trackRef}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="content-pending">
            <span className="content-pending__index">01 / COLLECTIONS</span>
            <p>
              Original product photographs and approved collection names are
              needed before product cards can be published.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
