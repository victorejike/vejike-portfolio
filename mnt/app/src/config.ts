// ============================================================================
// Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Victor Ejike | Software Engineer",
  description: "Software Engineer specializing in system design, cloud computing, cybersecurity, and application development. Building secure, scalable, and high-performance applications.",
  language: "en",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "VEJIKE",
  items: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  preTitle: string;
  tagline: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
  stats: HeroStat[];
}

export const heroConfig: HeroConfig = {
  title: "VICTOR",
  subtitle: "Software Engineer & Cybersecurity Expert",
  preTitle: "Hello, I'm",
  tagline: "I craft secure, scalable backend systems and robust APIs. Specializing in Go, cloud architecture, and cybersecurity to transform your ideas into high-performance applications.",
  backgroundImage: "/hero-main.jpg",
  servicesLabel: "Go | JavaScript | Cloud | Security",
  copyright: "© 2026 Victor Ejike",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "15+", label: "Projects Completed" },
    { value: "10+", label: "Happy Clients" },
  ],
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "Transforming complex challenges into",
  titleLine2: "elegant, secure, and scalable solutions.",
  description: "I'm Victor Ejike, a passionate Software Engineer and Cybersecurity Enthusiast based in Nigeria. With expertise spanning backend development, cloud infrastructure, and system security, I help businesses build robust digital products that stand the test of time.\n\nMy journey in tech started with a curiosity about how systems work under the hood. Today, I specialize in crafting high-performance backend systems using Go and JavaScript, designing secure architectures, and implementing DevOps best practices. I believe great software is not just about writing code—it's about solving real problems with clean, maintainable, and secure solutions.",
  image1: "/about-1.jpg",
  image1Alt: "Victor working on code",
  image2: "/about-2.jpg",
  image2Alt: "System architecture visualization",
  authorImage: "/photographer.jpg",
  authorName: "Victor Ejike",
  authorBio: "Building secure, efficient, and scalable systems — one commit at a time. Based in Nigeria, working globally.",
};

// ============================================================================
// Works Section Configuration
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Selected Projects",
  subtitle: "A curated collection of my finest engineering work.",
  projects: [
    { 
      id: 1, 
      title: "ChatApp", 
      category: "Real-time Messaging", 
      image: "/work-1.jpg" 
    },
    { 
      id: 2, 
      title: "Payment Gateway API", 
      category: "FinTech", 
      image: "/work-2.jpg" 
    },
    { 
      id: 3, 
      title: "Firewall Development", 
      category: "Cybersecurity", 
      image: "/work-3.jpg" 
    },
    { 
      id: 4, 
      title: "Cloud Infrastructure", 
      category: "DevOps", 
      image: "/work-4.jpg" 
    },
  ],
};

// ============================================================================
// Services Section Configuration
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "My Expertise",
  subtitle: "Every project is an opportunity to push boundaries and deliver excellence.",
  services: [
    { 
      id: "01", 
      title: "Backend Development", 
      description: "Building robust APIs and microservices with Go and Node.js. High-performance, scalable server-side solutions.", 
      image: "/service-1.jpg" 
    },
    { 
      id: "02", 
      title: "Cybersecurity", 
      description: "Network security, firewall development, and secure coding practices. Protecting systems from threats.", 
      image: "/service-2.jpg" 
    },
    { 
      id: "03", 
      title: "Cloud & DevOps", 
      description: "AWS, Docker, Kubernetes deployment and management. CI/CD pipelines and infrastructure automation.", 
      image: "/service-3.jpg" 
    },
    { 
      id: "04", 
      title: "System Design", 
      description: "Designing scalable architectures, database optimization, and distributed systems for enterprise applications.", 
      image: "/service-4.jpg" 
    },
  ],
};

// ============================================================================
// Testimonials Section Configuration
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Client Voices",
  testimonials: [
    { 
      id: 1, 
      name: "Sarah Mitchell", 
      title: "CTO at TechVentures", 
      quote: "Victor's expertise in Go and system architecture transformed our backend infrastructure. His security-first approach gave us confidence in our platform's reliability.", 
      image: "/testimonial-1.jpg" 
    },
    { 
      id: 2, 
      name: "David Chen", 
      title: "Founder at StartupX", 
      quote: "Working with Victor was exceptional. He delivered our payment gateway API on time with outstanding code quality and comprehensive documentation.", 
      image: "/testimonial-2.jpg" 
    },
    { 
      id: 3, 
      name: "Amanda Rodriguez", 
      title: "Engineering Manager", 
      quote: "Victor's cybersecurity knowledge is impressive. He identified vulnerabilities we didn't know existed and implemented robust security measures.", 
      image: "/testimonial-3.jpg" 
    },
  ],
};

