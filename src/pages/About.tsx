import Header from '@/components/Header';
import About from '@/components/About';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-20">
          <About />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;