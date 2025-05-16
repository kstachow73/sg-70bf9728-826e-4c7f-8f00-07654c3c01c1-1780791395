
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
    botAvatar: (props: any) => <BotAvatar {...props} />,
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
      widgetFunc: (props: any) => <SchedulingOptions {...props} />,
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: (props: any) => <ResourceLinks {...props} />,
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "crisisResources",
      widgetFunc: (props: any) => <CrisisResources {...props} />,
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
