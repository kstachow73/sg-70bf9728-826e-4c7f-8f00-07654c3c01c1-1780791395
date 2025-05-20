
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Download, Mail, Copy, Check, FileText, FilePdf } from "lucide-react";
import { Message } from "@/types/chatbot";
import { toast } from "@/components/ui/use-toast";
import { announce } from "@/lib/accessibility";

interface ChatExportProps {
  messages: Message[];
  onClose: () => void;
}

export default function ChatExport({ messages, onClose }: ChatExportProps) {
  const [activeTab, setActiveTab] = useState("download");
  const [email, setEmail] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // Format chat messages for export
  const formatChatForText = () => {
    return messages.map(msg => {
      const sender = msg.type === 'bot' ? 'Therapist Assistant' : 'You';
      return `${sender}: ${msg.message}`;
    }).join('\n\n');
  };
  
  // Format chat messages for HTML (used in PDF and email)
  const formatChatForHTML = () => {
    return messages.map(msg => {
      const sender = msg.type === 'bot' ? 'Therapist Assistant' : 'You';
      const className = msg.type === 'bot' ? 'bot-message' : 'user-message';
      return `<div class="${className}">
        <strong>${sender}:</strong>
        <p>${msg.message}</p>
      </div>`;
    }).join('');
  };
  
  // Download chat as text file
  const downloadAsText = () => {
    setIsLoading(true);
    
    try {
      const content = formatChatForText();
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `chat-transcript-${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(a);
      a.click();
      
      // Clean up
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Download successful",
        description: "Your chat transcript has been downloaded as a text file.",
      });
      
      announce("Chat transcript downloaded successfully", "polite");
    } catch (error) {
      toast({
        title: "Download failed",
        description: "There was an error downloading your chat transcript. Please try again.",
        variant: "destructive"
      });
      
      announce("Chat transcript download failed", "assertive");
    } finally {
      setIsLoading(false);
    }
  };
  
  // Download chat as PDF
  const downloadAsPDF = () => {
    setIsLoading(true);
    
    // In a real implementation, we would use a library like jsPDF
    // For this demo, we'll simulate the PDF generation with a delay
    setTimeout(() => {
      try {
        // Simulate PDF generation
        const content = formatChatForText();
        const blob = new Blob([content], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-transcript-${new Date().toISOString().split('T')[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        toast({
          title: "Download successful",
          description: "Your chat transcript has been downloaded as a PDF file.",
        });
        
        announce("Chat transcript downloaded as PDF successfully", "polite");
      } catch (error) {
        toast({
          title: "Download failed",
          description: "There was an error downloading your chat transcript. Please try again.",
          variant: "destructive"
        });
        
        announce("Chat transcript download failed", "assertive");
      } finally {
        setIsLoading(false);
      }
    }, 1500);
  };
  
  // Copy chat to clipboard
  const copyToClipboard = () => {
    setIsLoading(true);
    
    try {
      const content = formatChatForText();
      navigator.clipboard.writeText(content);
      
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      
      toast({
        title: "Copied to clipboard",
        description: "Chat transcript has been copied to your clipboard.",
      });
      
      announce("Chat transcript copied to clipboard", "polite");
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "There was an error copying the chat transcript. Please try again.",
        variant: "destructive"
      });
      
      announce("Failed to copy chat transcript to clipboard", "assertive");
    } finally {
      setIsLoading(false);
    }
  };
  
  // Email chat transcript
  const emailTranscript = () => {
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setIsEmailValid(false);
      setEmailErrorMessage("Email address is required");
      return;
    } else if (!emailRegex.test(email)) {
      setIsEmailValid(false);
      setEmailErrorMessage("Please enter a valid email address");
      return;
    }
    
    setIsEmailValid(true);
    setEmailErrorMessage("");
    setIsLoading(true);
    
    // In a real implementation, this would call an API endpoint
    // For this demo, we'll simulate the email sending with a delay
    setTimeout(() => {
      try {
        // Simulate email sending success
        toast({
          title: "Email sent",
          description: `Chat transcript has been sent to ${email}.`,
        });
        
        announce(`Chat transcript sent to ${email}`, "polite");
        setEmail("");
      } catch (error) {
        toast({
          title: "Email failed",
          description: "There was an error sending the email. Please try again.",
          variant: "destructive"
        });
        
        announce("Failed to send chat transcript by email", "assertive");
      } finally {
        setIsLoading(false);
      }
    }, 2000);
  };
  
  // Handle email input change
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    
    // Reset validation on change
    if (!isEmailValid) {
      setIsEmailValid(true);
      setEmailErrorMessage("");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Export Chat Conversation</CardTitle>
        <CardDescription>
          Download or email your chat conversation for your records.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="download" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="download">Download</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
          </TabsList>
          
          <TabsContent value="download" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="flex flex-col space-y-2">
                <Button 
                  onClick={downloadAsText} 
                  disabled={isLoading}
                  className="flex items-center justify-center"
                >
                  {isLoading && activeTab === "download" ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <FileText className="mr-2 h-4 w-4" />
                  )}
                  Download as Text File
                </Button>
              </div>
              
              <div className="flex flex-col space-y-2">
                <Button 
                  onClick={downloadAsPDF} 
                  disabled={isLoading}
                  className="flex items-center justify-center"
                >
                  {isLoading && activeTab === "download" ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <FilePdf className="mr-2 h-4 w-4" />
                  )}
                  Download as PDF
                </Button>
              </div>
              
              <div className="flex flex-col space-y-2">
                <Button 
                  onClick={copyToClipboard} 
                  disabled={isLoading || isCopied}
                  variant="outline"
                  className="flex items-center justify-center"
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : isCopied ? (
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="mr-2 h-4 w-4" />
                  )}
                  {isCopied ? "Copied!" : "Copy to Clipboard"}
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="email" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={handleEmailChange}
                  className={!isEmailValid ? "border-red-500" : ""}
                  aria-invalid={!isEmailValid}
                  aria-describedby={!isEmailValid ? "email-error" : undefined}
                />
                {!isEmailValid && (
                  <p id="email-error" className="text-sm text-red-500">
                    {emailErrorMessage}
                  </p>
                )}
              </div>
              
              <Button 
                onClick={emailTranscript} 
                disabled={isLoading}
                className="w-full flex items-center justify-center"
              >
                {isLoading && activeTab === "email" ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="mr-2 h-4 w-4" />
                )}
                Send Email
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <p className="text-xs text-gray-500">
          Privacy note: Your data is not stored on our servers.
        </p>
      </CardFooter>
    </Card>
  );
}
