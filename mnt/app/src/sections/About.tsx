import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutConfig } from '../config';
import { MapPin, Mail, Globe, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const authorImageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const infoCardsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!aboutConfig.titleLine1) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Entry animations
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        onEnter: () => {
          const tl = gsap.timeline();

          // Image 1 clip reveal with 3D rotation
          tl.fromTo(
            image1Ref.current,
            { clipPath: 'inset(100% 0 0 0)', scale: 1.1, rotateY: -15 },
            {
              clipPath: 'inset(0% 0 0 0)',
              scale: 1,
              rotateY: 0,
              duration: 1.4,
              ease: 'expo.out',
            }
          );

          // Image 2 clip reveal
          tl.fromTo(
            image2Ref.current,
            { clipPath: 'inset(0 100% 0 0)', scale: 1.05 },
            {
              clipPath: 'inset(0 0% 0 0)',
              scale: 1,
              duration: 1.2,
              ease: 'expo.out',
            },
            '-=1'
          );

          // Title lines reveal with stagger
          if (titleRef.current) {
            const lines = titleRef.current.querySelectorAll('.title-line');
            tl.fromTo(
              lines,
              { y: 60, opacity: 0, rotateX: -30 },
              {
                y: 0,
                opacity: 1,
                rotateX: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'back.out(1.4)',
              },
              '-=0.8'
            );
          }

          // Red accent line animation
          tl.fromTo(
            lineRef.current,
            { width: 0, opacity: 0 },
            { width: '100px', opacity: 1, duration: 0.8, ease: 'expo.out' },
            '-=0.6'
          );

          // Text paragraphs fade up
          if (textRef.current) {
            const paragraphs = textRef.current.querySelectorAll('p');
            tl.fromTo(
              paragraphs,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
              },
              '-=0.4'
            );
          }

          // Skills tags animation
          if (skillsRef.current) {
            const tags = skillsRef.current.querySelectorAll('.skill-tag');
            tl.fromTo(
              tags,
              { scale: 0.8, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'back.out(1.7)',
              },
              '-=0.4'
            );
          }

          // Info cards animation
          if (infoCardsRef.current) {
            const cards = infoCardsRef.current.querySelectorAll('.info-card');
            tl.fromTo(
              cards,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
              },
              '-=0.3'
            );
          }

          // Author image with elastic bounce
          tl.fromTo(
            authorImageRef.current,
            { scale: 0, rotate: -10, opacity: 0 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              duration: 1,
              ease: 'elastic.out(1, 0.5)',
            },
            '-=0.5'
          );
        },
        once: true,
      });
      triggersRef.current.push(trigger);

      // Parallax on scroll
      const parallaxTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: (self) => {
          if (image1Ref.current) {
            gsap.set(image1Ref.current, {
              y: 60 - self.progress * 120,
            });
          }
          if (image2Ref.current) {
            gsap.set(image2Ref.current, {
              y: -40 + self.progress * 80,
            });
          }
          if (authorImageRef.current) {
            gsap.set(authorImageRef.current, {
              y: 40 - self.progress * 80,
            });
          }
        },
      });
      triggersRef.current.push(parallaxTrigger);
    }, section);

    return () => {
      ctx.revert();
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const descriptionParagraphs = aboutConfig.description.split('\n\n');
  const skills = [
    'Go (Golang)', 'JavaScript', 'TypeScript', 'Node.js', 'React',
    'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker',
    'Kubernetes', 'CI/CD', 'System Design', 'Cybersecurity'
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 px-6 lg:px-16 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-black z-0" />
      <div 
        className="absolute top-1/4 right-0 w-1/2 h-1/2 opacity-20 z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(234, 0, 0, 0.1) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-red-500" />
            <span className="text-sm uppercase tracking-[0.3em] text-white/50">About Me</span>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left column - Images */}
          <div className="lg:col-span-5 relative" style={{ perspective: '1000px' }}>
            {/* Image 1 */}
            <div
              ref={image1Ref}
              className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl group cursor-pointer shadow-2xl"
              style={{ 
                willChange: 'clip-path, transform',
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={aboutConfig.image1}
                alt={aboutConfig.image1Alt}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <span className="text-xs text-white/70">Building the future</span>
              </div>
            </div>

            {/* Image 2 - overlapping */}
            <div
              ref={image2Ref}
              className="relative w-2/3 aspect-square -mt-24 ml-auto mr-8 overflow-hidden rounded-2xl group cursor-pointer z-10 shadow-2xl border-2 border-white/5"
              style={{ willChange: 'clip-path, transform' }}
            >
              <img
                src={aboutConfig.image2}
                alt={aboutConfig.image2Alt}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Author image - floating */}
            <div
              ref={authorImageRef}
              className="absolute -bottom-8 left-8 w-24 h-24 lg:w-32 lg:h-32 z-20"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black shadow-2xl">
                <img
                  src={aboutConfig.authorImage}
                  alt={aboutConfig.authorName}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Status indicator */}
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black animate-pulse" />
            </div>
          </div>

          {/* Right column - Content */}
          <div className="lg:col-span-7 flex flex-col justify-center pt-16 lg:pt-0">
            {/* Section title */}
            <h2
              ref={titleRef}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="title-line block mb-2">
                {aboutConfig.titleLine1}
              </span>
              <span className="title-line block text-white/80">
                {aboutConfig.titleLine2}
              </span>
            </h2>

            {/* Red accent line */}
            <div
              ref={lineRef}
              className="h-[3px] bg-gradient-to-r from-red-500 to-red-500/0 mb-8 rounded-full"
              style={{ willChange: 'width' }}
            />

            {/* About text */}
            <div ref={textRef} className="mb-8">
              {descriptionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base lg:text-lg text-white/70 leading-relaxed mb-4"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Skills section */}
            <div ref={skillsRef} className="mb-10">
              <h3 className="text-sm uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Info cards */}
            <div ref={infoCardsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="info-card flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-xs text-white/40">Location</p>
                  <p className="text-sm text-white">Nigeria</p>
                </div>
              </div>

              <div className="info-card flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-white/40">Email</p>
                  <p className="text-sm text-white">victorejiki@gmail.com</p>
                </div>
              </div>

              <div className="info-card flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-white/40">Availability</p>
                  <p className="text-sm text-white">Open to Work</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
