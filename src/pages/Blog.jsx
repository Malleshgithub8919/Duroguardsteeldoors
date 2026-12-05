import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import EnquiryBanner from '../components/home/EnquiryBanner.jsx';
import { blogPosts } from '../data/blog.js';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function Blog() {
  const [expandedPostId, setExpandedPostId] = useState(null);

  usePageMetadata(
    'Blog | DuroGuard Steel Doors',
    'Read guides, news, and updates from DuroGuard Steel Doors.',
  );

  return (
    <>
      <header className="blog-hero">
        <img
          alt=""
          aria-hidden="true"
          className="blog-hero__image"
          decoding="async"
          height={768}
          src="/images/banners/blog-hero-banner.png"
          width={2048}
        />
        <Container className="blog-hero__content">
          <div className="page-hero__copy">
            <p className="eyebrow page-hero__eyebrow">DuroGuard Steel Doors</p>
            <h1 className="page-hero__title">Blog</h1>
            <p className="page-hero__description">
              Guides, product updates, and announcements from DuroGuard Steel
              Doors.
            </p>
            <div className="page-hero__actions">
              <Button to="/products" variant="accent">
                Explore Products
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </header>

      <section aria-label="Blog articles" className="catalogue-section">
        <Container>
          {blogPosts.length > 0 ? (
            <div className="blog-grid">
              {blogPosts.map((post, index) => {
                const isExpanded = expandedPostId === post.id;
                const contentId = `blog-post-content-${post.id}`;

                return (
                  <article className="blog-card" key={post.id}>
                    <img
                      alt={post.image.alt}
                      className="blog-card__image"
                      decoding="async"
                      height={post.image.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      src={post.image.src}
                      width={post.image.width}
                    />
                    <div className="blog-card__content">
                      {post.category ? (
                        <p className="blog-card__category">{post.category}</p>
                      ) : null}
                      <h2>{post.title}</h2>
                      <p className="blog-card__summary">{post.summary}</p>
                      <div
                        className="blog-card__article"
                        hidden={!isExpanded}
                        id={contentId}
                      >
                        {post.content.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      <button
                        aria-controls={contentId}
                        aria-expanded={isExpanded}
                        className="button button--accent blog-card__read-more"
                        onClick={() =>
                          setExpandedPostId(isExpanded ? null : post.id)
                        }
                        type="button"
                      >
                        {isExpanded ? 'Read Less' : 'Read More'}
                        {isExpanded ? (
                          <ChevronUp aria-hidden="true" size={18} />
                        ) : (
                          <ChevronDown aria-hidden="true" size={18} />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="catalogue-state" role="status">
              <p className="eyebrow">Articles pending</p>
              <h2>No published articles yet</h2>
              <p>
                Door selection guides, maintenance tips, and showroom updates
                will appear here once approved and published.
              </p>
              <div className="catalogue-state__actions">
                <Button to="/products">Browse Products</Button>
                <Button to="/contact" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      <EnquiryBanner />
    </>
  );
}
