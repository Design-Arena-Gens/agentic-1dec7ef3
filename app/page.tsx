"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = [
    {
      id: 0,
      title: "BRUSHLESS DC MOTOR",
      subtitle: "The Future of Electric Propulsion",
      content: "Advanced Technology for Modern Applications",
      gradient: "from-blue-600 via-blue-700 to-indigo-800",
    },
    {
      id: 1,
      title: "What is a BLDC Motor?",
      content: [
        "• Electronically controlled DC motor without brushes",
        "• Uses permanent magnets on rotor",
        "• Electronic commutation via controller",
        "• Higher efficiency (85-95%) vs brushed motors (75-80%)",
        "• Longer lifespan and lower maintenance",
      ],
      gradient: "from-indigo-600 to-purple-700",
    },
    {
      id: 2,
      title: "Key Components",
      content: [
        {
          name: "Stator",
          desc: "Stationary part with wound coils creating electromagnetic field",
        },
        {
          name: "Rotor",
          desc: "Rotating part with permanent magnets (rare-earth magnets)",
        },
        {
          name: "Hall Sensors",
          desc: "Detect rotor position for precise commutation timing",
        },
        {
          name: "Electronic Controller",
          desc: "Switches current to stator windings based on rotor position",
        },
      ],
      gradient: "from-purple-600 to-pink-700",
    },
    {
      id: 3,
      title: "Working Principle",
      content: [
        "1. Controller energizes stator coils sequentially",
        "2. Creates rotating magnetic field",
        "3. Permanent magnets on rotor align with field",
        "4. Continuous rotation through electronic switching",
        "5. Hall sensors provide position feedback",
        "6. Controller adjusts timing for optimal performance",
      ],
      gradient: "from-pink-600 to-red-700",
    },
    {
      id: 4,
      title: "Advantages",
      content: [
        "✓ High Efficiency (85-95%)",
        "✓ Better Speed-Torque Characteristics",
        "✓ High Speed Range (up to 100,000 RPM)",
        "✓ No Brush Wear - Longer Lifespan",
        "✓ Lower Electromagnetic Interference",
        "✓ Reduced Noise and Heat",
        "✓ Compact Size with High Power Density",
        "✓ Precise Speed Control",
      ],
      gradient: "from-red-600 to-orange-700",
    },
    {
      id: 5,
      title: "Disadvantages",
      content: [
        "✗ Higher Initial Cost",
        "✗ Complex Electronic Controller Required",
        "✗ More Sophisticated Control Algorithms",
        "✗ Potential Controller Failure Points",
        "✗ Requires Position Sensors (in most cases)",
      ],
      gradient: "from-orange-600 to-yellow-700",
    },
    {
      id: 6,
      title: "Types of BLDC Motors",
      content: [
        {
          name: "Inner Rotor",
          desc: "Rotor inside stator, better cooling, higher torque",
        },
        {
          name: "Outer Rotor",
          desc: "Stator inside rotor, higher inertia, compact design",
        },
        {
          name: "Single-Phase",
          desc: "Simple control, lower power, fans and pumps",
        },
        {
          name: "Three-Phase",
          desc: "Smooth operation, higher power, industrial use",
        },
      ],
      gradient: "from-yellow-600 to-green-700",
    },
    {
      id: 7,
      title: "Real-World Applications",
      content: [
        "🚗 Electric Vehicles - Tesla, Nissan Leaf",
        "✈️ Drones & UAVs - DJI Phantom, military drones",
        "🏭 Industrial Automation - CNC machines, robots",
        "💨 HVAC Systems - Variable speed compressors",
        "💻 Computer Hardware - Hard drives, cooling fans",
        "🏠 Home Appliances - Washing machines, vacuum cleaners",
        "🏥 Medical Devices - Surgical tools, ventilators",
        "🚴 E-Bikes & Scooters - High-efficiency propulsion",
      ],
      gradient: "from-green-600 to-teal-700",
    },
    {
      id: 8,
      title: "Control Methods",
      content: [
        {
          name: "Trapezoidal (Six-Step)",
          desc: "Simpler, lower cost, moderate performance",
        },
        {
          name: "Sinusoidal (FOC)",
          desc: "Field-Oriented Control, smoother, quieter, more efficient",
        },
        {
          name: "Sensorless Control",
          desc: "Back-EMF detection, reduces cost and complexity",
        },
      ],
      gradient: "from-teal-600 to-cyan-700",
    },
    {
      id: 9,
      title: "Performance Metrics",
      content: [
        "⚡ Power Density: 3-5 kW/kg (vs 1-2 kW/kg brushed)",
        "🎯 Efficiency: 85-95% across wide speed range",
        "🌡️ Operating Temp: -40°C to +125°C",
        "⏱️ Response Time: Milliseconds",
        "🔄 Speed Range: 0-100,000 RPM",
        "💪 Torque Density: 2-3x higher than brushed",
        "📊 Power Factor: 0.85-0.95",
      ],
      gradient: "from-cyan-600 to-blue-700",
    },
    {
      id: 10,
      title: "BLDC vs Other Motors",
      content: [
        {
          motor: "Brushed DC",
          pros: "Simple, low cost",
          cons: "Brush wear, 75-80% efficiency",
        },
        {
          motor: "AC Induction",
          pros: "Robust, low cost",
          cons: "Lower efficiency, bulky",
        },
        {
          motor: "Stepper",
          pros: "Precise positioning",
          cons: "Lower speed, efficiency",
        },
        {
          motor: "BLDC",
          pros: "High efficiency, long life",
          cons: "Higher cost, complex control",
        },
      ],
      gradient: "from-blue-600 to-indigo-700",
    },
    {
      id: 11,
      title: "Market & Future Trends",
      content: [
        "📈 Global market: $16.8B (2023) → $32.4B (2030)",
        "🔋 Integration with AI for predictive maintenance",
        "🧲 Advanced magnet materials (less rare-earth dependence)",
        "📱 IoT connectivity and smart monitoring",
        "♻️ Focus on sustainability and energy efficiency",
        "🚀 Aerospace and space exploration applications",
        "🏭 Industry 4.0 and smart manufacturing",
      ],
      gradient: "from-indigo-600 to-purple-700",
    },
    {
      id: 12,
      title: "Conclusion",
      content: [
        "BLDC motors represent the cutting edge of electric motor technology",
        "",
        "Key Takeaways:",
        "• Superior efficiency and performance",
        "• Critical for electric vehicles and green technology",
        "• Enabling automation and precision control",
        "• Driving innovation across industries",
        "• Essential for sustainable future",
      ],
      gradient: "from-purple-600 to-pink-700",
    },
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const renderSlideContent = (slide: any) => {
    if (slide.id === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center px-8">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-48 h-48 mx-auto mb-8 border-8 border-white/30 rounded-full flex items-center justify-center"
              >
                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="text-7xl"
                >
                  ⚡
                </motion.div>
              </motion.div>
            </div>
            <h1 className="text-7xl md:text-8xl font-bold text-white mb-4">
              {slide.title}
            </h1>
            <p className="text-3xl md:text-4xl text-white/90 mb-4">
              {slide.subtitle}
            </p>
            <p className="text-2xl text-white/80">{slide.content}</p>
          </motion.div>
        </div>
      );
    }

    if (Array.isArray(slide.content)) {
      if (typeof slide.content[0] === "string") {
        return (
          <div className="flex flex-col justify-center h-full px-16 max-w-6xl mx-auto">
            <motion.h2
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-6xl font-bold text-white mb-12"
            >
              {slide.title}
            </motion.h2>
            <div className="space-y-6">
              {slide.content.map((item: string, index: number) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-3xl text-white/90 leading-relaxed bg-white/10 backdrop-blur-sm rounded-lg p-6"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        );
      } else if (slide.content[0].name) {
        return (
          <div className="flex flex-col justify-center h-full px-16 max-w-7xl mx-auto">
            <motion.h2
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-6xl font-bold text-white mb-12"
            >
              {slide.title}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {slide.content.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white/15 backdrop-blur-sm rounded-xl p-8 hover:bg-white/25 transition-all"
                >
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {item.name || item.motor}
                  </h3>
                  <p className="text-xl text-white/90 leading-relaxed">
                    {item.desc || `${item.pros} | ${item.cons}`}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient}`}
        >
          {renderSlideContent(slides[currentSlide])}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-6 z-50">
        <button
          onClick={prevSlide}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1);
                setCurrentSlide(index);
              }}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide
                  ? "w-12 bg-white"
                  : "w-3 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all"
          aria-label="Next slide"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute top-8 right-8 text-white text-2xl font-bold bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full z-50">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Instructions */}
      <div className="absolute top-8 left-8 text-white/70 text-lg bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full z-50">
        ← → or Space to navigate
      </div>
    </div>
  );
}
