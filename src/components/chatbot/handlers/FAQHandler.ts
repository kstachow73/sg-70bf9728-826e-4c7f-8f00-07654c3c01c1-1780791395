
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleFAQs(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Here are some frequently asked questions about our services:",
    {
      widget: "commonFAQs",
      delay: 500,
    }
  );

  const followUpMessage = this.createChatBotMessage(
    "Do you have a specific question I can help with?",
    {
      delay: 1500,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(followUpMessage);
  }, 1500);
}
