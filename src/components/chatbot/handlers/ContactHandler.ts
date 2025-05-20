
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleContactInfo(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "I'd be happy to take your contact information so we can reach out to you about scheduling an appointment. Please fill out this quick form:",
    {
      widget: "contactForm",
      delay: 500,
    }
  );

  this.addMessageToState(message);
}
