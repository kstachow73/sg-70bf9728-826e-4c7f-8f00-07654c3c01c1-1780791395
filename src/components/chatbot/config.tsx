
import { createClientMessage, IConfig } from "react-chatbot-kit"; // Changed import
import BotAvatar from "./BotAvatar";
import SchedulingOptions from "./widgets/SchedulingOptions";
import ResourceLinks from "./widgets/ResourceLinks";
import CrisisResources from "./widgets/CrisisResources";

// Define components separately to ensure clean parsing
const BotAvatarComponent = (props: any) => <BotAvatar {...props} />;
const SchedulingOptionsWidget = (props: any) => <SchedulingOptions {...props} />;
const ResourceLinksWidget = (props: any) => <ResourceLinks {...props} />;
const CrisisResourcesWidget = (props: any) => <CrisisResources {...props} />;

const config: IConfig = { // Changed type annotation to IConfig
  initialMessages: [
    createClientMessage("Hello! How can I assist you today?", {}),
  ],
  botName: "Kevin's Assistant",
  customComponents: {
    botAvatar: BotAvatarComponent,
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
      widgetFunc: SchedulingOptionsWidget,
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: ResourceLinksWidget,
      mapStateToProps: ["messages"],
    },
    {
      widgetName: "crisisResources",
      widgetFunc: CrisisResourcesWidget,
      mapStateToProps: ["messages"],
    },
  ],
  state: {
    userInfo: {
      name: "",
      concern: "",
      contactMethod: "",
    },
  },
};

export default config;
