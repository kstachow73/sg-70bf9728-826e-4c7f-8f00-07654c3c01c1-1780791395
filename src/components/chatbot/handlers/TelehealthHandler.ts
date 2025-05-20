
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleTelehealth(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Telehealth therapy sessions allow you to meet with Kevin virtually from the comfort of your home or any private location. These sessions are conducted through a secure, HIPAA-compliant video platform.",
    {
      delay: 500,
    }
  );

  const followUpMessage = this.createChatBotMessage(
    "Would you like to learn more about the technology requirements or insurance coverage for telehealth?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Technology requirements", value: "telehealth_tech" },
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

export function handleTelehealthTech(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "For telehealth sessions, you'll need:\n\n• A device with a camera and microphone (smartphone, tablet, or computer)\n• A stable internet connection\n• A private, quiet space where you can speak freely\n• The Doxy.me app or website (no account creation required)\n\nThe platform is easy to use - you'll simply click a link sent to you before your appointment.",
    {
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleTelehealthInsurance(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Most insurance plans now cover telehealth therapy sessions at the same rate as in-person sessions. This coverage was expanded during the COVID-19 pandemic and has largely remained in place. We can verify your specific insurance coverage before your first appointment.",
    {
      delay: 500,
    }
  );

  const followUpMessage = this.createChatBotMessage(
    "Would you like to schedule a telehealth appointment or check your insurance coverage?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Schedule telehealth", value: "telehealth" },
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
