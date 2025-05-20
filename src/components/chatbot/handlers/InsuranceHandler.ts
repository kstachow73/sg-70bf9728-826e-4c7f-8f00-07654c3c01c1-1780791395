
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleInsurance(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Kevin accepts many major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more. Which insurance provider do you have?",
    {
      widget: "insuranceVerification",
      delay: 500,
    }
  );

  this.addMessageToState(message);
}

export function handleInsuranceSelected(this: ActionProviderInstance, provider: string) {
  // Update state with selected insurance
  this.setState((prevState) => ({
    ...prevState,
    userInfo: {
      ...prevState.userInfo,
      insuranceProvider: provider
    }
  }));

  let message;
  
  if (provider === "I don't have insurance") {
    message = this.createChatBotMessage(
      "We offer self-pay options for clients without insurance. Our standard rates are $150 for an initial assessment and $120 for follow-up sessions. We also offer a sliding scale for those who qualify. Would you like to discuss payment options or schedule an appointment?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule appointment", value: "schedule_now" },
            { text: "Discuss payment options", value: "payment" },
            { text: "Learn about sliding scale", value: "sliding_scale" }
          ]
        },
        delay: 500,
      }
    );
  } else {
    message = this.createChatBotMessage(
      `We accept ${provider}. To help us understand your needs better, could you tell me how long you've been experiencing your current concerns?`,
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Less than 1 month", value: "recent" },
            { text: "1-3 months", value: "short" },
            { text: "3-12 months", value: "medium" },
            { text: "More than 1 year", value: "long" }
          ]
        },
        delay: 500,
      }
    );
  }

  this.addMessageToState(message);
}
