import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { Dumbbell, UserCheck, Apple, Heart, Activity, Sparkles } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Premium Equipment',
    description: 'Train with the best modern machines and free weights suited for all muscle groups.',
    image: '/images/training-area.webp',
  },
  {
    icon: UserCheck,
    title: 'Personalized Training',
    description: 'Expert trainers dedicated to crafting custom workout plans just for you.',
    image: '/images/personal-training.webp',
  },
  {
    icon: Apple,
    title: 'Diet & Nutrition Guidance',
    description: 'Comprehensive diet plans to complement your workouts and accelerate your results.',
    image: '/images/hero-bg.webp',
  },
  {
    icon: Sparkles,
    title: 'Clean & Hygienic Environment',
    description: 'A spotless, safe, and air-conditioned space to focus entirely on your health.',
    image: '/images/cardio-zone.webp',
  },
  {
    icon: Heart,
    title: 'Friendly Environment',
    description: 'A supportive community that motivates you to be the best version of yourself.',
    image: '/images/crossfit.webp',
  },
  {
    icon: Activity,
    title: 'For All Fitness Levels',
    description: 'Whether you are a beginner or a pro, our programs scale to match your capability.',
    image: '/images/training-area.webp',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">
            Our Offerings
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            Everything You Need
            <br />
            <span className="gradient-text">To Succeed</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            From modern equipment to expert dietary guidance, we provide all the tools for your transformation.
          </p>
        </motion.div>

        {/* Program Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={staggerItem}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-80"
            >
              {/* Background image */}
              <img
                src={program.image}
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay — stronger on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/70 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6">
                <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <program.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-outfit font-bold text-text-primary mb-2">
                  {program.title}
                </h3>
                <p className="text-sm text-text-muted font-inter leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                  {program.description}
                </p>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