// ============================================================================
// Pricing Section Configuration
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  unit: string;
  featured: boolean;
  features: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "Collaboration",
  subtitle: "Flexible engagement models for your project needs.",
  ctaButtonText: "Get Started",
  plans: [
    { 
      id: 1, 
      name: "Consultation", 
      price: 50, 
      unit: "per hour", 
      featured: false, 
      features: [
        "Code review and optimization",
        "Architecture consultation",
        "Security assessment",
        "Technical guidance"
      ] 
    },
    { 
      id: 2, 
      name: "Project Based", 
      price: 500, 
      unit: "per project", 
      featured: true, 
      features: [
        "End-to-end development",
        "API design and implementation",
        "Documentation",
        "2 weeks support"
      ] 
    },
    { 
      id: 3, 
      name: "Retainer", 
      price: 2000, 
      unit: "per month", 
      featured: false, 
      features: [
        "Dedicated development hours",
        "Priority support",
        "Monthly code reviews",
        "Architecture planning"
      ] 
    },
  ],
};

// ============================================================================
// FAQ Section Configuration
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "FAQ",
  faqs: [
    { 
      question: "What technologies do you specialize in?", 
      answer: "I specialize in Go (Golang) for backend development, JavaScript for full-stack applications, cloud platforms (AWS), and cybersecurity practices. I'm also experienced with Docker, Kubernetes, and various database systems." 
    },
    { 
      question: "How do you approach security in your projects?", 
      answer: "Security is integrated from the start. I follow secure coding practices, implement proper authentication and authorization, conduct regular code reviews for vulnerabilities, and stay updated with the latest security threats and mitigation techniques." 
    },
    { 
      question: "What is your development process?", 
      answer: "I follow an agile approach with clear milestones and regular communication. This includes requirements gathering, architecture design, iterative development with testing, and deployment with monitoring. I believe in clean, documented, and maintainable code." 
    },
    { 
      question: "Are you available for full-time positions?", 
      answer: "I'm open to discussing full-time opportunities, contract work, and freelance projects. My flexibility allows me to adapt to different engagement models based on project requirements and company needs." 
    },
    { 
      question: "How can we get started working together?", 
      answer: "Simply reach out through the contact form or email me directly at victorejiki@gmail.com. We'll schedule a call to discuss your project requirements, timeline, and how I can help bring your vision to life." 
    },
  ],
};

// ============================================================================
// Blog Section Configuration
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "Engineering Notes",
  subtitle: "Insights from my journey in software engineering and cybersecurity.",
  allPostsLabel: "All Posts",
  readMoreLabel: "Read More",
  readTimePrefix: "Read ",
  posts: [
    { 
      id: 1, 
      title: "Building Concurrent Systems with Go", 
      excerpt: "Exploring Go's concurrency primitives and how to build high-performance systems that scale. From goroutines to channels, learn the patterns that make Go perfect for modern backend development.", 
      readTime: "8 min", 
      date: "Apr 10, 2026", 
      image: "/blog-1.jpg", 
      category: "Go" 
    },
    { 
      id: 2, 
      title: "Cybersecurity Fundamentals for Developers", 
      excerpt: "Essential security practices every developer should know. From OWASP top 10 to secure coding patterns, protect your applications from common vulnerabilities.", 
      readTime: "6 min", 
      date: "Mar 28, 2026", 
      image: "/blog-2.jpg", 
      category: "Security" 
    },
  ],
};

// ============================================================================
// Contact Section Configuration
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Let's Build Together",
  subtitle: "Have a project in mind? Let's create something extraordinary.",
  nameLabel: "Name *",
  emailLabel: "Email *",
  projectTypeLabel: "Project Type",
  projectTypePlaceholder: "Select...",
  projectTypeOptions: [
    { value: "backend", label: "Backend Development" },
    { value: "security", label: "Security Consulting" },
    { value: "cloud", label: "Cloud/DevOps" },
    { value: "fullstack", label: "Full-Stack Project" },
    { value: "consultation", label: "Technical Consultation" },
    { value: "other", label: "Other" },
  ],
  messageLabel: "Message",
  submitButtonText: "Send Message",
  image: "/contact.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "Building Secure Scalable Systems",
  marqueeHighlightChars: ["S", "S"],
  navLinks1: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#works" },
  ],
  navLinks2: [
    { label: "GitHub", href: "https://github.com/victorejike", icon: "Github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/victor-ejike-00305b34b", icon: "Linkedin" },
    { label: "Portfolio", href: "https://victorejike.github.io/vejike-dev/", icon: "Globe" },
  ],
  ctaText: "Get In Touch",
  ctaHref: "#contact",
  copyright: "© 2026 Victor Ejike. All rights reserved.",
  tagline: "Crafted with passion and clean code",
};
