
// Comprehensive type definitions for the chatbot system

// Message types
export interface ChatBotMessage {
  type: 'bot';
  id: string;
  message: string;
  widget?: string;
  payload?: any;
  loading?: boolean;
  delay?: number;
  withAvatar?: boolean;
}

export interface UserMessage {
  type: 'user';
  id: string;
  message: string;
}

export type Message = ChatBotMessage | UserMessage;

// Widget types
export interface WidgetRegistry {
  [key: string]: React.ComponentType<WidgetProps>;
}

export interface WidgetProps {
  payload?: any;
  setState: (setter: (prevState: ChatbotState) => ChatbotState) => void;
  actionProvider: ActionProvider;
  scrollIntoView?: () => void;
}

// Quick reply option type
export interface QuickReplyOption {
  text: string;
  value: string;
  url?: string;
  payload?: any;
}

// User information type
export interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
  appointmentType?: string;
  insuranceProvider?: string;
  concernDuration?: string;
  concernLevel?: string;
  contactMethod?: string;
  preferredTime?: string;
  message?: string;
}

// Chatbot state type
export interface ChatbotState {
  messages: Message[];
  userInfo: UserInfo;
  lastQuestionAsked?: string;
  conversationStarted: boolean;
  loading: boolean;
  error: Error | null;
}

// Action provider types
export interface ActionProvider {
  createChatBotMessage: (message: string, options?: Partial<ChatBotMessage>) => ChatBotMessage;
  setState: (setter: (prevState: ChatbotState) => ChatbotState) => void;
  createClientMessage: (message: string) => UserMessage;
  addMessageToState: (message: Message) => void;
  handleGreeting: () => void;
  handleCrisis: () => void;
  handleScheduling: () => void;
  handleAppointmentTypeSelected: (type: string) => void;
  handleScheduleNow: () => void;
  handleInsurance: () => void;
  handleInsuranceSelected: (provider: string) => void;
  handleConcernDuration: (duration: string) => void;
  handleConcernSeverity: (severity: string) => void;
  handleContactInfo: () => void;
  handleServices: () => void;
  handleServiceInfo: (service: string) => void;
  handleLocation: () => void;
  handleDirections: () => void;
  handleParking: () => void;
  handleMentalHealth: () => void;
  handleTelehealth: () => void;
  handleTelehealthTech: () => void;
  handleTelehealthInsurance: () => void;
  handleAboutTherapist: () => void;
  handlePrivacyQuestion: () => void;
  handleFAQs: () => void;
  handleFollowUp: () => void;
  handleRequestFollowup: () => void;
  handleFollowupMethod: (method: string) => void;
  handleGoodbye: () => void;
  handleDefault: () => void;
}

export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: Partial<ChatBotMessage>) => ChatBotMessage;
  setState: (setter: (prevState: ChatbotState) => ChatbotState) => void;
  createClientMessage: (message: string) => UserMessage;
  addMessageToState: (message: Message) => void;
}

// Message parser types
export interface MessageParser {
  parse: (message: string) => void;
  actionProvider: ActionProvider;
}

// Config types
export interface ChatbotConfig {
  botName: string;
  initialMessages: ChatBotMessage[];
  customStyles?: {
    botMessageBox?: React.CSSProperties;
    chatButton?: React.CSSProperties;
  };
  widgets?: WidgetRegistry;
  customComponents?: {
    header?: React.ComponentType;
    botAvatar?: React.ComponentType;
    userAvatar?: React.ComponentType;
  };
  state?: Partial<ChatbotState>;
}
