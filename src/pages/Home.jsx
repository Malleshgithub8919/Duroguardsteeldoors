import AboutPreview from '../components/home/AboutPreview.jsx';
import BenefitsSection from '../components/home/BenefitsSection.jsx';
import FeaturedCollections from '../components/home/FeaturedCollections.jsx';
import FeaturesPreview from '../components/home/FeaturesPreview.jsx';
import GalleryPreview from '../components/home/GalleryPreview.jsx';
import HomeHero from '../components/home/HomeHero.jsx';
import ShowroomMapSection from '../components/home/ShowroomMapSection.jsx';
import CustomerTrustSection from '../components/trust/CustomerTrustSection.jsx';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function Home() {
  usePageMetadata(
    'DuroGuard Steel Doors',
    'Explore DuroGuard Steel Doors and contact us for collection information.',
  );

  return (
    <>
      <HomeHero />
      <AboutPreview />
      <FeaturesPreview />
      <FeaturedCollections />
      <BenefitsSection />
      <GalleryPreview />
      <CustomerTrustSection showEnquiryBanner={false} />
      <ShowroomMapSection />
    </>
  );
}
