
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export function handleServices(this: ActionProviderInstance) {
  const message = this.createChatBotMessage(
    "Kevin specializes in treating mental health concerns. His services include:",
    {
      delay: 500,
    }
  );

  const servicesMessage = this.createChatBotMessage(
    "• Depression & Anxiety Treatment\n• Individual Therapy\n• Gender-Affirming Care\n• Telehealth Services\n\nWhich service would you like to learn more about?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Depression & Anxiety", value: "depression_info" },
          { text: "Individual Therapy", value: "individual_info" },
          { text: "Gender-Affirming Care", value: "transgender_info" },
          { text: "Telehealth", value: "telehealth_info" }
        ]
      },
      delay: 1000,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(servicesMessage);
  }, 1000);
}

export function handleServiceInfo(this: ActionProviderInstance, service: string) {
  let message;
  
  switch(service) {
    case "depression_info":
      message = this.createChatBotMessage(
        "Kevin specializes in evidence-based approaches for depression and anxiety, including Cognitive Behavioral Therapy (CBT) and mindfulness techniques. He helps clients identify thought patterns, develop coping strategies, and build resilience. Many clients experience significant symptom reduction within 8-12 sessions.",
        {
          delay: 500,
        }
      );
      break;
    case "individual_info":
      message = this.createChatBotMessage(
        "Individual therapy provides one-on-one support tailored to your specific needs and goals. Kevin creates a safe, non-judgmental space where you can explore your concerns, gain insights, and develop practical skills for managing life's challenges. Sessions typically last 50 minutes and are scheduled weekly or bi-weekly.",
        {
          delay: 500,
        }
      );
      break;
    case "transgender_info":
      message = this.createChatBotMessage(
        "Kevin provides affirming therapy for individuals exploring gender identity or transitioning. Services include support during all stages of transition, letters for gender-affirming medical care following WPATH Standards of Care, and assistance navigating social and family aspects of transition. The practice is committed to LGBTQ+ affirming care.",
        {
          delay: 500,
        }
      );
      break;
    case "telehealth_info":
      message = this.createChatBotMessage(
        "Telehealth sessions offer the same quality care as in-person therapy but from the comfort of your home. Sessions are conducted through a secure, HIPAA-compliant platform that's easy to use. All you need is a private space, reliable internet connection, and a device with a camera and microphone.",
        {
          delay: 500,
        }
      );
      break;
    default:
      message = this.createChatBotMessage(
        "I don't have specific information about that service. Would you like to ask about another service or schedule an appointment to discuss your needs?",
        {
          widget: "quickReplyOptions",
          payload: {
            options: [
              { text: "Schedule appointment", value: "schedule" },
              { text: "Ask about another service", value: "services" }
            ]
          },
          delay: 500,
        }
      );
  }

  const followUpMessage = this.createChatBotMessage(
    "Would you like to schedule an appointment to discuss this service?",
    {
      widget: "quickReplyOptions",
      payload: {
        options: [
          { text: "Yes, schedule now", value: "schedule_now" },
          { text: "Provide contact info", value: "contact_info" },
          { text: "Not right now", value: "more_info" }
        ]
      },
      delay: 1500,
    }
  );

  this.addMessageToState(message);
  setTimeout(() => {
    this.addMessageToState(followUpMessage);
  }, 1500);
}
