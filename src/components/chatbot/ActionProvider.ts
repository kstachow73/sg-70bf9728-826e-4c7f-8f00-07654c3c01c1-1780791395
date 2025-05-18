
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
      "Please note that this scheduling information is for general guidance only. Your actual appointment details and any health information will be handled securely in compliance with HIPAA regulations when you schedule directly.",
      {
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }

  handleServices() {
    const message = this.createChatBotMessage(
      "Kevin specializes in treating mental health concerns. His services include: \n\n• Depression & Anxiety Treatment\n• Individual Therapy\n• Family Therapy\n• Telehealth Services\n\nWould you like more information about any specific service?",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleInsurance() {
    const message = this.createChatBotMessage(
      "Kevin accepts many major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more. For specific information about your coverage, please contact our office with your insurance details at (866) 227-2708 or email help@ahycc.com. Self-pay options and superbills for out-of-network reimbursement are also available.",
      {
        delay: 500,
      }
    );

    const privacyMessage = this.createChatBotMessage(
      "Please do not share specific insurance policy numbers or other personal health information through this chat. Our staff will collect this information securely when you contact the office directly.",
      {
        widget: "privacyNotice",
        delay: 1000,
      }
    );

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(privacyMessage);
    }, 1000);
  }

  handleLocation() {
    const message = this.createChatBotMessage(
      "A Healthier You Counseling Center is located at:\n\n10751 S. Saginaw Street, Suite L\nGrand Blanc, MI 48439\n\nPhone: (866) 227-2708 (Toll Free)\nLocal: (810) 207-5384\nFax: (866) 228-0042\nEmail: help@ahycc.com\n\nOffice Hours:\nMonday-Friday: 9:00 AM - 5:00 PM\nSaturday: By appointment\nSunday: Closed",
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

    this.addMessageToState(message);
    setTimeout(() => {
      this.addMessageToState(disclaimerMessage);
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

    this.addMessageToState(message);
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
      `Thanks for chatting with us, ${userName}! Would you like me to have Kevin or someone from our team follow up with you directly about your questions?`,
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleDefault() {
    const message = this.createChatBotMessage(
      "I'm not sure I understand. As an automated assistant, I can provide general information about Kevin's services, scheduling appointments, or contact information. For specific questions about your situation, please contact our office directly at (866) 227-2708 or email help@ahycc.com.",
      {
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
