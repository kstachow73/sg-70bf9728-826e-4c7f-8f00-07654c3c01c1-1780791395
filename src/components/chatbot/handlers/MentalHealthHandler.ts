
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleMentalHealth(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Mental health is just as important as physical health. It includes our emotional, psychological, and social well-being, affecting how we think, feel, and act. Taking care of your mental health is essential for overall wellness.",
    {
      delay: 500,
    }
  );

  const resourcesMessage = this.createChatBotMessage(
    "Would you like to learn about common mental health concerns or resources available to support mental wellness?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Common concerns", value: "mental_health_concerns" },
          { text: "Wellness resources", value: "mental_health_resources" }
        ]
      },
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(resourcesMessage);
  }, 1000);
}
