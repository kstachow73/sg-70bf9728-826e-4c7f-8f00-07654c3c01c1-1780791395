
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleScheduling(this: ActionProviderInstance) {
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

export function handleAppointmentTypeSelected(this: ActionProviderInstance, type: string) {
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

export function handleScheduleNow(this: ActionProviderInstance) {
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
