
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleFollowUp(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "After your initial appointment, follow-up sessions are typically scheduled weekly or bi-weekly, depending on your needs and treatment plan. These sessions last 50 minutes and focus on working toward your therapy goals.",
    {
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleRequestFollowup(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "I'd be happy to have someone from our office follow up with you. How would you prefer to be contacted?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Phone call", value: "phone_followup" },
          { text: "Email", value: "email_followup" }
        ]
      },
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleFollowupMethod(this: ActionProviderInstance, method: string) {
  // Update state with preferred contact method
  this.setState((prevState) => ({
    ...prevState,
    userInfo: {
      ...prevState.userInfo,
      contactMethod: method
    }
  }));

  const message = this.createChatBotMessage(
    "Great! When would be the best time for us to reach out to you?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Morning (9am-12pm)", value: "morning" },
          { text: "Afternoon (12pm-5pm)", value: "afternoon" }
        ]
      },
      delay: 500,
    }
  );

  this.addMessageToState(message);
}
