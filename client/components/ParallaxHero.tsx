import { useState, useEffect } from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const backgroundImages = [
  "https://images.pexels.com/photos/34258667/pexels-photo-34258667.jpeg",
  "https://images.pexels.com/photos/4974922/pexels-photo-4974922.jpeg",
  "https://images.pexels.com/photos/34281360/pexels-photo-34281360.jpeg",
  "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
];

export default function ParallaxHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Carousel Background Images with Parallax */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        {/* Avatar */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 mb-8 flex items-center justify-center border-4 border-teal-300 shadow-lg">
          <span className="text-6xl">👤</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-3">John Doe</h1>

        {/* Title */}
        <p className="text-xl md:text-2xl text-teal-300 mb-4 font-semibold">Full-Stack Developer</p>

        {/* Description */}
        <p className="text-gray-200 text-lg max-w-2xl mb-8">
          A creative professional with expertise in building innovative web experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 flex-wrap justify-center mb-8">
          <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-8 py-3 rounded-lg transition-colors shadow-lg">
            View Portfolio
          </button>
          <button className="border-2 border-teal-400 text-teal-300 hover:bg-teal-400/10 font-bold px-8 py-3 rounded-lg transition-all">
            Download Resume
          </button>
        </div>

        {/* Social Links */}
        <div className="flex gap-6">
          <a href="mailto:john@example.com" className="text-white hover:text-teal-300 transition-colors">
            <Mail size={24} />
          </a>
          <a href="tel:+1234567890" className="text-white hover:text-teal-300 transition-colors">
            <Phone size={24} />
          </a>
          <a href="#" className="text-white hover:text-teal-300 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="#" className="text-white hover:text-teal-300 transition-colors">
            <Github size={24} />
          </a>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentImageIndex
                ? "bg-teal-400 w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-white">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
}
