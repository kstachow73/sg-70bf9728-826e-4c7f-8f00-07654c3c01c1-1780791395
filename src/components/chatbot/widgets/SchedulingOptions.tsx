
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video } from "lucide-react";

interface SchedulingOptionsProps {
  setState: Function;
  actionProvider: any;
}

const SchedulingOptions: React.FC<SchedulingOptionsProps> = ({ setState, actionProvider }) => {
  const handleSchedulingOptionClick = (option: string) => {
    // Add the user's selection to the message list
    setState((prev: any) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          type: "user",
          message: `I'd like to ${option}`,
        },
      ],
    }));

    // Open the appropriate scheduling link or provide more information
    if (option === "schedule online") {
      window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer");
      
      // Send a follow-up message
      setTimeout(() => {
        const message = actionProvider.createChatBotMessage(
          "I've opened our online scheduling portal for you. If you have any questions about the process, feel free to ask!",
          { delay: 500 }
        );
        actionProvider.addMessageToState(message);
      }, 1000);
    } else {
      // For other options, provide more information
      const message = actionProvider.createChatBotMessage(
        option === "call to schedule" 
          ? "You can call our office at (866) 227-2708 during business hours to schedule an appointment. Our team will be happy to help you find a suitable time."
          : "You can email help@ahycc.com with your preferred days/times, and our team will get back to you within 24-48 hours to confirm your appointment.",
        { delay: 500 }
      );
      actionProvider.addMessageToState(message);
    }
  };

  return (
    <div className="scheduling-options-widget">
      <div className="flex flex-col gap-2 mt-2 mb-4">
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-amber-200 hover:bg-amber-50 hover:text-amber-700"
          onClick={() => handleSchedulingOptionClick("schedule online")}
        >
          <Calendar className="h-4 w-4" />
          <span>Schedule online (fastest option)</span>
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-amber-200 hover:bg-amber-50 hover:text-amber-700"
          onClick={() => handleSchedulingOptionClick("call to schedule")}
        >
          <Clock className="h-4 w-4" />
          <span>Call to schedule: (866) 227-2708</span>
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-amber-200 hover:bg-amber-50 hover:text-amber-700"
          onClick={() => handleSchedulingOptionClick("email to schedule")}
        >
          <Video className="h-4 w-4" />
          <span>Email to schedule: help@ahycc.com</span>
        </Button>
      </div>
    </div>
  );
};

export default SchedulingOptions;
