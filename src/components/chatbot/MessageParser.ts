
class MessageParser {
  actionProvider;
  state;

  constructor(actionProvider, state) {
    this.actionProvider = actionProvider;
    this.state = state;
  }

  parse(message) {
    const lowerCaseMessage = message.toLowerCase();
    
    // Check for crisis keywords - highest priority
    if (this.containsCrisisTerms(lowerCaseMessage)) {
      return this.actionProvider.handleCrisis();
    }
    
    // Check for greetings
    if (this.containsGreeting(lowerCaseMessage)) {
      return this.actionProvider.handleGreeting();
    }
    
    // Check for appointment/scheduling related queries
    if (this.containsAppointmentTerms(lowerCaseMessage)) {
      return this.actionProvider.handleScheduling();
    }
    
    // Check for service related queries
    if (this.containsServiceTerms(lowerCaseMessage)) {
      return this.actionProvider.handleServices();
    }
    
    // Check for insurance/payment related queries
    if (this.containsInsuranceTerms(lowerCaseMessage)) {
      return this.actionProvider.handleInsurance();
    }
    
    // Check for location/contact related queries
    if (this.containsLocationTerms(lowerCaseMessage)) {
      return this.actionProvider.handleLocation();
    }
    
    // Check for mental health related queries
    if (this.containsMentalHealthTerms(lowerCaseMessage)) {
      return this.actionProvider.handleMentalHealth();
    }
    
    // Check for telehealth related queries
    if (this.containsTelehealthTerms(lowerCaseMessage)) {
      return this.actionProvider.handleTelehealth();
    }
    
    // Check for about therapist queries
    if (this.containsAboutTherapistTerms(lowerCaseMessage)) {
      return this.actionProvider.handleAboutTherapist();
    }
    
    // Check for privacy/HIPAA related queries
    if (this.containsPrivacyTerms(lowerCaseMessage)) {
      return this.actionProvider.handlePrivacyQuestion();
    }
    
    // Check for FAQ requests
    if (this.containsFAQTerms(lowerCaseMessage)) {
      return this.actionProvider.handleFAQs();
    }
    
    // Check for follow-up requests
    if (this.containsFollowUpTerms(lowerCaseMessage)) {
      return this.actionProvider.handleFollowUp();
    }
    
    // Default response for unrecognized messages
    return this.actionProvider.handleDefault();
  }
  
  containsGreeting(message) {
    const greetings = ["hi", "hello", "hey", "howdy", "greetings", "good morning", "good afternoon", "good evening"];
    return greetings.some(greeting => message.includes(greeting));
  }
  
  containsCrisisTerms(message) {
    const crisisTerms = [
      "suicide", "kill myself", "end my life", "want to die", "harm myself", 
      "emergency", "crisis", "urgent help", "hurt myself", "hurting myself",
      "end it all", "no reason to live", "can't go on", "self harm", "self-harm"
    ];
    return crisisTerms.some(term => message.includes(term));
  }
  
  containsAppointmentTerms(message) {
    const appointmentTerms = [
      "appointment", "schedule", "book", "session", "consultation", 
      "meet", "availability", "when can i see", "first session", "visit",
      "time slot", "opening", "calendar"
    ];
    return appointmentTerms.some(term => message.includes(term));
  }
  
  containsServiceTerms(message) {
    const serviceTerms = [
      "service", "offer", "provide", "therapy", "counseling", "treatment", 
      "help with", "work with", "specialize", "what do you do", "what can you help with"
    ];
    return serviceTerms.some(term => message.includes(term));
  }
  
  containsInsuranceTerms(message) {
    const insuranceTerms = [
      "insurance", "cover", "coverage", "payment", "cost", "fee", "price", 
      "afford", "pay", "out of pocket", "blue cross", "aetna", "cigna", 
      "united", "medicare", "medicaid", "financial", "billing"
    ];
    return insuranceTerms.some(term => message.includes(term));
  }
  
  containsLocationTerms(message) {
    const locationTerms = [
      "location", "address", "office", "where", "grand blanc", "michigan", 
      "directions", "parking", "contact", "phone", "email", "call", "hours",
      "open", "find you", "get there"
    ];
    return locationTerms.some(term => message.includes(term));
  }
  
  containsMentalHealthTerms(message) {
    const mentalHealthTerms = [
      "depression", "anxiety", "stress", "trauma", "ptsd", "bipolar", "ocd", 
      "mental health", "panic", "worry", "sad", "mood", "emotion", "feeling down",
      "nervous", "anxious", "depressed", "overwhelmed"
    ];
    return mentalHealthTerms.some(term => message.includes(term));
  }
  
  containsTelehealthTerms(message) {
    const telehealthTerms = [
      "telehealth", "virtual", "online", "video", "remote", "zoom", 
      "distance", "from home", "telemedicine", "digital", "virtual visit"
    ];
    return telehealthTerms.some(term => message.includes(term));
  }
  
  containsAboutTherapistTerms(message) {
    const aboutTerms = [
      "about you", "experience", "background", "education", "approach", 
      "kevin", "stachowiak", "therapist", "credentials", "license", 
      "qualifications", "training", "specialty", "expertise"
    ];
    return aboutTerms.some(term => message.includes(term));
  }
  
  containsPrivacyTerms(message) {
    const privacyTerms = [
      "privacy", "confidential", "hipaa", "secure", "private", "information", 
      "data", "record", "confidentiality", "protected", "share", "disclosure"
    ];
    return privacyTerms.some(term => message.includes(term));
  }
  
  containsFAQTerms(message) {
    const faqTerms = [
      "faq", "frequently asked", "common questions", "questions", "faqs", 
      "more info", "tell me more", "learn more"
    ];
    return faqTerms.some(term => message.includes(term));
  }
  
  containsFollowUpTerms(message) {
    const followUpTerms = [
      "follow up", "call me", "contact me", "reach out", "get back to me", 
      "talk to someone", "speak to someone", "real person", "human", "therapist",
      "talk to kevin", "speak with kevin", "talk to a therapist", "speak to a therapist"
    ];
    return followUpTerms.some(term => message.includes(term));
  }
}

export default MessageParser;
