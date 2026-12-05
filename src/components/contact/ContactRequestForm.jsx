import { useState } from 'react';
import { createWhatsAppHref } from '../../utils/whatsapp.js';

export default function ContactRequestForm() {
  const [whatsappHref, setWhatsappHref] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const getValue = (field) => formData.get(field)?.toString().trim() ?? '';
    const name = getValue('name');
    const phone = getValue('phone');
    const requestType = getValue('requestType');
    const product = getValue('product');
    const details = getValue('details');
    const message = [
      'Hello DuroGuard Steel Doors,',
      `Request: ${requestType}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Door or product: ${product || 'Not specified'}`,
      `Details: ${details}`,
    ].join('\n');

    setWhatsappHref(createWhatsAppHref(message));
  }

  return (
    <section aria-labelledby="contact-request-title" className="contact-request">
      <p className="eyebrow">Booking & product enquiry</p>
      <h2 id="contact-request-title">Book a visit or ask about an order</h2>
      <p className="contact-request__description">
        Share your details and continue in WhatsApp to send your request. A
        booking or order is confirmed only after our team replies.
      </p>
      <form className="contact-request__form" onSubmit={handleSubmit}>
        <div className="contact-request__fields">
          <label className="contact-request__field">
            <span>Your name</span>
            <input autoComplete="name" name="name" required />
          </label>
          <label className="contact-request__field">
            <span>Phone number</span>
            <input
              autoComplete="tel"
              name="phone"
              required
              type="tel"
            />
          </label>
          <label className="contact-request__field">
            <span>What would you like to do?</span>
            <select defaultValue="Book a showroom visit" name="requestType">
              <option>Book a showroom visit</option>
              <option>Ask about placing an order</option>
            </select>
          </label>
          <label className="contact-request__field">
            <span>Door or product (optional)</span>
            <input name="product" placeholder="For example, main entrance door" />
          </label>
          <label className="contact-request__field contact-request__field--full">
            <span>Details</span>
            <textarea name="details" required rows={4} />
          </label>
        </div>
        <button className="button button--primary" type="submit">
          Prepare WhatsApp request
        </button>
      </form>
      {whatsappHref ? (
        <p className="contact-request__confirmation" role="status">
          Your message is ready.{' '}
          <a href={whatsappHref} rel="noreferrer" target="_blank">
            Open WhatsApp to send it
          </a>
          .
        </p>
      ) : null}
    </section>
  );
}
