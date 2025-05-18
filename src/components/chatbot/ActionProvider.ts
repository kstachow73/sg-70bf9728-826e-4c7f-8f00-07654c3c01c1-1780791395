
class ActionProvider {
  createChatBotMessage;
  setState;
  createClientMessage;

  constructor(createChatBotMessage, setStateFunc, createClientMessage) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.createClientMessage = createClientMessage;
  }

  handleGreeting() {
    const message = this.createChatBotMessage(
      "Hello! I'm an automated assistant for A Healthier You Counseling Center. I can provide general information about our services, help with scheduling, or answer basic questions. How can I assist you today?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule an appointment", value: "schedule" },
            { text: "Learn about services", value: "services" },
            { text: "Insurance questions", value: "insurance" },
            { text: "Office location", value: "location" }
          ]
        },
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleCrisis() {
    const message = this.createChatBotMessage(
      "I notice you may be in distress. This chatbot is not equipped to handle crisis situations. If you're experiencing a mental health emergency, please use these resources immediately:",
      {
        widget: "crisisResources",
        delay: 300,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "For non-emergency support, please call our office at (866) 227-2708 during business hours to speak with our staff.",
      {
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleScheduling() {
    const message = this.createChatBotMessage(
      "You can schedule an appointment with Kevin in several ways:",
      {
        widget: "schedulingOptions",
        delay: 500,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "What type of appointment are you interested in?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Individual Therapy", value: "individual" },
            { text: "Telehealth Session", value: "telehealth" },
            { text: "Depression & Anxiety", value: "depression" },
            { text: "Gender-Affirming Care", value: "transgender" },
            { text: "Initial Consultation", value: "consultation" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleAppointmentTypeSelected(type) {
    const appointmentTypes = {
      individual: "Individual Therapy",
      telehealth: "Telehealth Session",
      depression: "Depression & Anxiety Treatment",
      transgender: "Gender-Affirming Care",
      consultation: "Initial Consultation"
    };

    // Update state with selected appointment type
    this.setState((prevState) => ({
      ...prevState,
      userInfo: {
        ...prevState.userInfo,
        appointmentType: type
      }
    }));

    const message = this.createChatBotMessage(
      `Great! ${appointmentTypes[type]} is a good choice. To help verify your insurance coverage, could you share which insurance provider you have?`,
      {
        widget: "insuranceVerification",
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleInsuranceSelected(provider) {
    // Update state with selected insurance
    this.setState((prevState) => ({
      ...prevState,
      userInfo: {
        ...prevState.userInfo,
        insuranceProvider: provider
      }
    }));

    let message;
    
    if (provider === "I don't have insurance") {
      message = this.createChatBotMessage(
        "We offer self-pay options for clients without insurance. Our standard rates are $150 for an initial assessment and $120 for follow-up sessions. We also offer a sliding scale for those who qualify. Would you like to discuss payment options or schedule an appointment?",
        {
          widget: "quickReplyOptions",
          payload: {
            options: [
              { text: "Schedule appointment", value: "schedule_now" },
              { text: "Discuss payment options", value: "payment" },
              { text: "Learn about sliding scale", value: "sliding_scale" }
            ]
          },
          delay: 500,
        }
      );
    } else {
      message = this.createChatBotMessage(
        `We accept ${provider}. To help us understand your needs better, could you tell me how long you've been experiencing your current concerns?`,
        {
          widget: "quickReplyOptions",
          payload: {
            options: [
              { text: "Less than 1 month", value: "recent" },
              { text: "1-3 months", value: "short" },
              { text: "3-12 months", value: "medium" },
              { text: "More than 1 year", value: "long" }
            ]
          },
          delay: 500,
        }
      );
    }

    this.addMessageToState(message);
  }

  handleConcernDuration(duration) {
    // Update state with concern duration
    this.setState((prevState) => ({
      ...prevState,
      userInfo: {
        ...prevState.userInfo,
        concernDuration: duration
      }
    }));

    const message = this.createChatBotMessage(
      "Thank you for sharing that. How would you describe the severity of your symptoms?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Mild - Noticeable but manageable", value: "mild" },
            { text: "Moderate - Affecting daily life", value: "moderate" },
            { text: "Significant - Major impact on functioning", value: "severe" }
          ]
        },
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleConcernSeverity(severity) {
    // Update state with concern severity
    this.setState((prevState) => ({
      ...prevState,
      userInfo: {
        ...prevState.userInfo,
        concernLevel: severity
      }
    }));

    let recommendationMessage;
    
    if (severity === "severe") {
      recommendationMessage = "Based on what you've shared, I recommend scheduling an appointment as soon as possible. Kevin has experience helping clients with significant symptoms like yours.";
    } else if (severity === "moderate") {
      recommendationMessage = "Based on what you've shared, scheduling an appointment in the next week or two would be beneficial. Kevin can help you develop strategies to manage your symptoms.";
    } else {
      recommendationMessage = "Based on what you've shared, therapy could be helpful in preventing your symptoms from worsening and developing good coping strategies.";
    }

    const message = this.createChatBotMessage(
      recommendationMessage,
      {
        delay: 500,
      }
    );

    const scheduleMessage = this.createChatBotMessage(
      "Would you like to schedule an appointment now or provide your contact information for us to reach out to you?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule now", value: "schedule_now" },
            { text: "Provide contact info", value: "contact_info" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(scheduleMessage);
    }, 1000);
  }

  handleScheduleNow() {
    const message = this.createChatBotMessage(
      "Great! You can schedule an appointment directly through our secure online portal. This will allow you to see all available times and choose what works best for you.",
      {
        delay: 500,
      }
    );

    const linkMessage = this.createChatBotMessage(
      "Click here to access our scheduling system: https://ahealthieryoucounselingcenter.clientsecure.me",
      {
        delay: 1000,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "Is there anything else I can help you with today?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Ask another question", value: "more_info" },
            { text: "That's all, thanks", value: "goodbye" }
          ]
        },
        delay: 2000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(linkMessage);
      setTimeout(() => {
        this.addMessageToState(followUpMessage);
      }, 1000);
    }, 1000);
  }

  handleContactInfo() {
    const message = this.createChatBotMessage(
      "I'd be happy to take your contact information so we can reach out to you about scheduling an appointment. Please fill out this quick form:",
      {
        widget: "contactForm",
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleServices() {
    const message = this.createChatBotMessage(
      "Kevin specializes in treating mental health concerns. His services include:",
      {
        delay: 500,
      }
    );

    const servicesMessage = this.createChatBotMessage(
      "• Depression & Anxiety Treatment\n• Individual Therapy\n• Gender-Affirming Care\n• Telehealth Services\n\nWhich service would you like to learn more about?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Depression & Anxiety", value: "depression_info" },
            { text: "Individual Therapy", value: "individual_info" },
            { text: "Gender-Affirming Care", value: "transgender_info" },
            { text: "Telehealth", value: "telehealth_info" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(servicesMessage);
    }, 1000);
  }

  handleServiceInfo(service) {
    let message;
    
    switch(service) {
      case "depression_info":
        message = this.createChatBotMessage(
          "Kevin specializes in evidence-based approaches for depression and anxiety, including Cognitive Behavioral Therapy (CBT) and mindfulness techniques. He helps clients identify thought patterns, develop coping strategies, and build resilience. Many clients experience significant symptom reduction within 8-12 sessions.",
          {
            delay: 500,
          }
        );
        break;
      case "individual_info":
        message = this.createChatBotMessage(
          "Individual therapy provides one-on-one support tailored to your specific needs and goals. Kevin creates a safe, non-judgmental space where you can explore your concerns, gain insights, and develop practical skills for managing life's challenges. Sessions typically last 50 minutes and are scheduled weekly or bi-weekly.",
          {
            delay: 500,
          }
        );
        break;
      case "transgender_info":
        message = this.createChatBotMessage(
          "Kevin provides affirming therapy for individuals exploring gender identity or transitioning. Services include support during all stages of transition, letters for gender-affirming medical care following WPATH Standards of Care, and assistance navigating social and family aspects of transition. The practice is committed to LGBTQ+ affirming care.",
          {
            delay: 500,
          }
        );
        break;
      case "telehealth_info":
        message = this.createChatBotMessage(
          "Telehealth sessions offer the same quality care as in-person therapy but from the comfort of your home. Sessions are conducted through a secure, HIPAA-compliant platform that's easy to use. All you need is a private space, reliable internet connection, and a device with a camera and microphone.",
          {
            delay: 500,
          }
        );
        break;
      default:
        message = this.createChatBotMessage(
          "I don't have specific information about that service. Would you like to ask about another service or schedule an appointment to discuss your needs?",
          {
            widget: "quickReplyOptions",
            payload: {
              options: [
                { text: "Schedule appointment", value: "schedule" },
                { text: "Ask about another service", value: "services" }
              ]
            },
            delay: 500,
          }
        );
    }

    const followUpMessage = this.createChatBotMessage(
      "Would you like to schedule an appointment to discuss this service?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Yes, schedule now", value: "schedule_now" },
            { text: "Provide contact info", value: "contact_info" },
            { text: "Not right now", value: "more_info" }
          ]
        },
        delay: 1500,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1500);
  }

  handleInsurance() {
    const message = this.createChatBotMessage(
      "Kevin accepts many major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more. Which insurance provider do you have?",
      {
        widget: "insuranceVerification",
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleLocation() {
    const message = this.createChatBotMessage(
      "A Healthier You Counseling Center is located at:\n\n10751 S. Saginaw Street, Suite L\nGrand Blanc, MI 48439\n\nPhone: (866) 227-2708 (Toll Free)\nLocal: (810) 207-5384\nFax: (866) 228-0042\nEmail: help@ahycc.com\n\nOffice Hours:\nMonday-Friday: 9:00 AM - 5:00 PM\nSaturday: By appointment\nSunday: Closed",
      {
        delay: 500,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "Would you like directions to our office or information about parking?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Get directions", value: "directions" },
            { text: "Parking information", value: "parking" },
            { text: "Schedule appointment", value: "schedule" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleDirections() {
    const message = this.createChatBotMessage(
      "You can find our office in the professional plaza on S. Saginaw Street. We're in Suite L, which is on the lower level of the building. There's a sign for 'A Healthier You Counseling Center' at the entrance.",
      {
        delay: 500,
      }
    );

    const mapMessage = this.createChatBotMessage(
      "You can view our location on Google Maps and get directions here: https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439",
      {
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(mapMessage);
    }, 1000);
  }

  handleParking() {
    const message = this.createChatBotMessage(
      "There is free parking available directly in front of our building. The parking lot is spacious and easily accessible from S. Saginaw Street. When you arrive, you can park anywhere in the lot and enter through the main entrance.",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleMentalHealth() {
    const message = this.createChatBotMessage(
      "Kevin provides evidence-based therapy for depression, anxiety, and other mental health concerns. He helps clients develop coping skills and improve overall well-being through a collaborative, strengths-based approach.",
      {
        delay: 500,
      }
    );

    const disclaimerMessage = this.createChatBotMessage(
      "Please note that this chatbot provides general information only and is not a substitute for professional mental health assessment or treatment. Each person's situation is unique and requires personalized care.",
      {
        delay: 1000,
      }
    );

    const assessmentMessage = this.createChatBotMessage(
      "Would you like to take a quick assessment to help us understand your needs better?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Yes, take assessment", value: "assessment" },
            { text: "No, just schedule", value: "schedule" }
          ]
        },
        delay: 2000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(disclaimerMessage);
      setTimeout(() => {
        this.addMessageToState(assessmentMessage);
      }, 1000);
    }, 1000);
  }

  handleTelehealth() {
    const message = this.createChatBotMessage(
      "Kevin offers convenient and confidential telehealth sessions for those unable to attend in-person appointments. These virtual sessions are conducted through a secure, HIPAA-compliant platform and are equally effective for most clients. Telehealth provides flexibility while maintaining the same quality of care as in-office sessions.",
      {
        delay: 500,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "Would you like information about scheduling a telehealth appointment?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Yes, schedule telehealth", value: "telehealth_schedule" },
            { text: "Technical requirements", value: "telehealth_tech" },
            { text: "Insurance coverage", value: "telehealth_insurance" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleTelehealthTech() {
    const message = this.createChatBotMessage(
      "For telehealth sessions, you'll need:\n\n• A private, quiet space\n• Reliable internet connection\n• Device with camera and microphone (smartphone, tablet, or computer)\n• Updated browser (Chrome or Firefox recommended)\n\nBefore your first session, you'll receive a link to test your connection and equipment. The platform is user-friendly and designed to be easy to use.",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleTelehealthInsurance() {
    const message = this.createChatBotMessage(
      "Most insurance plans cover telehealth sessions the same way they cover in-person visits, especially since the COVID-19 pandemic. Michigan has strong telehealth parity laws that require insurance companies to reimburse telehealth services. We can verify your specific coverage before your first appointment.",
      {
        delay: 500,
      }
    );

    const followUpMessage = this.createChatBotMessage(
      "Would you like to schedule a telehealth appointment or check if your insurance covers telehealth?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule telehealth", value: "telehealth_schedule" },
            { text: "Check insurance", value: "insurance" }
          ]
        },
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleAboutTherapist() {
    const message = this.createChatBotMessage(
      "Kevin B. Stachowiak, MSW, LMSW is a Licensed Masters Social Worker with specialized training in mental health treatment. He brings extensive experience to his practice at A Healthier You Counseling Center in Grand Blanc, Michigan. His approach combines evidence-based techniques with compassionate, client-centered care, treating the whole person by addressing both symptoms and underlying causes of mental health challenges.",
      {
        delay: 500,
      }
    );

    const approachMessage = this.createChatBotMessage(
      "Kevin's therapeutic approach is collaborative and strengths-based. He draws from several evidence-based modalities including Cognitive Behavioral Therapy (CBT), mindfulness practices, and solution-focused techniques. He creates a safe, affirming space for all clients, regardless of background, identity, or life circumstances.",
      {
        delay: 1500,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(approachMessage);
    }, 1500);
  }

  handlePrivacyQuestion() {
    const message = this.createChatBotMessage(
      "Your privacy is important to us. All therapy sessions and clinical information are protected under HIPAA privacy laws. This chatbot is designed to provide general information only and does not collect or store personal health information.",
      {
        widget: "privacyNotice",
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleFAQs() {
    const message = this.createChatBotMessage(
      "Here are answers to some frequently asked questions about our services:",
      {
        widget: "commonFAQs",
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleFollowUp() {
    // Simulate retrieving user info from localStorage or CRM
    let userName = "there";
    if (typeof window !== "undefined") {
      try {
        const storedContact = localStorage.getItem("chatbot_contact");
        if (storedContact) {
          const contactInfo = JSON.parse(storedContact);
          if (contactInfo.name) {
            userName = contactInfo.name.split(" ")[0];
          }
        }
      } catch (error) {
        console.error("Error retrieving contact info:", error);
      }
    }

    const message = this.createChatBotMessage(
      `Thanks for chatting with us, ${userName}! Your information has been received, and someone from our team will be in touch with you soon. Is there anything else I can help you with today?`,
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Ask another question", value: "more_info" },
            { text: "That's all, thanks", value: "goodbye" }
          ]
        },
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleRequestFollowup() {
    const message = this.createChatBotMessage(
      "I'll make sure someone from our team reaches out to you soon. What's the best way to contact you?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Email", value: "email_followup" },
            { text: "Phone", value: "phone_followup" },
            { text: "Text message", value: "text_followup" }
          ]
        },
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleFollowupMethod(method) {
    // Update state with preferred contact method
    this.setState((prevState) => ({
      ...prevState,
      userInfo: {
        ...prevState.userInfo,
        contactMethod: method.replace("_followup", "")
      }
    }));

    const message = this.createChatBotMessage(
      `Great! To help us reach you, could you provide your ${method.includes("email") ? "email address" : "phone number"}?`,
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleGoodbye() {
    const message = this.createChatBotMessage(
      "Thank you for chatting with us today! If you have any more questions in the future, feel free to return to this chat or contact our office directly at (866) 227-2708. Have a great day!",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleDefault() {
    const message = this.createChatBotMessage(
      "I'm not sure I understand. As an automated assistant, I can provide general information about Kevin's services, scheduling appointments, or contact information. How can I help you today?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule appointment", value: "schedule" },
            { text: "Learn about services", value: "services" },
            { text: "Insurance questions", value: "insurance" },
            { text: "Office location", value: "location" }
          ]
        },
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  addMessageToState(message) {
    this.setState((prevState) => ({
      ...prevState,
      messages: [...prevState.messages, message],
    }));
  }
}

export default ActionProvider;
