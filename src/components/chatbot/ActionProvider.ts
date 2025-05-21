
import { createClientMessage, createChatBotMessage } from "react-chatbot-kit";
import { ActionProviderInstance } from "./types/ActionProviderTypes";
import GreetingHandler from "./handlers/GreetingHandler";
import CrisisHandler from "./handlers/CrisisHandler";
import SchedulingHandler from "./handlers/SchedulingHandler";
import InsuranceHandler from "./handlers/InsuranceHandler";
import ConcernHandler from "./handlers/ConcernHandler";
import ContactHandler from "./handlers/ContactHandler";
import ServicesHandler from "./handlers/ServicesHandler";
import LocationHandler from "./handlers/LocationHandler";
import MentalHealthHandler from "./handlers/MentalHealthHandler";
import TelehealthHandler from "./handlers/TelehealthHandler";
import TherapistHandler from "./handlers/TherapistHandler";
import PrivacyHandler from "./handlers/PrivacyHandler";
import FAQHandler from "./handlers/FAQHandler";
import FollowupHandler from "./handlers/FollowupHandler";
import GeneralHandler from "./handlers/GeneralHandler";

class ActionProvider implements ActionProviderInstance {
  createChatBotMessage: (message: string, options?: any) => any;
  createClientMessage: (message: string, options?: any) => any;
  setState: (setter: (prevState: any) => any) => void;
  
  private greetingHandler: GreetingHandler;
  private crisisHandler: CrisisHandler;
  private schedulingHandler: SchedulingHandler;
  private insuranceHandler: InsuranceHandler;
  private concernHandler: ConcernHandler;
  private contactHandler: ContactHandler;
  private servicesHandler: ServicesHandler;
  private locationHandler: LocationHandler;
  private mentalHealthHandler: MentalHealthHandler;
  private telehealthHandler: TelehealthHandler;
  private therapistHandler: TherapistHandler;
  private privacyHandler: PrivacyHandler;
  private faqHandler: FAQHandler;
  private followupHandler: FollowupHandler;
  private generalHandler: GeneralHandler;

  constructor(
    createChatBotMessage: (message: string, options?: any) => any,
    setStateFunc: (setter: (prevState: any) => any) => void,
    createClientMessage: (message: string, options?: any) => any
  ) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.createClientMessage = createClientMessage;
    
    // Initialize handlers
    this.greetingHandler = new GreetingHandler(this);
    this.crisisHandler = new CrisisHandler(this);
    this.schedulingHandler = new SchedulingHandler(this);
    this.insuranceHandler = new InsuranceHandler(this);
    this.concernHandler = new ConcernHandler(this);
    this.contactHandler = new ContactHandler(this);
    this.servicesHandler = new ServicesHandler(this);
    this.locationHandler = new LocationHandler(this);
    this.mentalHealthHandler = new MentalHealthHandler(this);
    this.telehealthHandler = new TelehealthHandler(this);
    this.therapistHandler = new TherapistHandler(this);
    this.privacyHandler = new PrivacyHandler(this);
    this.faqHandler = new FAQHandler(this);
    this.followupHandler = new FollowupHandler(this);
    this.generalHandler = new GeneralHandler(this);
  }

  addMessageToState = (message: any) => {
    this.setState((prevState: any) => ({
      ...prevState,
      messages: [...prevState.messages, message],
      lastInteraction: Date.now()
    }));
  };

  setChatbotMessage = (message: string) => {
    this.addMessageToState(this.createChatBotMessage(message));
  };

  addWidget = (widgetName: string, widgetData?: any) => {
    const message = this.createChatBotMessage("", {
      widget: widgetName,
      widgetData
    });
    this.addMessageToState(message);
  };

  handleMessage = (message: string) => {
    // Process message through all handlers
    this.crisisHandler.handle(message);
    this.greetingHandler.handle(message);
    this.schedulingHandler.handle(message);
    this.insuranceHandler.handle(message);
    this.concernHandler.handle(message);
    this.contactHandler.handle(message);
    this.servicesHandler.handle(message);
    this.locationHandler.handle(message);
    this.mentalHealthHandler.handle(message);
    this.telehealthHandler.handle(message);
    this.therapistHandler.handle(message);
    this.privacyHandler.handle(message);
    this.faqHandler.handle(message);
    this.followupHandler.handle(message);
    
    // General handler should be last as a fallback
    this.generalHandler.handle(message);
  };
}

export default ActionProvider;
