
// WordPress Migration Helper Utilities
// This file contains utilities to help convert the Next.js site to WordPress

export interface WordPressPageData {
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  meta: {
    description: string;
    keywords: string;
    schema: any;
  };
  customFields: Record<string, any>;
}

export interface WordPressPostData {
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  category: string;
  tags: string[];
  meta: {
    description: string;
    keywords: string;
  };
}

// Extract all business data for WordPress custom fields
export const extractBusinessData = () => {
  return {
    business_name: "A Healthier You Counseling Center",
    therapist_name: "Kevin B. Stachowiak",
    credentials: "LMSW - Licensed Masters Social Worker",
    phone: "(866) 227-2708",
    email: "help@ahycc.com",
    address: {
      street: "10751 S. Saginaw Street, Suite L",
      city: "Grand Blanc",
      state: "MI",
      zip: "48439",
      country: "US"
    },
    coordinates: {
      latitude: "42.927563",
      longitude: "-83.628977"
    },
    hours: "Mo,Tu,We,Th,Fr 09:00-17:00",
    services: [
      {
        id: "depression-anxiety",
        title: "Depression & Anxiety",
        description: "Evidence-based therapy for mood disorders, anxiety, panic, and stress management using CBT, mindfulness, and other proven approaches.",
        slug: "depression-anxiety"
      },
      {
        id: "individual-therapy",
        title: "Individual Therapy", 
        description: "Personalized one-on-one therapy for adults facing life transitions, relationship issues, grief, trauma, and personal growth.",
        slug: "individual-therapy"
      },
      {
        id: "couples-therapy",
        title: "Couples Therapy",
        description: "Relationship counseling to improve communication, resolve conflicts, and strengthen emotional bonds between partners.",
        slug: "couples-therapy"
      },
      {
        id: "transgender-care",
        title: "Gender-Affirming Care",
        description: "Supportive therapy for gender exploration, transition support, and letters for gender-affirming medical care following WPATH standards.",
        slug: "transgender-care"
      },
      {
        id: "telehealth",
        title: "Telehealth Services",
        description: "Secure, HIPAA-compliant virtual therapy sessions offering the same quality care with added convenience and accessibility.",
        slug: "telehealth"
      }
    ],
    testimonials: [
      {
        name: "Sarah M.",
        role: "Depression & Anxiety Client",
        content: "Working with Kevin has been transformative. After struggling with depression for years, I finally feel like I have the tools to manage my mental health effectively. His compassionate approach and practical strategies have made all the difference.",
        rating: 5
      },
      {
        name: "Michael T.",
        role: "LGBTQ+ Client", 
        content: "Finding a therapist who truly understands LGBTQ+ issues was so important to me. From our first session, I felt validated and supported. The affirming environment has helped me work through identity challenges and build confidence.",
        rating: 5
      },
      {
        name: "Jennifer K.",
        role: "Anxiety Management",
        content: "The anxiety management techniques I've learned have completely changed how I handle stress. I used to have panic attacks weekly, but now I have the skills to prevent them before they start. I'm so grateful for the personalized approach.",
        rating: 5
      },
      {
        name: "David R.",
        role: "Telehealth Client",
        content: "Even through telehealth sessions, I've been able to make remarkable progress. The convenience of online therapy combined with the same quality care has been exactly what I needed. Highly recommend for anyone with a busy schedule.",
        rating: 5
      },
      {
        name: "Alex W.",
        role: "Transgender Care Client",
        content: "Finding a therapist who specializes in transgender care made all the difference in my transition journey. The knowledge, resources, and support provided helped me navigate complex emotions and practical challenges with confidence.",
        rating: 5
      }
    ],
    faqs: [
      {
        question: "What types of therapy do you offer?",
        answer: "I specialize in evidence-based therapies including Cognitive Behavioral Therapy (CBT), mindfulness-based approaches, and person-centered therapy for depression, anxiety, and LGBTQ+ affirming care."
      },
      {
        question: "Do you accept insurance?",
        answer: "Yes, I accept most major insurance plans. Please contact our office to verify your specific coverage and benefits."
      },
      {
        question: "Is telehealth available?",
        answer: "Yes, I offer secure, HIPAA-compliant telehealth sessions for clients who prefer virtual appointments or cannot attend in-person sessions."
      },
      {
        question: "How do I schedule an appointment?",
        answer: "You can schedule an appointment through our online portal at SimplePractice, call our office at (866) 227-2708, or use the contact form on our website."
      },
      {
        question: "What should I expect in my first session?",
        answer: "Your first session will focus on understanding your concerns, goals, and background. We'll discuss treatment options and create a personalized plan for your therapy journey."
      }
    ]
  };
};

