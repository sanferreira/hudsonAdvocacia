import Header from '@/components/Header';
import PracticeAreas from '@/components/PracticeAreas';
import Footer from '@/components/Footer';

const PracticeAreasPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-20">
          <PracticeAreas />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PracticeAreasPage;