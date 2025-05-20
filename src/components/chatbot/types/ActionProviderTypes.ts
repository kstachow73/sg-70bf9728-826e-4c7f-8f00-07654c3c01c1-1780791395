
import { ActionProvider } from "@/types/chatbot";
import { UserInfo, QuickReplyOption } from "@/types/chatbot";

export interface ActionHandlerProps {
  message?: string;
  options?: QuickReplyOption[];
  userInfo?: Partial<UserInfo>;
  [key: string]: any;
}

export type ActionHandler = (this: ActionProvider, props: ActionHandlerProps) => void;
