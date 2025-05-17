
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
      "Hello! I'm Kevin's virtual assistant. How can I help you today? I can provide information about services, scheduling appointments, or answer questions about mental health treatment.",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleCrisis() {
    const message = this.createChatBotMessage(
      "I notice you may be in distress. If you're experiencing a mental health emergency or crisis, please call 988 for the Suicide & Crisis Lifeline, text HOME to 741741 for the Crisis Text Line, or call 911. These services are available 24/7.",
      {
        widget: "crisisResources",
        delay: 300,
      }
    );

    this.addMessageToState(message);
  }

  handleScheduling() {
    const message = this.createChatBotMessage(
      "You can schedule an appointment with Kevin in several ways:",
      {
        widget: "schedulingOptions",
        delay: 500,
      }
    );

    this.addMessageToState(message);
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
      "Kevin accepts many major insurance plans. For specific information about your coverage, please contact the office with your insurance details at (866) 227-2708 or email help@ahycc.com. Self-pay options and superbills for out-of-network reimbursement are also available.",
      {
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

    this.addMessageToState(message);
  }

  handleSubstanceUse() {
    const message = this.createChatBotMessage(
      "While Kevin has experience with substance use concerns, he currently focuses on providing therapy for mental health issues like depression and anxiety. He can help with developing coping skills and improving overall well-being through evidence-based approaches. Would you like to learn more about his approach or schedule a consultation?",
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

    this.addMessageToState(message);
  }

  handleTelehealth() {
    const message = this.createChatBotMessage(
      "Kevin offers convenient and confidential telehealth sessions for those unable to attend in-person appointments. These virtual sessions are conducted through a secure platform and are equally effective for most clients. Telehealth provides flexibility while maintaining the same quality of care as in-office sessions. Would you like to know more about telehealth options or schedule a telehealth appointment?",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleAboutTherapist() {
    const message = this.createChatBotMessage(
      "Kevin B. Stachowiak is a Licensed Master Social Worker (LMSW) with specialized training in mental health treatment. He brings extensive experience to his practice at A Healthier You Counseling Center in Grand Blanc, Michigan. His approach combines evidence-based techniques with compassionate, client-centered care, treating the whole person by addressing both symptoms and underlying causes of mental health challenges.",
      {
        delay: 500,
      }
    );

    this.addMessageToState(message);
  }

  handleDefault() {
    const message = this.createChatBotMessage(
      "I'm not sure I understand. You can ask me about Kevin's services, scheduling appointments, mental health therapy, insurance, or contact information. How can I help you today?",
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
