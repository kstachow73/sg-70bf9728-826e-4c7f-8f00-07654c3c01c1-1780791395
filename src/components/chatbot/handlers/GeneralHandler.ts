
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleGoodbye(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Thank you for chatting with us today! If you have any other questions or would like to schedule an appointment, feel free to reach out again. Have a great day!",
    {
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleDefault(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "I'm not sure I understand. As an automated assistant, I have some limitations. Would you like to:",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Schedule appointment", value: "schedule" },
          { text: "Learn about services", value: "services" },
          { text: "Contact the office", value: "contact_info" }
        ]
      },
      delay: 500,
    }
  );

  this.addMessageToState(message);
}
