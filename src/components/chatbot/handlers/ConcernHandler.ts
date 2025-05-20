
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleConcernDuration(this: ActionProviderInstance, duration: string) {
  // Update state with concern duration
  this.setState((prevState) => ({
    ...prevState,
    userInfo: {
      ...prevState.userInfo,
      concernDuration: duration
    }
  }));

  const message = this.createChatBotMessage(
    "Thank you for sharing that. How would you describe the severity of your symptoms?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Mild - Noticeable but manageable", value: "mild" },
          { text: "Moderate - Affecting daily life", value: "moderate" },
          { text: "Significant - Major impact on functioning", value: "severe" }
        ]
      },
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleConcernSeverity(this: ActionProviderInstance, severity: string) {
  // Update state with concern severity
  this.setState((prevState) => ({
    ...prevState,
    userInfo: {
      ...prevState.userInfo,
      concernLevel: severity
    }
  }));

  let recommendationMessage;
  
  if (severity === "severe") {
    recommendationMessage = "Based on what you've shared, I recommend scheduling an appointment as soon as possible. Kevin has experience helping clients with significant symptoms like yours.";
  } else if (severity === "moderate") {
    recommendationMessage = "Based on what you've shared, scheduling an appointment in the next week or two would be beneficial. Kevin can help you develop strategies to manage your symptoms.";
  } else {
    recommendationMessage = "Based on what you've shared, therapy could be helpful in preventing your symptoms from worsening and developing good coping strategies.";
  }

  const message = this.createChatBotMessage(
    recommendationMessage,
    {
      delay: 500,
    }
  );

  const scheduleMessage = this.createChatBotMessage(
    "Would you like to schedule an appointment now or provide your contact information for us to reach out to you?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Schedule now", value: "schedule_now" },
          { text: "Provide contact info", value: "contact_info" }
        ]
      },
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(scheduleMessage);
  }, 1000);
}
