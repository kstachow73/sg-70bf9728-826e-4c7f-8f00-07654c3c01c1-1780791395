
import { createChatBotMessage } from "react-chatbot-kit";
import { ActionTypes } from "../types/ActionProviderTypes";
import SchedulingOptions from "../widgets/SchedulingOptions";

const SchedulingHandler = {
  handle: (actionProvider: any, message: string) => {
    // Check if the message contains scheduling-related keywords
    const schedulingKeywords = [
      "schedule",
      "appointment",
      "book",
      "session",
      "availability",
      "calendar",
      "time",
      "slot",
      "meet",
      "consultation",
      "initial",
      "first appointment",
      "when can I see you",
      "how do I book",
      "make an appointment"
    ];

    const isSchedulingQuery = schedulingKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );

    if (isSchedulingQuery) {
      // Respond with scheduling information
      const schedulingMessage = createChatBotMessage(
        "Great! You can schedule an appointment directly through my secure online portal. This will allow you to see all available times and choose what works best for you.",
        {
          widget: "schedulingOptions",
        }
      );

      actionProvider.addMessage(schedulingMessage);
      actionProvider.trackEvent(ActionTypes.SCHEDULING_INFO_REQUESTED);
      return true;
    }

    // Check for questions about appointment length
    const appointmentLengthKeywords = [
      "how long",
      "session length",
      "duration",
      "minutes",
      "hours",
      "time per session"
    ];

    const isAppointmentLengthQuery = appointmentLengthKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );

    if (isAppointmentLengthQuery) {
      const appointmentLengthMessage = createChatBotMessage(
        "Initial therapy sessions are typically 60 minutes, while follow-up sessions are usually 45-50 minutes. I can adjust this based on your specific needs and circumstances."
      );

      actionProvider.addMessage(appointmentLengthMessage);
      actionProvider.trackEvent(ActionTypes.APPOINTMENT_LENGTH_INFO_REQUESTED);
      return true;
    }

    // Check for questions about cancellation policy
    const cancellationKeywords = [
      "cancel",
      "reschedule",
      "change appointment",
      "cancellation policy",
      "miss appointment",
      "no-show"
    ];

    const isCancellationQuery = cancellationKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );

    if (isCancellationQuery) {
      const cancellationMessage = createChatBotMessage(
        "I understand that things come up. I request at least 24 hours notice for cancellations or rescheduling. Late cancellations or missed appointments may incur a fee, though I evaluate each situation individually. You can cancel or reschedule through the patient portal or by calling my office."
      );

      actionProvider.addMessage(cancellationMessage);
      actionProvider.trackEvent(ActionTypes.CANCELLATION_POLICY_REQUESTED);
      return true;
    }

    // Check for questions about waiting list
    const waitlistKeywords = [
      "waiting list",
      "waitlist",
      "full",
      "accepting new",
      "new clients",
      "new patients",
      "availability"
    ];

    const isWaitlistQuery = waitlistKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );

    if (isWaitlistQuery) {
      const waitlistMessage = createChatBotMessage(
        "I am currently accepting new clients, though availability can change. The best way to check my current availability is to visit the online scheduling portal or contact my office directly. If I don't have immediate openings, I'm happy to add you to my waiting list or provide referrals to trusted colleagues."
      );

      actionProvider.addMessage(waitlistMessage);
      actionProvider.trackEvent(ActionTypes.WAITLIST_INFO_REQUESTED);
      return true;
    }

    return false;
  }
};

export default SchedulingHandler;
