import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  paragraphs: string[];
  author: string;
  role: string;
  image?: string;
  imageClassName?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    paragraphs: [
      "Working with ScaleUp on the Mum Confessions website was a really good experience. Communication was seamless throughout the project, and the service was swift and professional.",
      "Every edit and piece of feedback I shared was taken on board without any issues, making the entire process smooth and stress-free. Plus I found the service really affordable without compromising on quality.",
      "I would happily recommend them to anyone looking for a reliable and responsive web developer. Thank you ScaleUp!"
    ],
    author: "Tinuke Atilade (Mum Confession)",
    role: "Project Leap Beneficiary",
    image: "https://www.mumconfessions.com/assets/tinuke_atilade_founder-D3qB45FU.webp",
    imageClassName: "object-cover object-top"
  },
  {
    id: 2,
    paragraphs: [
      "ScaleUp helped our bookstore brand build a great website for free. We’re so happy with the result. Everything is so on point, exactly as we wanted. Functionality and all. We love it. Thank you so much for the good work."
    ],
    author: "Khenti Essien (Khenti Books)",
    role: "Project Leap Beneficiary",
    image: "https://i.imgur.com/q7x9LEj.png",
    imageClassName: "object-cover scale-[1.62] translate-y-[3%]"
  },
  {
    id: 3,
    paragraphs: [
      "ScaleUp built us a website completely free to support our work and we couldn't be more grateful. Everything runs great and we are super grateful to ScaleUp."
    ],
    author: "Comr. Ochigbo Sunday (HFAI)",
    role: "Project Leap Beneficiary",
    image: "https://i.imgur.com/Rv6dZ9C.png",
    imageClassName: "object-contain bg-white scale-[1.12]"
  }
];

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-green uppercase tracking-widest mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-brand-blue dark:text-white">
            Voices of Impact
          </h3>
        </div>

        <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 dark:border-slate-800">
          <div className="mb-4">
            <Quote className="w-10 h-10 md:w-12 md:h-12 text-brand-green/20" />
          </div>
          
          <div className="relative min-h-[12rem] flex items-center justify-center pt-2 pb-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center w-full"
              >
                <div className="space-y-4 text-lg md:text-xl text-slate-700 dark:text-slate-300 italic mb-8 relative z-10 max-w-3xl mx-auto leading-relaxed">
                  {current.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      {idx === 0 ? '"' : ''}
                      {paragraph}
                      {idx === current.paragraphs.length - 1 ? '"' : ''}
                    </p>
                  ))}
                </div>
                <div className="flex items-center justify-center space-x-4">
                  {current.image ? (
                    <div className="w-12 h-12 rounded-full border-2 border-brand-green overflow-hidden flex-shrink-0">
                      <img 
                        src={current.image} 
                        alt={current.author} 
                        className={`w-full h-full ${current.imageClassName || 'object-cover'}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#f2fceb] dark:bg-brand-green/10 border-2 border-brand-green flex items-center justify-center text-brand-green font-bold text-sm">
                      {getInitials(current.author)}
                    </div>
                  )}
                  <div className="text-left">
                    <div className="font-bold text-brand-blue dark:text-white">
                      {current.author}
                    </div>
                    <div className="text-sm text-brand-green">
                      {current.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {testimonials.length > 1 && (
            <div className="flex justify-center items-center space-x-4 mt-8">
              <button 
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-green dark:hover:text-brand-green transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="flex space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      idx === currentIndex ? 'bg-brand-green' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <button 
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-green dark:hover:text-brand-green transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
