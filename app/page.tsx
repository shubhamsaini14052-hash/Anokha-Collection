import StorefrontApp from '@/components/StorefrontApp';
import WhyChooseUs from '@/components/WhyChooseUs';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';

export default function HomePage() {
  return (
    <StorefrontApp
      whyChooseAndTestimonials={
        <>
          <WhyChooseUs />
          <TestimonialsSection />
        </>
      }
      contactSection={<ContactSection />}
    />
  );
}
