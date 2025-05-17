
import { createClientMessage } from "react-chatbot-kit";
import BotAvatar from "./BotAvatar";
import SchedulingOptions from "./widgets/SchedulingOptions";
import ResourceLinks from "./widgets/ResourceLinks";
import CrisisResources from "./widgets/CrisisResources";
import PrivacyNotice from "./widgets/PrivacyNotice";
import HIPAADisclaimer from "./widgets/HIPAADisclaimer";

// Define components separately to ensure clean parsing
const BotAvatarComponent = (props: any) => <BotAvatar {...props} />;
const SchedulingOptionsWidget = (props: any) => <SchedulingOptions {...props} />;
const ResourceLinksWidget = (props: any) => <ResourceLinks {...props} />;
const CrisisResourcesWidget = (props: any) => <CrisisResources {...props} />;
const PrivacyNoticeWidget = (props: any) => <PrivacyNotice {...props} />;
const HIPAADisclaimerWidget = (props: any) => <HIPAADisclaimer {...props} />;

const config = {
  initialMessages: [
    createClientMessage(
      "Welcome to A Healthier You Counseling Center's virtual assistant. I can help with general information about our services, scheduling, and resources. How may I assist you today?",
      {}
    ),
    createClientMessage(
      "Please note: This is an automated assistant and not a substitute for professional mental health care. For emergencies, please call 988 or 911.",
      {
        widget: "hipaaDisclaimer",
      }
    ),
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
      props: {},
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: ResourceLinksWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "crisisResources",
      widgetFunc: CrisisResourcesWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "privacyNotice",
      widgetFunc: PrivacyNoticeWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "hipaaDisclaimer",
      widgetFunc: HIPAADisclaimerWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
  ],
  state: {
    userInfo: {
      contactMethod: "",
    },
  },
};

export default config;
