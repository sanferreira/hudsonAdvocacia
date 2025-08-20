import Header from '@/components/Header';
import PracticeAreas from '@/components/PracticeAreas';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const PracticeAreasPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div>
          <PracticeAreas />
          <WhatsAppFloat />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PracticeAreasPage;