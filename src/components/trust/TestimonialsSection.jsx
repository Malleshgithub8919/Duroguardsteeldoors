import Button from '../common/Button.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { testimonials } from '../../data/testimonials.js';
import { feedbackWhatsAppMessage } from '../../data/contactMessages.js';
import { createWhatsAppHref } from '../../utils/whatsapp.js';

const approvedTestimonials = testimonials.filter(
  (item) =>
    item.status === 'approved' &&
    item.permission === true &&
    typeof item.quote === 'string' &&
    item.quote.trim().length > 0,
);

export default function TestimonialsSection({ showHeading = true }) {
  return (
    <section
      aria-labelledby={showHeading ? 'testimonials-title' : undefined}
      className="testimonials-section"
    >
      {showHeading ? (
        <div className="testimonials-section__heading">
          <p className="eyebrow">Customer feedback</p>
          <h2 id="testimonials-title">
            {approvedTestimonials.length > 0 ? 'Customer feedback' : 'Share Your Feedback'}
          </h2>
        </div>
      ) : null}

      {approvedTestimonials.length > 0 ? (
        <div className="testimonials-section__list">
          {approvedTestimonials.map((item, index) => (
            <figure className="testimonial-card" key={`${item.quote}-${index}`}>
              <blockquote>{item.quote}</blockquote>
              {item.attribution ? <figcaption>{item.attribution}</figcaption> : null}
            </figure>
          ))}
        </div>
      ) : (
        <div className="feedback-invitation">
          <p>
            No customer reviews have been provided for publication. If you have
            feedback to share, you can send it directly to DuroGuard.
          </p>
          <Button
            href={createWhatsAppHref(feedbackWhatsAppMessage)}
            rel="noreferrer"
            target="_blank"
            variant="secondary"
          >
            <WhatsAppIcon aria-hidden="true" size={18} />
            Share Your Feedback
          </Button>
        </div>
      )}
    </section>
  );
}
