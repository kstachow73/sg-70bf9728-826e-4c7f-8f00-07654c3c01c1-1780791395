
import React from "react";
import { Button } from "@/components/ui/button";

interface ProcessingButtonProps {
  isProcessing: boolean;
  processingText: string;
  idleText: string;
  onClick: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export default function ProcessingButton({
  isProcessing,
  processingText,
  idleText,
  onClick,
  disabled = false,
  icon,
  className = ""
}: ProcessingButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={isProcessing || disabled}
      className={`flex items-center gap-2 ${className}`}
    >
      {isProcessing ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          {processingText}
        </>
      ) : (
        <>
          {icon}
          {idleText}
        </>
      )}
    </Button>
  );
}
