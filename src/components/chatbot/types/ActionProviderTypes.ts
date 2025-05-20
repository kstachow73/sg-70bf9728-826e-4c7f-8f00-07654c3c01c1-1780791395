
import { ChatbotState, UserInfo, QuickReplyOption } from "@/types/chatbot";

export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: any) => any;
  setState: (setter: (prevState: ChatbotState) => ChatbotState) => void;
  createClientMessage: (message: string) => any;
  addMessageToState: (message: any) => void;
}

export type { QuickReplyOption, UserInfo };
