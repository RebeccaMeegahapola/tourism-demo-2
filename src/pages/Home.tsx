import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Destinations } from '../components/Destinations';
import { Experiences } from '../components/Experiences';
import { Stats } from '../components/Stats';
import { Gallery } from '../components/Gallery';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';
export function Home() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Experiences />
        <Stats />
        <Gallery />
        <CTASection />
      </main>
      <Footer />
    </div>);

}