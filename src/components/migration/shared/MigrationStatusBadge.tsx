
import React from "react";
import { Badge } from "@/components/ui/badge";

interface MigrationStatusBadgeProps {
  status: 'idle' | 'processing' | 'complete';
  idleText?: string;
  processingText?: string;
  completeText?: string;
}

export default function MigrationStatusBadge({ 
  status, 
  idleText = "Ready",
  processingText = "Processing...",
  completeText = "Complete!"
}: MigrationStatusBadgeProps) {
  return (
    <Badge variant={status === 'complete' ? 'default' : 'secondary'}>
      {status === 'idle' && idleText}
      {status === 'processing' && processingText}
      {status === 'complete' && completeText}
    </Badge>
  );
}
