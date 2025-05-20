
import { TherapistProfileData } from "@/types/schema";

// Site-wide configuration
export const siteConfig = {
  name: "A Healthier You Counseling Center",
  description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
  url: "https://ahycc.com",
  ogImage: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  
  // Contact information
  contact: {
    address: {
      street: "10751 S. Saginaw Street, Suite L",
      city: "Grand Blanc",
      state: "MI",
      zip: "48439",
      country: "US"
    },
    phone: {
      display: "(866) 227-2708",
      value: "+18662272708",
      local: {
        display: "(810) 207-5384",
        value: "+18102075384"
      }
    },
    fax: {
      display: "(866) 228-0042",
      value: "+18662280042"
    },
    email: "help@ahycc.com",
    hours: {
      weekdays: "9:00 AM - 5:00 PM",
      saturday: "By appointment",
      sunday: "Closed",
      schema: "Mo,Tu,We,Th,Fr 09:00-17:00"
    },
    location: {
      latitude: "42.927563",
      longitude: "-83.628977",
      googleMapsUrl: "https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439"
    }
  },
  
  // External service URLs
  services: {
    scheduling: "https://ahealthieryoucounselingcenter.clientsecure.me",
    therapyPortal: "https://portal.monarchtherapy.com/",
    telehealth: "https://doxy.me/ahealthieryou"
  },
  
  // Social media profiles
  social: {
    facebook: "https://facebook.com/ahealthieryoucounselingcenter",
    instagram: "https://instagram.com/ahealthieryoucounseling",
    psychologyToday: "https://www.psychologytoday.com/profile/123456",
    therapyDen: "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi",
    monarch: "https://www.monarchtherapy.com/therapist/kevin-stachowiak"
  },
  
  // Insurance information
  insurance: {
    accepted: [
      "Blue Cross Blue Shield",
      "Blue Care Network",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Meridian",
      "Optum",
      "Beacon Health Options",
      "McLaren Health Plan"
    ],
    selfPay: {
      initialAssessment: 150,
      followUpSession: 120,
      slidingScale: true
    }
  }
};

// Therapist information
export const therapistInfo: TherapistProfileData = {
  "@type": "Person",
  name: "Kevin B. Stachowiak",
  description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
  image: "/portrait-bottom-right-maspdqw7.png",
  jobTitle: "Licensed Masters Social Worker (LMSW)",
  worksFor: {
    "@type": "Organization",
    name: "A Healthier You Counseling Center",
    url: "https://ahycc.com"
  },
  knowsAbout: [
    "Depression Therapy",
    "Anxiety Treatment",
    "LGBTQ+ Affirming Care",
    "Mental Health Counseling"
  ],
  hasCredential: [
    "MSW - Master of Social Work",
    "LMSW - Licensed Masters Social Worker"
  ],
  url: "https://ahycc.com/about",
  telephone: "+18662272708",
  email: "help@ahycc.com"
};

// SEO configuration
export const seoConfig = {
  titleTemplate: "%s | A Healthier You Counseling Center",
  defaultTitle: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
  defaultDescription: "A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Specializing in depression, anxiety, and LGBTQ+ affirming care.",
  defaultKeywords: [
    "therapy",
    "mental health",
    "counseling",
    "Grand Blanc",
    "Michigan",
    "depression",
    "anxiety",
    "LGBTQ affirming",
    "telehealth"
  ]
};

// Navigation structure
export const navigationConfig = {
  mainNav: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { 
      title: "Services", 
      href: "/services",
      children: [
        { title: "Depression & Anxiety", href: "/services/depression-anxiety" },
        { title: "Gender-Affirming Care", href: "/services/transgender-care" },
        { title: "Telehealth", href: "/telehealth" },
        { title: "Therapy Approaches", href: "/therapy-approaches" }
      ]
    },
    { title: "Resources", href: "/resources" },
    { title: "Blog", href: "/blog" },
    { title: "FAQ", href: "/faq" },
    { title: "Contact", href: "/contact" }
  ],
  footerNav: {
    services: [
      { title: "Depression & Anxiety", href: "/services/depression-anxiety" },
      { title: "Gender-Affirming Care", href: "/services/transgender-care" },
      { title: "Telehealth", href: "/telehealth" },
      { title: "Individual Therapy", href: "/services#individual" }
    ],
    resources: [
      { title: "Michigan Resources", href: "/resources/michigan" },
      { title: "Anxiety Toolkit", href: "/resources/anxiety-toolkit" },
      { title: "Depression Recovery", href: "/resources/depression-recovery" },
      { title: "Self-Care Strategies", href: "/resources/self-care" }
    ],
    clientInfo: [
      { title: "New Clients", href: "/new-clients" },
      { title: "Insurance & Fees", href: "/insurance-fees" },
      { title: "Mental Health Assessments", href: "/mental-health-assessments" },
      { title: "Schedule Appointment", href: "https://ahealthieryoucounselingcenter.clientsecure.me", external: true }
    ]
  }
};

// Crisis resources
export const crisisResources = [
  {
    name: "National Suicide Prevention Lifeline",
    phone: "988",
    url: "https://988lifeline.org/",
    description: "24/7 support for people in distress"
  },
  {
    name: "Crisis Text Line",
    phone: "Text HOME to 741741",
    url: "https://www.crisistextline.org/",
    description: "24/7 text support with a crisis counselor"
  },
  {
    name: "Michigan Crisis and Access Line",
    phone: "1-844-44-MICAL (1-844-446-4225)",
    url: "https://www.michigan.gov/mdhhs/adult-child-serv/mentalhealth/crisis",
    description: "Michigan's statewide crisis and access line"
  },
  {
    name: "Trevor Project (LGBTQ+ Youth)",
    phone: "1-866-488-7386",
    url: "https://www.thetrevorproject.org/",
    description: "Crisis support for LGBTQ+ young people"
  }
];
