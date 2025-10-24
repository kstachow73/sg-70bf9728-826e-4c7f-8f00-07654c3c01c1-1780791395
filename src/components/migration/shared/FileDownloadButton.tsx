
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle } from "lucide-react";
import { downloadFile } from "@/utils/migrationUtils";

interface FileDownloadButtonProps {
  content: string;
  filename: string;
  contentType?: string;
  children?: React.ReactNode;
  variant?: "default" | "outline" | "secondary" | "destructive" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export default function FileDownloadButton({
  content,
  filename,
  contentType = 'text/plain',
  children,
  variant = "outline",
  size = "default",
  className = ""
}: FileDownloadButtonProps) {
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleDownload = () => {
    downloadFile(content, filename, contentType);
    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 2000);
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleDownload}
      className={`flex items-center gap-2 ${className}`}
    >
      {isDownloaded ? (
        <CheckCircle className="w-4 h-4" />
      ) : (
        <Download className="w-4 h-4" />
      )}
      {children || filename}
    </Button>
  );
}
