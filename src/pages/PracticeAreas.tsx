import Header from '@/components/Header';
import PracticeAreas from '@/components/PracticeAreas';
import Footer from '@/components/Footer';

const PracticeAreasPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div>
          <PracticeAreas />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PracticeAreasPage;