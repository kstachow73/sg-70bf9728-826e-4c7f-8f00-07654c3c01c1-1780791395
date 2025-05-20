
import { createClientMessage } from "react-chatbot-kit";
import { ActionProvider as ActionProviderType } from "@/types/chatbot";
import { handleGreeting } from "./handlers/GreetingHandler";
import { handleCrisis } from "./handlers/CrisisHandler";
import { handleScheduling, handleAppointmentTypeSelected, handleScheduleNow } from "./handlers/SchedulingHandler";
import { handleInsurance, handleInsuranceSelected } from "./handlers/InsuranceHandler";
import { handleConcernDuration, handleConcernSeverity } from "./handlers/ConcernHandler";
import { handleContactInfo } from "./handlers/ContactHandler";
import { handleServices, handleServiceInfo } from "./handlers/ServicesHandler";
import { handleLocation, handleDirections, handleParking } from "./handlers/LocationHandler";
import { handleMentalHealth } from "./handlers/MentalHealthHandler";
import { handleTelehealth, handleTelehealthTech, handleTelehealthInsurance } from "./handlers/TelehealthHandler";
import { handleAboutTherapist } from "./handlers/TherapistHandler";
import { handlePrivacyQuestion } from "./handlers/PrivacyHandler";
import { handleFAQs } from "./handlers/FAQHandler";
import { handleFollowUp, handleRequestFollowup, handleFollowupMethod } from "./handlers/FollowupHandler";
import { handleDefault, handleGoodbye } from "./handlers/GeneralHandler";

class ActionProvider implements ActionProviderType {
  createChatBotMessage: any;
  setState: any;
  createClientMessage: any;

  constructor(createChatBotMessage: any, setStateFunc: any) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.createClientMessage = createClientMessage;
  }

  // Handler methods
  handleGreeting = handleGreeting;
  handleCrisis = handleCrisis;
  handleScheduling = handleScheduling;
  handleAppointmentTypeSelected = handleAppointmentTypeSelected;
  handleScheduleNow = handleScheduleNow;
  handleInsurance = handleInsurance;
  handleInsuranceSelected = handleInsuranceSelected;
  handleConcernDuration = handleConcernDuration;
  handleConcernSeverity = handleConcernSeverity;
  handleContactInfo = handleContactInfo;
  handleServices = handleServices;
  handleServiceInfo = handleServiceInfo;
  handleLocation = handleLocation;
  handleDirections = handleDirections;
  handleParking = handleParking;
  handleMentalHealth = handleMentalHealth;
  handleTelehealth = handleTelehealth;
  handleTelehealthTech = handleTelehealthTech;
  handleTelehealthInsurance = handleTelehealthInsurance;
  handleAboutTherapist = handleAboutTherapist;
  handlePrivacyQuestion = handlePrivacyQuestion;
  handleFAQs = handleFAQs;
  handleFollowUp = handleFollowUp;
  handleRequestFollowup = handleRequestFollowup;
  handleFollowupMethod = handleFollowupMethod;
  handleGoodbye = handleGoodbye;
  handleDefault = handleDefault;

  addMessageToState(message: any) {
    this.setState((prevState: any) => ({
      ...prevState,
      messages: [...prevState.messages, message],
    }));
  }
}

export default ActionProvider;