// Generate WordPress page data
export const generateWordPressPages = (): WordPressPageData[] => {
  const businessData = extractBusinessData();
  
  return [
    {
      title: "Home",
      content: `
        <section class="hero-section">
          <h1>Take Your First Step Toward Healing and Growth</h1>
          <p class="tagline">"helping you to thrive, not just survive"</p>
          <p>Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.</p>
          <div class="cta-buttons">
            <a href="https://ahealthieryoucounselingcenter.clientsecure.me" class="btn btn-primary">Schedule Consultation</a>
            <a href="/services" class="btn btn-secondary">See How I Can Help</a>
          </div>
          <div class="contact-info">
            <a href="tel:+18662272708" class="phone-link">(866) 227-2708</a>
            <span class="lgbtq-affirming">LGBTQ+ Affirming Care</span>
          </div>
        </section>
        
        <section class="services-section">
          <h2>My Services</h2>
          <p>Evidence-based therapy services tailored to your unique needs, delivered with compassion and expertise.</p>
          ${businessData.services.map(service => `
            <div class="service-card">
              <h3>${service.title}</h3>
              <p>${service.description}</p>
              <a href="/services/${service.slug}" class="btn btn-outline">Learn More</a>
            </div>
          `).join('')}
        </section>
        
        <section class="testimonials-section">
          <h2>What Our Clients Say</h2>
          ${businessData.testimonials.map(testimonial => `
            <div class="testimonial-card">
              <div class="rating">${'★'.repeat(testimonial.rating)}</div>
              <blockquote>"${testimonial.content}"</blockquote>
              <cite>
                <strong>${testimonial.name}</strong>
                <span>${testimonial.role}</span>
              </cite>
            </div>
          `).join('')}
        </section>
        
        <section class="faq-section">
          <h2>Frequently Asked Questions</h2>
          ${businessData.faqs.map(faq => `
            <div class="faq-item">
              <h3>${faq.question}</h3>
              <p>${faq.answer}</p>
            </div>
          `).join('')}
        </section>
        
        <section class="contact-section">
          <h2>Ready to Start Your Journey?</h2>
          <p>Take the first step towards better mental health.</p>
          <div class="contact-info">
            <div class="contact-item">
              <h3>Phone</h3>
              <p>${businessData.phone}</p>
            </div>
            <div class="contact-item">
              <h3>Email</h3>
              <p>${businessData.email}</p>
            </div>
            <div class="contact-item">
              <h3>Location</h3>
              <p>${businessData.address.city}, ${businessData.address.state}</p>
            </div>
          </div>
        </section>
      `,
      excerpt: "Compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression, anxiety, and LGBTQ+ affirming care.",
      slug: "home",
      meta: {
        description: "A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care.",
        keywords: "therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist",
        schema: {
          "@type": "LocalBusiness",
          "name": businessData.business_name,
          "address": businessData.address,
          "telephone": businessData.phone,
          "email": businessData.email
        }
      },
      customFields: {
        hero_title: "Take Your First Step Toward Healing and Growth",
        hero_tagline: "helping you to thrive, not just survive",
        hero_description: "Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.",
        cta_primary_text: "Schedule Consultation",
        cta_primary_url: "https://ahealthieryoucounselingcenter.clientsecure.me",
        cta_secondary_text: "See How I Can Help",
        cta_secondary_url: "/services",
        phone: businessData.phone,
        email: businessData.email,
        address: JSON.stringify(businessData.address),
        services: JSON.stringify(businessData.services),
        testimonials: JSON.stringify(businessData.testimonials),
        faqs: JSON.stringify(businessData.faqs)
      }
    },
    {
      title: "About",
      content: `
        <section class="about-section">
          <h1>About ${businessData.therapist_name}</h1>
          <p>Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.</p>
          
          <div class="therapist-info">
            <h2>Professional Background</h2>
            <p>As a Licensed Masters Social Worker (LMSW), I bring compassion, expertise, and evidence-based approaches to mental health therapy. I specialize in helping individuals navigate depression, anxiety, and life transitions while providing affirming care for LGBTQ+ clients.</p>
            
            <h3>Credentials & Training</h3>
            <ul>
              <li>MSW - Master of Social Work</li>
              <li>LMSW - Licensed Masters Social Worker</li>
              <li>Specialized training in LGBTQ+ affirming care</li>
              <li>Evidence-based therapy approaches including CBT and mindfulness</li>
            </ul>
            
            <h3>Areas of Expertise</h3>
            <ul>
              <li>Depression Therapy</li>
              <li>Anxiety Treatment</li>
              <li>LGBTQ+ Affirming Care</li>
              <li>Individual Therapy</li>
              <li>Couples Therapy</li>
              <li>Telehealth Services</li>
            </ul>
          </div>
        </section>
      `,
      excerpt: "Learn about Kevin B. Stachowiak, LMSW, a Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care.",
      slug: "about",
      meta: {
        description: "Learn about Kevin B. Stachowiak, LMSW, a Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
        keywords: "Kevin Stachowiak therapist, LMSW Grand Blanc, mental health counselor Michigan, LGBTQ+ affirming therapist",
        schema: {
          "@type": "Person",
          "name": businessData.therapist_name,
          "jobTitle": businessData.credentials,
          "worksFor": businessData.business_name
        }
      },
      customFields: {
        therapist_name: businessData.therapist_name,
        credentials: businessData.credentials,
        specialties: JSON.stringify([
          "Depression Therapy",
          "Anxiety Treatment", 
          "LGBTQ+ Affirming Care",
          "Individual Therapy",
          "Couples Therapy",
          "Telehealth Services"
        ])
      }
    }
  ];
};

