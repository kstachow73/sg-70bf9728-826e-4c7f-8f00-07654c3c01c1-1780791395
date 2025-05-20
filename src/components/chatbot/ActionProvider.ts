
import { ActionProvider as ActionProviderType } from "@/types/chatbot";
import { handleGreeting } from "./handlers/GreetingHandler";
import { handleCrisis } from "./handlers/CrisisHandler";
import { handleScheduling, handleAppointmentTypeSelected, handleScheduleNow } from "./handlers/SchedulingHandler";
import { handleInsuranceSelected, handleInsurance } from "./handlers/InsuranceHandler";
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
import { handleGoodbye, handleDefault } from "./handlers/GeneralHandler";

class ActionProvider implements ActionProviderType {
  createChatBotMessage: ActionProviderType["createChatBotMessage"];
  setState: ActionProviderType["setState"];
  createClientMessage: ActionProviderType["createClientMessage"];

  constructor(
    createChatBotMessage: ActionProviderType["createChatBotMessage"], 
    setStateFunc: ActionProviderType["setState"], 
    createClientMessage: ActionProviderType["createClientMessage"]
  ) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.createClientMessage = createClientMessage;
    
    // Bind all handler methods to this instance
    this.handleGreeting = handleGreeting.bind(this);
    this.handleCrisis = handleCrisis.bind(this);
    this.handleScheduling = handleScheduling.bind(this);
    this.handleAppointmentTypeSelected = handleAppointmentTypeSelected.bind(this);
    this.handleScheduleNow = handleScheduleNow.bind(this);
    this.handleInsurance = handleInsurance.bind(this);
    this.handleInsuranceSelected = handleInsuranceSelected.bind(this);
    this.handleConcernDuration = handleConcernDuration.bind(this);
    this.handleConcernSeverity = handleConcernSeverity.bind(this);
    this.handleContactInfo = handleContactInfo.bind(this);
    this.handleServices = handleServices.bind(this);
    this.handleServiceInfo = handleServiceInfo.bind(this);
    this.handleLocation = handleLocation.bind(this);
    this.handleDirections = handleDirections.bind(this);
    this.handleParking = handleParking.bind(this);
    this.handleMentalHealth = handleMentalHealth.bind(this);
    this.handleTelehealth = handleTelehealth.bind(this);
    this.handleTelehealthTech = handleTelehealthTech.bind(this);
    this.handleTelehealthInsurance = handleTelehealthInsurance.bind(this);
    this.handleAboutTherapist = handleAboutTherapist.bind(this);
    this.handlePrivacyQuestion = handlePrivacyQuestion.bind(this);
    this.handleFAQs = handleFAQs.bind(this);
    this.handleFollowUp = handleFollowUp.bind(this);
    this.handleRequestFollowup = handleRequestFollowup.bind(this);
    this.handleFollowupMethod = handleFollowupMethod.bind(this);
    this.handleGoodbye = handleGoodbye.bind(this);
    this.handleDefault = handleDefault.bind(this);
  }

  addMessageToState(message: any): void {
    this.setState((prevState) => ({
      ...prevState,
      messages: [...prevState.messages, message],
    }));
  }
}

export default ActionProvider;
