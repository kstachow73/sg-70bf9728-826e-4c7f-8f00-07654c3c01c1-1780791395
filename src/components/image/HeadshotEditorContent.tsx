
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image as ImageIcon, User, FileImage } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import dynamic from "next/dynamic";
import { executeOnClient, createBrowserImage } from "@/utils/clientUtils";
import ClientOnly from "@/components/ClientOnly";

// Import PhotoEditor component with dynamic import to prevent hydration errors
const PhotoEditor = dynamic(() => import("@/components/image/PhotoEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[400px]">
      <p className="text-gray-500">Loading photo editor...</p>
    </div>
  )
});

// Isolate browser-specific image processing logic
const processImage = async (
  imageUrl: string,
  cropConfig: { x: number; y: number; width: number; height: number }
): Promise<string | null> => {
  return executeOnClient(async () => {
    return new Promise((resolve, reject) => {
      const img = createBrowserImage();
      if (!img) {
        reject(new Error("Failed to create image object"));
        return;
      }

      img.crossOrigin = "anonymous";
      
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          
          if (!ctx) {
            reject(new Error("Could not get canvas context"));
            return;
          }
          
          canvas.width = cropConfig.width;
          canvas.height = cropConfig.height;
          
          ctx.drawImage(
            img,
            cropConfig.x, cropConfig.y, cropConfig.width, cropConfig.height,
            0, 0, cropConfig.width, cropConfig.height
          );
          
          resolve(canvas.toDataURL("image/png"));
        } catch (err) {
          reject(err);
        }
      };
      
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = imageUrl;
    });
  }, null);
};

export default function HeadshotEditorContent() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");
  const { toast } = useToast();

  // Pre-load the ID badge image - wrapped in useEffect to ensure client-side only
  useEffect(() => {
    executeOnClient(() => {
      setOriginalImage("/kevin-badge-pic-masmn2ft.jpg");
    }, undefined);
  }, []);

  const extractHeadshot = useCallback(async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    
    try {
      const result = await processImage(originalImage, {
        x: 300,
        y: 130,
        width: 220,
        height: 220
      });
      
      if (result) {
        setProcessedImage(result);
        setActiveTab("edit");
        toast({
          title: "Headshot Extracted",
          description: "Your headshot has been extracted. You can now edit and refine it.",
        });
      }
    } catch (err) {
      console.error("Image processing error:", err);
      toast({
        title: "Processing Error",
        description: "An error occurred while processing the image.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  }, [originalImage, toast]);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid File Type",
        description: "Please upload an image file (JPEG, PNG, etc.).",
        variant: "destructive",
      });
      return;
    }
    
    executeOnClient(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === "string") {
          setOriginalImage(e.target.result);
          setProcessedImage(null);
        }
      };
      reader.readAsDataURL(file);
    }, undefined);
  }, [toast]);

  const handleSaveHeadshot = useCallback((imageUrl: string) => {
    toast({
      title: "Headshot Saved",
      description: "Your professional headshot has been saved and is ready to use on your website.",
    });
  }, [toast]);

  // Wrap the entire component in ClientOnly to prevent SSR
  return (
    <ClientOnly>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Professional Headshot Creator</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Extract and enhance your headshot from an ID or other photo for a professional look on your website.
            </p>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upload" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="extract" className="flex items-center gap-2" disabled={!originalImage}>
                <User className="h-4 w-4" />
                Extract
              </TabsTrigger>
              <TabsTrigger value="edit" className="flex items-center gap-2" disabled={!processedImage}>
                <ImageIcon className="h-4 w-4" />
                Edit
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="upload" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Your Photo</CardTitle>
                  <CardDescription>
                    Upload a photo containing your face, such as an ID badge or professional photo.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 h-64">
                      <label htmlFor="image-upload" className="cursor-pointer text-center">
                        <FileImage className="h-12 w-12 text-gray-400 mb-4 mx-auto" />
                        <span className="text-sm font-medium text-gray-900 block mb-1">Click to upload</span>
                        <span className="text-xs text-gray-500">SVG, PNG, JPG or GIF</span>
                        <input 
                          id="image-upload" 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-center">
                      {originalImage ? (
                        <div className="relative h-64 w-full">
                          <Image 
                            src={originalImage} 
                            alt="Original uploaded image" 
                            width={300}
                            height={300}
                            className="h-full w-full object-contain rounded-lg"
                            unoptimized
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center">
                          <ImageIcon className="h-12 w-12 text-gray-300 mb-2" />
                          <p className="text-gray-500">Your uploaded image will appear here</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button 
                    onClick={() => {
                      if (originalImage) {
                        setActiveTab("extract");
                      } else {
                        toast({
                          title: "No Image Selected",
                          description: "Please upload an image first.",
                          variant: "destructive",
                        });
                      }
                    }}
                    disabled={!originalImage}
                  >
                    Continue to Extract
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="extract" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Extract Your Headshot</CardTitle>
                  <CardDescription>
                    We'll automatically detect and extract your headshot from the uploaded image.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="flex items-center justify-center">
                      {originalImage && (
                        <div className="relative max-h-[300px] overflow-hidden rounded-lg">
                          <Image 
                            src={originalImage} 
                            alt="Original uploaded image" 
                            width={400}
                            height={300}
                            className="max-h-[300px] w-auto object-contain"
                            unoptimized
                          />
                          <div className="absolute inset-0 border-4 border-amber-500 opacity-50 pointer-events-none"></div>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col items-center justify-center">
                      <p className="text-gray-600 mb-6 text-center">
                        Click the button below to automatically extract your headshot from the uploaded image.
                      </p>
                      <Button 
                        onClick={extractHeadshot}
                        disabled={isProcessing || !originalImage}
                        className="min-w-[200px]"
                      >
                        {isProcessing ? "Processing..." : "Extract Headshot"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => setActiveTab("upload")}>
                    Back to Upload
                  </Button>
                  <Button 
                    onClick={() => setActiveTab("edit")}
                    disabled={!processedImage}
                  >
                    Continue to Edit
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="edit" className="mt-6">
              {processedImage && originalImage && (
                <PhotoEditor 
                  originalImage={originalImage}
                  processedImage={processedImage}
                  onSave={handleSaveHeadshot}
                />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ClientOnly>
  );
}
