import Header from '@/components/Header';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const TestimonialsPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-8">
          <Testimonials />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TestimonialsPage;