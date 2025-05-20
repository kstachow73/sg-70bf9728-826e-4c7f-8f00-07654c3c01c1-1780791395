
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleLocation(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "A Healthier You Counseling Center is located at 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439. We're conveniently located in the Grand Blanc area with easy access from surrounding communities.",
    {
      delay: 500,
    }
  );

  const followUpMessage = this.createChatBotMessage(
    "Would you like directions to our office or information about parking?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Get directions", value: "directions" },
          { text: "Parking information", value: "parking" }
        ]
      },
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(followUpMessage);
  }, 1000);
}

export function handleDirections(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "You can get directions to our office using Google Maps:",
    {
      delay: 500,
    }
  );

  const linkMessage = this.createChatBotMessage(
    "https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439",
    {
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(linkMessage);
  }, 1000);
}

export function handleParking(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "We have free parking available in the lot directly in front of our building. There are typically plenty of spaces available, and the lot is well-lit for evening appointments.",
    {
      delay: 500,
    }
  );

  this.addMessageToState(message);
}
