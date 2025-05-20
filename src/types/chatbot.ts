
export interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
  concern?: string;
  concernDuration?: string;
  concernSeverity?: string;
  insurance?: string;
  preferredContact?: string;
}

export interface QuickReplyOption {
  text: string;
  value: string;
  action?: string;
}

export interface ActionProvider {
  createChatBotMessage: (message: string, options?: any) => any;
  setState: (state: any) => void;
  createClientMessage: (message: string) => any;
  addMessageToState: (message: any) => void;
  handleGreeting: (props: any) => void;
  handleCrisis: (props: any) => void;
  handleScheduling: (props: any) => void;
  handleAppointmentTypeSelected: (props: any) => void;
  handleScheduleNow: (props: any) => void;
  handleInsurance: (props: any) => void;
  handleInsuranceSelected: (props: any) => void;
  handleConcernDuration: (props: any) => void;
  handleConcernSeverity: (props: any) => void;
  handleContactInfo: (props: any) => void;
  handleServices: (props: any) => void;
  handleServiceInfo: (props: any) => void;
  handleLocation: (props: any) => void;
  handleDirections: (props: any) => void;
  handleParking: (props: any) => void;
  handleMentalHealth: (props: any) => void;
  handleTelehealth: (props: any) => void;
  handleTelehealthTech: (props: any) => void;
  handleTelehealthInsurance: (props: any) => void;
  handleAboutTherapist: (props: any) => void;
  handlePrivacyQuestion: (props: any) => void;
  handleFAQs: (props: any) => void;
  handleFollowUp: (props: any) => void;
  handleRequestFollowup: (props: any) => void;
  handleFollowupMethod: (props: any) => void;
  handleGoodbye: (props: any) => void;
  handleDefault: (props: any) => void;
}

export interface ChatbotMessage {
  type: 'bot' | 'user' | 'system';
  message: string;
  id?: string;
  widget?: string;
  loading?: boolean;
  delay?: number;
  payload?: any;
}

export interface ChatbotState {
  messages: ChatbotMessage[];
  userInfo: UserInfo;
  conversationContext: {
    lastIntent?: string;
    followUpQuestion?: string;
    appointmentType?: string;
    serviceType?: string;
    needsHumanFollowUp?: boolean;
  };
}

export interface ChatbotConfig {
  initialMessages: ChatbotMessage[];
  widgets: Record<string, any>;
  customComponents: Record<string, any>;
  botName: string;
  customStyles: Record<string, any>;
  state: ChatbotState;
}

export interface MessageParserProps {
  children: any;
  actions: ActionProvider;
}

export interface ActionProviderProps {
  createChatBotMessage: (message: string, options?: any) => any;
  setState: (state: any) => void;
  children: any;
}

export interface ChatbotProps {
  config: ChatbotConfig;
  actionProvider: any;
  messageParser: any;
}

export interface WidgetProps {
  actionProvider: ActionProvider;
  setState: (state: any) => void;
}
