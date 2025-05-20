
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleAboutTherapist(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Kevin B. Stachowiak is a Licensed Masters Social Worker (LMSW) specializing in depression, anxiety, and LGBTQ+ affirming care. He received his Master of Social Work degree and has extensive experience helping clients navigate life's challenges.",
    {
      delay: 500,
    }
  );

  const approachMessage = this.createChatBotMessage(
    "Kevin's therapeutic approach combines evidence-based techniques like Cognitive Behavioral Therapy (CBT) with a warm, empathetic style. He creates a safe, non-judgmental space where clients can explore their concerns and develop practical strategies for growth and healing.",
    {
      delay: 1000,
    }
  );

  const followUpMessage = this.createChatBotMessage(
    "Would you like to learn more about Kevin's specialties or schedule an appointment?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Learn about specialties", value: "services" },
          { text: "Schedule appointment", value: "schedule" }
        ]
      },
      delay: 1500,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(approachMessage);
    setTimeout(() => {
      this.addMessageToState(followUpMessage);
    }, 1000);
  }, 1000);
}
