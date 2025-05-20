
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleCrisis(this: ActionProviderInstance) {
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
