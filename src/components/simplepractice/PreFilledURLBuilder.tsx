
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Copy, ExternalLink, Settings, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface URLBuilderProps {
  clientData?: {
    service?: string;
    zipCode?: string;
    concerns?: string[];
    urgency?: string;
    provider?: string;
  };
  onURLGenerated?: (url: string) => void;
}

interface URLParameters {
  service: string;
  provider: string;
  zipCode: string;
  concerns: string;
  urgency: string;
  sessionType: string;
  duration: string;
}

const serviceMapping = {
  "anxiety": "anxiety-treatment",
  "depression": "depression-therapy", 
  "lgbtq": "lgbtq-affirming-care",
  "general": "general-mental-health",
  "couples": "couples-therapy"
};

const providerMapping = {
  "kevin-stachowiak": "kevin-b-stachowiak-lmsw",
  "kevin": "kevin-b-stachowiak-lmsw"
};

export default function PreFilledURLBuilder({ clientData, onURLGenerated }: URLBuilderProps) {
  const [parameters, setParameters] = useState<URLParameters>({
    service: clientData?.service || "general",
    provider: clientData?.provider || "kevin-stachowiak",
    zipCode: clientData?.zipCode || "48439",
    concerns: clientData?.concerns?.join(",") || "",
    urgency: clientData?.urgency || "medium",
    sessionType: "individual",
    duration: "50"
  });

  const [generatedURL, setGeneratedURL] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [urlStatus, setUrlStatus] = useState<"valid" | "invalid" | "unknown">("unknown");

  const baseURL = "https://ahealthieryoucounselingcenter.clientsecure.me";

  const updateParameter = (key: keyof URLParameters, value: string) => {
    setParameters(prev => ({ ...prev, [key]: value }));
  };

  const buildURL = (): string => {
    const params = new URLSearchParams();

    if (parameters.service) {
      const mappedService = serviceMapping[parameters.service as keyof typeof serviceMapping] || parameters.service;
      params.append("service", mappedService);
    }

    if (parameters.provider) {
      const mappedProvider = providerMapping[parameters.provider as keyof typeof providerMapping] || parameters.provider;
      params.append("provider", mappedProvider);
    }

    if (parameters.zipCode) {
      params.append("zip", parameters.zipCode);
    }

    if (parameters.concerns) {
      params.append("concern", parameters.concerns);
    }

    if (parameters.urgency && parameters.urgency !== "medium") {
      params.append("priority", parameters.urgency);
    }

    if (parameters.sessionType && parameters.sessionType !== "individual") {
      params.append("type", parameters.sessionType);
    }

    if (parameters.duration && parameters.duration !== "50") {
      params.append("duration", parameters.duration);
    }

    params.append("source", "website");
    params.append("ref", "chatbot");

    return `${baseURL}?${params.toString()}`;
  };

  const validateURL = async (url: string): Promise<boolean> => {
    try {
      setIsValidating(true);
      
      const response = await fetch("/api/validate-sp-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });

      const result = await response.json();
      return result.valid || false;
    } catch (error) {
      console.error("URL validation error:", error);
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  const handleGenerateURL = async () => {
    const url = buildURL();
    setGeneratedURL(url);

    const isValid = await validateURL(url);
    setUrlStatus(isValid ? "valid" : "invalid");

    if (onURLGenerated) {
      onURLGenerated(url);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedURL);
      toast({
        title: "URL Copied",
        description: "The SimplePractice URL has been copied to your clipboard.",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy URL to clipboard.",
        variant: "destructive"
      });
    }
  };

  const openInNewTab = () => {
    window.open(generatedURL, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (clientData) {
      handleGenerateURL();
    }
  }, [clientData]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            SimplePractice URL Builder
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="service">Service Type</Label>
              <Select
                value={parameters.service}
                onValueChange={(value) => updateParameter("service", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="anxiety">Anxiety Treatment</SelectItem>
                  <SelectItem value="depression">Depression Therapy</SelectItem>
                  <SelectItem value="lgbtq">LGBTQ+ Affirming Care</SelectItem>
                  <SelectItem value="general">General Mental Health</SelectItem>
                  <SelectItem value="couples">Couples Therapy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="provider">Provider</Label>
              <Select
                value={parameters.provider}
                onValueChange={(value) => updateParameter("provider", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kevin-stachowiak">Kevin B. Stachowiak, LMSW</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="zipCode">Zip Code</Label>
              <Input
                id="zipCode"
                value={parameters.zipCode}
                onChange={(e) => updateParameter("zipCode", e.target.value)}
                placeholder="48439"
              />
            </div>

            <div>
              <Label htmlFor="urgency">Priority Level</Label>
              <Select
                value={parameters.urgency}
                onValueChange={(value) => updateParameter("urgency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="concerns">Client Concerns (comma-separated)</Label>
            <Input
              id="concerns"
              value={parameters.concerns}
              onChange={(e) => updateParameter("concerns", e.target.value)}
              placeholder="anxiety, depression, stress"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sessionType">Session Type</Label>
              <Select
                value={parameters.sessionType}
                onValueChange={(value) => updateParameter("sessionType", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">Individual Therapy</SelectItem>
                  <SelectItem value="couples">Couples Therapy</SelectItem>
                  <SelectItem value="family">Family Therapy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="duration">Session Duration (minutes)</Label>
              <Select
                value={parameters.duration}
                onValueChange={(value) => updateParameter("duration", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="50">50 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleGenerateURL}
            className="w-full bg-sage-600 hover:bg-sage-700"
            disabled={isValidating}
          >
            {isValidating ? "Generating & Validating..." : "Generate SimplePractice URL"}
          </Button>
        </CardContent>
      </Card>

      {generatedURL && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Generated URL</CardTitle>
              <div className="flex items-center gap-2">
                {urlStatus === "valid" && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Valid
                  </Badge>
                )}
                {urlStatus === "invalid" && (
                  <Badge variant="destructive">
                    Invalid
                  </Badge>
                )}
                {isValidating && (
                  <Badge variant="outline">
                    Validating...
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-3 rounded-md mb-4">
              <code className="text-sm break-all">{generatedURL}</code>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={copyToClipboard}
                className="flex-1"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy URL
              </Button>
              
              <Button
                variant="outline"
                onClick={openInNewTab}
                className="flex-1"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open in New Tab
              </Button>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This URL will pre-fill the SimplePractice scheduler with the specified parameters. 
                The client will still need to complete the booking process on SimplePractice.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
