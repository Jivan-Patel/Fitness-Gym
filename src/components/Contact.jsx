import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, fadeInUp, defaultViewport } from '../utils/animations';
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    lines: ['Near Gelkeswar Mahadev Temple,', 'Behind Nitlavaas Samajwadi,', 'Naranpar Pasayati, Bhuj – 370427'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 90231 90794'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon – Sat: 6:00 AM – 10:00 PM', 'Sunday: 7:00 AM – 12:00 PM'],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi! I'm ${formData.name}.%0A${formData.message}`;
    window.open(`https://wa.me/919023190794?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-bg-secondary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            Ready To<br /><span className="gradient-text">Start Training?</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            Drop by or reach out — we&apos;d love to help you begin your fitness journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={defaultViewport}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-outfit font-medium text-text-muted mb-2">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-5 py-3.5 bg-bg-tertiary border border-border rounded-xl text-text-primary font-inter placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-300"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-outfit font-medium text-text-muted mb-2">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full px-5 py-3.5 bg-bg-tertiary border border-border rounded-xl text-text-primary font-inter placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 accent-gradient text-white font-outfit font-semibold text-lg rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>Sent! ✓</>
                ) : (
                  <><Send className="w-5 h-5" /> Send via WhatsApp</>
                )}
              </button>
            </form>
          </motion.div>

          {/* Map & Info */}
          <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={defaultViewport} className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex items-start gap-4 p-5 glass-card rounded-xl hover:border-accent/20 transition-colors duration-300 group">
                  <div className="w-11 h-11 rounded-lg accent-gradient flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-outfit font-semibold text-text-primary mb-1">{info.title}</h4>
                    {info.lines.map((line, i) => (
                      <p key={i} className="text-sm text-text-muted font-inter leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>


            {/* WhatsApp Direct */}
            <a
              href="https://wa.me/919023190794?text=Hi!%20I'm%20interested%20in%20joining%20Shreeji%20Fitness."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-outfit font-semibold rounded-xl hover:bg-[#20BD5A] transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Full Width Google Map */}
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="mt-12 lg:mt-16">
          <div className="rounded-xl overflow-hidden border border-border h-[400px]">
            <iframe
              title="Shreeji Fitness Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.6041118974435!2d69.58528876304631!3d23.11158374324554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395121a60a716117%3A0x6e19320faaf6ea43!2sSHREEJI%20FITNESS!5e0!3m2!1sen!2sin!4v1777912842056!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
