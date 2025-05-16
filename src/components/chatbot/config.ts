
import { createChatBotConfig } from "react-chatbot-kit";
import { createClientMessage } from "react-chatbot-kit";
import BotAvatar from "./BotAvatar";
import SchedulingOptions from "./widgets/SchedulingOptions";
import ResourceLinks from "./widgets/ResourceLinks";
import CrisisResources from "./widgets/CrisisResources";

const config = createChatBotConfig({
  initialMessages: [
    createClientMessage("Hello"),
  ],
  botName: "Kevin's Assistant",
  customComponents: {
    botAvatar: (props) => <BotAvatar {...props} />,
  },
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
      widgetFunc: (props) => <SchedulingOptions {...props} />,
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: (props) => <ResourceLinks {...props} />,
    },
    {
      widgetName: "crisisResources",
      widgetFunc: (props) => <CrisisResources {...props} />,
    },
  ],
  state: {
    userInfo: {
      name: "",
      concern: "",
      contactMethod: "",
    },
  },
});

export default config;