// Generate CSS for WordPress theme
export const generateWordPressCSS = () => {
  return `
/* WordPress Theme CSS - Converted from Tailwind */

/* Color Variables */
:root {
  --sage-50: #f6f7f6;
  --sage-100: #e8eae8;
  --sage-200: #d1d5d1;
  --sage-300: #a8b2a8;
  --sage-400: #7a8a7a;
  --sage-500: #5a6b5a;
  --sage-600: #475547;
  --sage-700: #3a453a;
  --sage-800: #2f372f;
  --sage-900: #272d27;
  
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;
}

/* Base Styles */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: var(--gray-900);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Button Styles */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background-color: var(--sage-600);
  color: white;
}

.btn-primary:hover {
  background-color: var(--sage-700);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.btn-secondary {
  background-color: transparent;
  color: var(--sage-700);
  border: 2px solid var(--sage-400);
}

.btn-secondary:hover {
  background-color: var(--sage-50);
}

.btn-outline {
  background-color: transparent;
  color: var(--sage-700);
  border: 1px solid var(--sage-400);
}

.btn-outline:hover {
  background-color: var(--sage-50);
}

/* Hero Section */
.hero-section {
  background: linear-gradient(to bottom, var(--sage-50), white);
  padding: 4rem 0;
  text-align: center;
}

.hero-section h1 {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.hero-section .tagline {
  font-size: 1.5rem;
  color: var(--sage-700);
  font-weight: 600;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.contact-info {
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.phone-link {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: white;
  border: 1px solid var(--sage-200);
  border-radius: 9999px;
  color: var(--sage-700);
  text-decoration: none;
  font-weight: 500;
}

.phone-link:hover {
  background-color: var(--sage-50);
}

.lgbtq-affirming {
  padding: 0.75rem 1.5rem;
  background: white;
  border: 1px solid var(--sage-200);
  border-radius: 9999px;
  color: var(--gray-600);
}

/* Services Section */
.services-section {
  padding: 5rem 0;
  background-color: var(--sage-50);
}

.services-section h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.services-section > p {
  text-align: center;
  font-size: 1.25rem;
  color: var(--gray-600);
  max-width: 48rem;
  margin: 0 auto 4rem;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid var(--sage-200);
  margin-bottom: 2rem;
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.service-card h3 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.service-card p {
  color: var(--gray-600);
  margin-bottom: 1.5rem;
  line-height: 1.7;
}

/* Testimonials Section */
.testimonials-section {
  padding: 4rem 0;
  background: linear-gradient(to bottom right, #ecfdf5, #f0fdf4);
}

.testimonials-section h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 3rem;
}

.testimonial-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.rating {
  color: #fbbf24;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.testimonial-card blockquote {
  color: var(--gray-700);
  margin-bottom: 1rem;
  font-style: italic;
}

.testimonial-card cite {
  display: block;
  border-top: 1px solid var(--gray-200);
  padding-top: 1rem;
}

.testimonial-card cite strong {
  display: block;
  color: var(--gray-900);
}

.testimonial-card cite span {
  color: var(--gray-600);
  font-size: 0.875rem;
}

/* FAQ Section */
.faq-section {
  padding: 4rem 0;
}

.faq-section h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 3rem;
}

.faq-item {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid var(--gray-200);
  margin-bottom: 1rem;
}

.faq-item h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.faq-item p {
  color: var(--gray-600);
  line-height: 1.7;
}

/* Contact Section */
.contact-section {
  padding: 4rem 0;
  background: white;
}

.contact-section h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.contact-section > p {
  text-align: center;
  font-size: 1.25rem;
  color: var(--gray-600);
  margin-bottom: 3rem;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  max-width: 48rem;
  margin: 0 auto;
}

.contact-item {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid var(--sage-200);
  text-align: center;
}

.contact-item h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.contact-item p {
  color: var(--gray-600);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2rem;
  }
  
  .hero-section .tagline {
    font-size: 1.25rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .contact-info {
    flex-direction: column;
    align-items: center;
  }
  
  .services-section h2,
  .testimonials-section h2,
  .faq-section h2,
  .contact-section h2 {
    font-size: 2rem;
  }
}

/* Accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Focus styles */
.btn:focus,
.phone-link:focus {
  outline: 2px solid var(--sage-500);
  outline-offset: 2px;
}
`;
};

