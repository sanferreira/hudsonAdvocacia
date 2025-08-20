import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import Areas from '@/components/Areas';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Testimonials from '@/components/Testimonials';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <WhatsAppFloat />
        <Hero />
        <Areas />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Home;