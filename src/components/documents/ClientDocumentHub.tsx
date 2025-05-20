import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Download, Printer, Mail, CheckCircle, Clock } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";

interface Document {
  id: string;
  title: string;
  description: string;
  category: "intake" | "consent" | "hipaa" | "policies" | "resources";
  required: boolean;
  completed?: boolean;
  url?: string;
}

interface ClientDocumentHubProps {
  clientName?: string;
  appointmentDate?: string;
  documents?: Document[];
  onDownload?: (documentId: string) => void;
  onPrint?: (documentId: string) => void;
  onEmail?: (documentId: string) => void;
  onView?: (documentId: string) => void;
}

export default function ClientDocumentHub({
  clientName = "New Client",
  appointmentDate,
  documents: providedDocuments,
  onDownload,
  onPrint,
  onEmail,
  onView
}: ClientDocumentHubProps) {
  const [activeTab, setActiveTab] = useState("all");
  
  const defaultDocuments: Document[] = [
    {
      id: "intake-form",
      title: "Client Intake Form",
      description: "Basic information and history to help us understand your needs",
      category: "intake",
      required: true,
      completed: false
    },
    {
      id: "informed-consent",
      title: "Informed Consent for Therapy",
      description: "Outlines the therapy process, benefits, risks, and your rights",
      category: "consent",
      required: true,
      completed: false
    },
    {
      id: "telehealth-consent",
      title: "Telehealth Consent Form",
      description: "Consent for virtual therapy sessions and technology guidelines",
      category: "consent",
      required: true,
      completed: false
    },
    {
      id: "hipaa-notice",
      title: "HIPAA Notice of Privacy Practices",
      description: "Explains how your health information may be used and disclosed",
      category: "hipaa",
      required: true,
      completed: false
    },
    {
      id: "release-information",
      title: "Release of Information",
      description: "Authorization to share information with other providers (if needed)",
      category: "hipaa",
      required: false,
      completed: false
    },
    {
      id: "cancellation-policy",
      title: "Cancellation Policy",
      description: "Our policy regarding missed or canceled appointments",
      category: "policies",
      required: true,
      completed: false
    },
    {
      id: "insurance-verification",
      title: "Insurance Information Form",
      description: "Details about your insurance coverage for therapy services",
      category: "policies",
      required: true,
      completed: false
    },
    {
      id: "therapy-resources",
      title: "Therapy Resources Guide",
      description: "Helpful resources to support your therapy journey",
      category: "resources",
      required: false,
      completed: false
    },
    {
      id: "crisis-resources",
      title: "Crisis Resources",
      description: "Emergency contacts and resources for crisis situations",
      category: "resources",
      required: false,
      completed: false
    }
  ];
  
  const documents = providedDocuments || defaultDocuments;
  
  const handleAction = (action: "download" | "print" | "email" | "view", documentId: string) => {
    switch (action) {
      case "download":
        if (onDownload) onDownload(documentId);
        else console.log(`Download document: ${documentId}`);
        break;
      case "print":
        if (onPrint) onPrint(documentId);
        else console.log(`Print document: ${documentId}`);
        break;
      case "email":
        if (onEmail) onEmail(documentId);
        else console.log(`Email document: ${documentId}`);
        break;
      case "view":
        if (onView) onView(documentId);
        else console.log(`View document: ${documentId}`);
        break;
    }
  };
  
  const filteredDocuments = activeTab === "all" 
    ? documents 
    : documents.filter(doc => doc.category === activeTab);
  
  const requiredCount = documents.filter(doc => doc.required).length;
  const completedCount = documents.filter(doc => doc.required && doc.completed).length;
  const completionPercentage = requiredCount > 0 
    ? Math.round((completedCount / requiredCount) * 100) 
    : 0;

  return (
    <ClientOnly>
      <div className="max-w-4xl mx-auto">
        <Card className="border-amber-200">
          <CardHeader className="bg-amber-50 border-b border-amber-100">
            <CardTitle className="text-2xl text-gray-800">Client Document Portal</CardTitle>
            <CardDescription>
              Access and complete important forms for your therapy at A Healthier You Counseling Center
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="mb-6 bg-white p-4 rounded-lg border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-medium text-gray-800">Welcome, {clientName}</h3>
                {appointmentDate && (
                  <p className="text-gray-600 text-sm flex items-center mt-1">
                    <Clock className="h-4 w-4 mr-1" />
                    Your first appointment: {appointmentDate}
                  </p>
                )}
              </div>
              
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-32 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500" 
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{completionPercentage}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {completedCount} of {requiredCount} required documents completed
                </p>
              </div>
            </div>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full grid grid-cols-3 md:grid-cols-6 mb-6">
                <TabsTrigger value="all" className="text-sm">All Documents</TabsTrigger>
                <TabsTrigger value="intake" className="text-sm">Intake</TabsTrigger>
                <TabsTrigger value="consent" className="text-sm">Consent</TabsTrigger>
                <TabsTrigger value="hipaa" className="text-sm">HIPAA</TabsTrigger>
                <TabsTrigger value="policies" className="text-sm">Policies</TabsTrigger>
                <TabsTrigger value="resources" className="text-sm">Resources</TabsTrigger>
              </TabsList>
              
              <TabsContent value={activeTab} className="mt-0">
                <div className="space-y-4">
                  {filteredDocuments.map((document) => (
                    <Card key={document.id} className={`border-l-4 ${document.completed ? "border-l-green-500" : document.required ? "border-l-amber-500" : "border-l-gray-300"}`}>
                      <CardContent className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-start">
                            <FileText className="h-5 w-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0" />
                            <div>
                              <h3 className="font-medium text-gray-800 flex items-center">
                                {document.title}
                                {document.required && (
                                  <span className="ml-2 text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Required</span>
                                )}
                                {document.completed && (
                                  <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded flex items-center">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Completed
                                  </span>
                                )}
                              </h3>
                              <p className="text-sm text-gray-600 mt-1">{document.description}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 w-full md:w-auto">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                            onClick={() => handleAction("view", document.id)}
                          >
                            View
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                            onClick={() => handleAction("download", document.id)}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                            onClick={() => handleAction("print", document.id)}
                          >
                            <Printer className="h-4 w-4 mr-1" />
                            Print
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                            onClick={() => handleAction("email", document.id)}
                          >
                            <Mail className="h-4 w-4 mr-1" />
                            Email
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {filteredDocuments.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No documents found in this category.
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          
          <CardFooter className="bg-gray-50 border-t border-gray-100 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              Need assistance with your documents? Contact us at (866) 227-2708
            </p>
            <Button className="bg-amber-500 hover:bg-amber-600">
              Complete All Required Forms
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ClientOnly>
  );
}
