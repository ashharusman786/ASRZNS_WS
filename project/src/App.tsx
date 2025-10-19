import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickInfo from './components/QuickInfo';
import PrincipalMessage from './components/PrincipalMessage';
import About from './components/About';
import Academics from './components/Academics';
import Admissions from './components/Admissions';
import Facilities from './components/Facilities';
import Faculty from './components/Faculty';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Announcements from './components/Announcements';
import Downloads from './components/Downloads';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <QuickInfo />
      <PrincipalMessage />
      <About />
      <Academics />
      <Admissions />
      <Facilities />
      <Faculty />
      <Events />
      <Gallery />
      <Announcements />
      <Downloads />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
