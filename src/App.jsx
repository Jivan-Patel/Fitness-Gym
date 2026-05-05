import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import Facilities from './components/Facilities';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Shreeji Fitness | Premium Gym in Naranpar, Bhuj</title>
        <meta
          name="description"
          content="Shreeji Fitness — Naranpar's premier gym and fitness center in Bhuj, Kutch. Weight training, cardio, CrossFit, calisthenics, and personal training. Join 500+ members today!"
        />
        <meta property="og:title" content="Shreeji Fitness | Premium Gym in Naranpar, Bhuj" />
        <meta property="og:description" content="Transform your body at Bhuj's most equipped fitness center. Expert trainers, premium equipment, and flexible membership plans." />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="gym, fitness, Bhuj, Naranpar, Kutch, weight training, CrossFit, personal trainer, Shreeji Fitness" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <div className="min-h-screen bg-bg-primary">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Programs />
          <WhyChooseUs />
          <Facilities />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </HelmetProvider>
  );
}
