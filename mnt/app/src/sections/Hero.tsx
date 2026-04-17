import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroConfig } from '../config';
import { Code, Shield, Cloud, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [, setLoaded] = useState(false);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!heroConfig.title) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entry animation timeline
      const tl = gsap.timeline({ delay: 0.3 });

      // Image container reveal with scale and rotation
      tl.fromTo(
        imageContainerRef.current,
        { scale: 0.8, opacity: 0, rotateY: -30 },
        { scale: 1, opacity: 1, rotateY: 0, duration: 1.4, ease: 'expo.out' }
      );

      // Image floating animation
      tl.fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' },
        '-=1'
      );

      // Glow pulse animation
      tl.fromTo(
        glowRef.current,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
        '-=0.8'
      );

      // Title character animation with stagger
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        tl.fromTo(
          chars,
          { y: 100, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'back.out(1.7)',
          },
          '-=0.8'
        );
      }

      // Subtitle blur reveal
      tl.fromTo(
        subtitleRef.current,
        { filter: 'blur(30px)', opacity: 0, y: 30 },
        { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
        '-=0.5'
      );

      // Tagline words animation
      if (taglineRef.current) {
        const words = taglineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.6'
        );
      }

      // Stats animation
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        tl.fromTo(
          statItems,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
          },
          '-=0.4'
        );
      }

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );

      // Scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      );

      setLoaded(true);

      // Continuous floating animation for image
      gsap.to(imageRef.current, {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Glow pulse animation
      gsap.to(glowRef.current, {
        scale: 1.1,
        opacity: 0.6,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Scroll-triggered parallax effects
      const trigger1 = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '60% top',
        scrub: 1.5,
        onUpdate: (self) => {
          if (imageContainerRef.current) {
            gsap.set(imageContainerRef.current, {
              y: `${self.progress * 30}%`,
              rotateY: `${self.progress * 15}deg`,
            });
          }
        },
      });
      triggersRef.current.push(trigger1);

      const trigger2 = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '40% top',
        scrub: 1,
        onUpdate: (self) => {
          if (titleRef.current) {
            gsap.set(titleRef.current, {
              opacity: 1 - self.progress * 0.8,
              y: -50 * self.progress,
            });
          }
        },
      });
      triggersRef.current.push(trigger2);

      const trigger3 = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: '10% top',
        end: '50% top',
        scrub: 1,
        onUpdate: (self) => {
          if (subtitleRef.current) {
            gsap.set(subtitleRef.current, {
              opacity: 1 - self.progress,
              y: -40 * self.progress,
            });
          }
        },
      });
      triggersRef.current.push(trigger3);
    }, sectionRef);

    return () => {
      ctx.revert();
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const titleChars = heroConfig.title.split('');
  const taglineWords = heroConfig.tagline?.split(' ') || [];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-black"
      style={{ perspective: '1500px' }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, rgba(234, 0, 0, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)',
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 z-[1] opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main content container */}
      <div className="relative z-10 min-h-screen w-full flex items-center">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left side - Image */}
            <div 
              ref={imageContainerRef}
              className="relative flex justify-center lg:justify-start order-1 lg:order-1"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Glow effect behind image */}
              <div
                ref={glowRef}
                className="absolute inset-0 z-0"
                style={{
                  background: 'radial-gradient(circle at center, rgba(234, 0, 0, 0.4) 0%, rgba(234, 0, 0, 0.1) 40%, transparent 70%)',
                  filter: 'blur(60px)',
                  transform: 'scale(1.2)',
                }}
              />
              
              {/* Image frame with border animation */}
              <div className="relative z-10">
                {/* Animated border */}
                <div className="absolute -inset-3 z-0">
                  <div 
                    className="w-full h-full rounded-3xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(234, 0, 0, 0.6), rgba(59, 130, 246, 0.4), rgba(234, 0, 0, 0.6))',
                      backgroundSize: '200% 200%',
                      animation: 'gradientShift 4s ease infinite',
                    }}
                  />
                </div>
                
                {/* Main image */}
                <div className="relative z-10 w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] lg:w-[400px] lg:h-[500px] xl:w-[450px] xl:h-[560px] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    ref={imageRef}
                    src={heroConfig.backgroundImage}
                    alt="Victor Ejike"
                    className="w-full h-full object-cover object-top"
                    style={{ 
                      filter: 'contrast(1.05) saturate(1.1)',
                    }}
                  />
                  
                  {/* Overlay gradient */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 40%)',
                    }}
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute -right-4 top-1/4 z-20 hidden sm:block">
                  <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-xl animate-float-slow">
                    <Code className="w-6 h-6 text-red-500 mb-1" />
                    <p className="text-xs text-white/70">Go & JS</p>
                  </div>
                </div>

                <div className="absolute -left-4 top-1/2 z-20 hidden sm:block">
                  <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-xl animate-float-medium">
                    <Shield className="w-6 h-6 text-blue-500 mb-1" />
                    <p className="text-xs text-white/70">Security</p>
                  </div>
                </div>

                <div className="absolute -right-2 bottom-1/4 z-20 hidden sm:block">
                  <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-xl animate-float-fast">
                    <Cloud className="w-6 h-6 text-cyan-500 mb-1" />
                    <p className="text-xs text-white/70">Cloud</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-2">
              {/* Pre-title */}
              <div className="mb-4 flex items-center gap-2">
                <div className="w-8 h-px bg-red-500" />
                <span className="text-sm uppercase tracking-[0.3em] text-white/60">
                  {heroConfig.preTitle || 'Software Engineer'}
                </span>
              </div>

              {/* Main title */}
              <h1
                ref={titleRef}
                className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold text-white tracking-tight mb-6"
                style={{
                  textShadow: '0 0 60px rgba(234, 0, 0, 0.2), 0 0 120px rgba(234, 0, 0, 0.1)',
                }}
              >
                {titleChars.map((char, i) => (
                  <span
                    key={i}
                    className="char inline-block"
                    style={{
                      display: 'inline-block',
                      transformOrigin: 'center bottom',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h1>

              {/* Subtitle */}
              <p
                ref={subtitleRef}
                className="text-xl sm:text-2xl lg:text-3xl font-light text-white/90 mb-6 tracking-wide"
              >
                {heroConfig.subtitle}
              </p>

              {/* Tagline */}
              <div ref={taglineRef} className="mb-8 max-w-xl">
                <p className="text-base sm:text-lg text-white/60 leading-relaxed">
                  {taglineWords.map((word, i) => (
                    <span key={i} className="word inline-block mr-2">
                      {word}
                    </span>
                  ))}
                </p>
              </div>

              {/* Stats */}
              <div ref={statsRef} className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-10 mb-10">
                {heroConfig.stats?.map((stat, i) => (
                  <div key={i} className="stat-item text-center lg:text-left">
                    <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-white/50 uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="group relative px-8 py-4 bg-red-600 text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,0,0,0.4)] hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Cpu className="w-5 h-5" />
                    Let's Work Together
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
                <a
                  href="#works"
                  className="px-8 py-4 border border-white/20 text-white font-medium rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/40"
                >
                  View My Work
                </a>
              </div>

              {/* Tech stack pills */}
              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-2">
                {['Go', 'JavaScript', 'React', 'Node.js', 'AWS', 'Docker'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-red-500 rounded-full animate-bounce" />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 z-[5]"
        style={{
          background: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />

      {/* CSS animations */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 3s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 2.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
