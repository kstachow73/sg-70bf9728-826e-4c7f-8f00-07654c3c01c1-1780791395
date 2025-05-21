
export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: any) => any;
  createClientMessage: (message: string, options?: any) => any;
  setState: (setter: (prevState: any) => any) => void;
  addMessageToState: (message: any) => void;
  setChatbotMessage: (message: string) => void;
  addWidget: (widgetName: string, widgetData?: any) => void;
}
