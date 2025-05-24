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
    this.createClient