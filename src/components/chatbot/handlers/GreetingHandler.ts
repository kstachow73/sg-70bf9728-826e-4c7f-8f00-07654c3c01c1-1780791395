
import { ActionProvider } from "@/types/chatbot";
import { QuickReplyOption } from "@/types/chatbot";

export function handleGreeting(this: ActionProvider, { message }: { message?: string }) {
  const quickReplyOptions: QuickReplyOption[] = [
    { text: "Schedule Appointment", value: "schedule", action: "handleScheduling" },
    { text: "Insurance Questions", value: "insurance", action: "handleInsurance" },
    { text: "Services Offered", value: "services", action: "handleServices" },
    { text: "Location & Directions", value: "location", action: "handleLocation" }
  ];

  const greetingMessage = this.createChatBotMessage(
    message || "Hi there! I'm the virtual assistant for A Healthier You Counseling Center. How can I help you today?",
    {
      widget: "quickReplies",
      payload: {
        options: quickReplyOptions
      },
      delay: 500
    }
  );

  this.addMessageToState(greetingMessage);
}