// Generate WordPress plugin recommendations
export const generateWordPressPluginRecommendations = () => {
  return {
    essential: [
      {
        name: "Contact Form 7",
        purpose: "Replace progressive form system",
        reason: "Handles contact forms and appointment requests"
      },
      {
        name: "Yoast SEO",
        purpose: "Replace SEO components",
        reason: "Manages meta tags, schema markup, and SEO optimization"
      },
      {
        name: "Advanced Custom Fields (ACF)",
        purpose: "Store business data",
        reason: "Manages therapist info, services, testimonials as custom fields"
      }
    ],
    recommended: [
      {
        name: "WP Chatbot",
        purpose: "Replace React chatbot",
        reason: "Provides basic chatbot functionality"
      },
      {
        name: "MonsterInsights",
        purpose: "Replace analytics system",
        reason: "Google Analytics integration for WordPress"
      },
      {
        name: "WP Rocket",
        purpose: "Performance optimization",
        reason: "Caching and performance features"
      },
      {
        name: "Testimonials Widget",
        purpose: "Display testimonials",
        reason: "Manages and displays client testimonials"
      }
    ],
    optional: [
      {
        name: "Elementor",
        purpose: "Page building",
        reason: "Visual page builder for easier content management"
      },
      {
        name: "WooCommerce",
        purpose: "If payment processing needed",
        reason: "Handle appointment payments or service bookings"
      }
    ]
  };
};

// Export all data as downloadable files
export const generateMigrationPackage = () => {
  const businessData = extractBusinessData();
  const pages = generateWordPressPages();
  const css = generateWordPressCSS();
  const plugins = generateWordPressPluginRecommendations();
  
  return {
    businessData,
    pages,
    css,
    plugins,
    migrationGuide: {
      steps: [
        "1. Install WordPress and recommended plugins",
        "2. Create custom theme or child theme",
        "3. Import business data using ACF custom fields",
        "4. Create pages using provided HTML content",
        "5. Apply CSS styles to theme",
        "6. Configure Contact Form 7 for appointment requests",
        "7. Set up Yoast SEO with provided meta data",
        "8. Import testimonials and FAQ content",
        "9. Configure SimplePractice integration",
        "10. Test all functionality and forms"
      ],
      estimatedTime: "2-3 weeks for full conversion",
      difficulty: "Intermediate to Advanced",
      requirements: [
        "WordPress hosting",
        "Basic PHP knowledge",
        "CSS/HTML skills",
        "Plugin configuration experience"
      ]
    }
  };
};
