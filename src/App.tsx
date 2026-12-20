import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProjects from './components/FeaturedProjects';
import OtherProjects from './components/OtherProjects';
import Experience from './components/Experience';
import Speaking from './components/Speaking';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useI18n } from './i18n';

export default function App() {
  const { t } = useI18n();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <FeaturedProjects />
        <OtherProjects />
        <Experience />
        <Speaking />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}