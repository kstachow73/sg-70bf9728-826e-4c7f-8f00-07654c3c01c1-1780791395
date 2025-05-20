
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handlePrivacyQuestion(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Your privacy is extremely important to us. As a mental health practice, we adhere to strict HIPAA regulations to protect your personal information and therapy records.",
    {
      delay: 500,
    }
  );

  const detailsMessage = this.createChatBotMessage(
    "Here's how we protect your privacy:\n\n• All therapy sessions and records are confidential\n• Our electronic systems are HIPAA-compliant\n• Information is only shared with your explicit consent (except in cases of imminent danger)\n• Telehealth sessions use secure, encrypted platforms",
    {
      widget: "privacyNotice",
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(detailsMessage);
  }, 1000);
}
