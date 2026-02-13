import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Treatments } from './components/Treatments';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

// TODO: agregar analytics cuando esté el GA4 del cliente
// TODO: implementar modo oscuro (si lo piden)

export function App() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <Treatments />
        <Team />
        <Testimonials />
        <BookingForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
