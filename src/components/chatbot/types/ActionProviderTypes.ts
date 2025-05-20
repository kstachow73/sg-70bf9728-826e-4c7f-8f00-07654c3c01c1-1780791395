
export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: any) => any;
  setState: (setter: (prevState: any) => any) => void;
  createClientMessage: (message: string) => any;
  addMessageToState: (message: any) => void;
}

export interface QuickReplyOption {
  text: string;
  value: string;
}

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
}
