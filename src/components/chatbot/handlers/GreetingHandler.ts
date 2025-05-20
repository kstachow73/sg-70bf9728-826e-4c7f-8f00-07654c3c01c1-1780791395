
import { ActionProviderInstance } from "../types/ActionProviderTypes";
import { QuickReplyOption } from "@/types/chatbot";

export function handleGreeting(this: ActionProviderInstance): void {
  const quickReplyOptions: QuickReplyOption[] = [
    { text: "Schedule an appointment", value: "schedule" },
    { text: "Learn about services", value: "services" },
    { text: "Insurance questions", value: "insurance" },
    { text: "Office location", value: "location" }
  ];

  const message = this.createChatBotMessage(
    "Hello! I'm an automated assistant for A Healthier You Counseling Center. I can provide general information about our services, help with scheduling, or answer basic questions. How can I assist you today?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: quickReplyOptions
      },
      delay: 500,
    }
  );

  this.addMessageToState(message);
}
