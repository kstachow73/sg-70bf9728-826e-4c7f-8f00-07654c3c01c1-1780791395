
class MessageParser {
  actionProvider;
  state;

  constructor(actionProvider, state) {
    this.actionProvider = actionProvider;
    this.state = state;
  }

  parse(message) {
    const lowerCaseMessage = message.toLowerCase();
    
    // Check for greetings
    if (this.containsGreeting(lowerCaseMessage)) {
      return this.actionProvider.handleGreeting();
    }
    
    // Check for crisis keywords
    if (this.containsCrisisTerms(lowerCaseMessage)) {
      return this.actionProvider.handleCrisis();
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
    
    // Check for substance use related queries
    if (this.containsSubstanceUseTerms(lowerCaseMessage)) {
      return this.actionProvider.handleSubstanceUse();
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
    
    // Default response for unrecognized messages
    return this.actionProvider.handleDefault();
  }
  
  containsGreeting(message) {
    const greetings = ["hi", "hello", "hey", "howdy", "greetings", "good morning", "good afternoon", "good evening"];
    return greetings.some(greeting => message.includes(greeting));
  }
  
  containsCrisisTerms(message) {
    const crisisTerms = ["suicide", "kill myself", "end my life", "want to die", "harm myself", "emergency", "crisis", "urgent help"];
    return crisisTerms.some(term => message.includes(term));
  }
  
  containsAppointmentTerms(message) {
    const appointmentTerms = ["appointment", "schedule", "book", "session", "consultation", "meet", "availability", "when can i see", "first session"];
    return appointmentTerms.some(term => message.includes(term));
  }
  
  containsServiceTerms(message) {
    const serviceTerms = ["service", "offer", "provide", "therapy", "counseling", "treatment", "help with", "work with", "specialize"];
    return serviceTerms.some(term => message.includes(term));
  }
  
  containsInsuranceTerms(message) {
    const insuranceTerms = ["insurance", "cover", "payment", "cost", "fee", "price", "afford", "pay", "out of pocket", "blue cross", "aetna", "cigna", "united", "medicare", "medicaid"];
    return insuranceTerms.some(term => message.includes(term));
  }
  
  containsLocationTerms(message) {
    const locationTerms = ["location", "address", "office", "where", "grand blanc", "michigan", "directions", "parking", "contact", "phone", "email", "call"];
    return locationTerms.some(term => message.includes(term));
  }
  
  containsSubstanceUseTerms(message) {
    const substanceTerms = ["substance", "addiction", "alcohol", "drug", "recovery", "sober", "using", "drink", "relapse", "withdrawal", "detox"];
    return substanceTerms.some(term => message.includes(term));
  }
  
  containsMentalHealthTerms(message) {
    const mentalHealthTerms = ["depression", "anxiety", "stress", "trauma", "ptsd", "bipolar", "ocd", "mental health", "panic", "worry", "sad", "mood", "emotion"];
    return mentalHealthTerms.some(term => message.includes(term));
  }
  
  containsTelehealthTerms(message) {
    const telehealthTerms = ["telehealth", "virtual", "online", "video", "remote", "zoom", "distance", "from home"];
    return telehealthTerms.some(term => message.includes(term));
  }
  
  containsAboutTherapistTerms(message) {
    const aboutTerms = ["about you", "experience", "background", "education", "approach", "kevin", "stachowiak", "therapist", "credentials", "license", "qualifications"];
    return aboutTerms.some(term => message.includes(term));
  }
}

export default MessageParser;
