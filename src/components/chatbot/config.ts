
import { createChatBotConfig, ICustomComponents, IWidget } from "react-chatbot-kit";
import { createClientMessage } from "react-chatbot-kit";
import BotAvatar from "./BotAvatar";
import SchedulingOptions from "./widgets/SchedulingOptions";
import ResourceLinks from "./widgets/ResourceLinks";
import CrisisResources from "./widgets/CrisisResources";

const config = {
  initialMessages: [
    createClientMessage("Hello! How can I assist you today?"),
  ],
  botName: "Kevin's Assistant",
  customComponents: {
    botAvatar: BotAvatar, // Corrected: Pass the component directly
  } as ICustomComponents,
  customStyles: {
    botMessageBox: {
      backgroundColor: "#de6a26",
    },
    chatButton: {
      backgroundColor: "#de6a26",
    },
  },
  widgets: [
    {
      widgetName: "schedulingOptions",
      widgetFunc: SchedulingOptions, // Corrected: Pass the component directly
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: ResourceLinks, // Corrected: Pass the component directly
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "crisisResources",
      widgetFunc: CrisisResources, // Corrected: Pass the component directly
      mapStateToProps: ["messages"],
    },
  ] as IWidget[],
  state: {
    userInfo: {
      name: "",
      concern: "",
      contactMethod: "",
    },
  },
};

export default config;
