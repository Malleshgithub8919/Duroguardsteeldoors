import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function NotFound() {
  usePageMetadata(
    'Page Not Found | DuroGuard Steel Doors',
    'The requested page could not be found.',
  );

  return (
    <section className="page-section">
      <Container>
        <p className="eyebrow">404</p>
        <SectionHeading
          as="h1"
          description="We couldn’t find the page you requested."
          title="Page Not Found"
        />
        <Button to="/">Return Home</Button>
      </Container>
    </section>
  );
}
