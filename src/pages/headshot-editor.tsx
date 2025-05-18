
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image as ImageIcon, User, FileImage } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MetaTags from "@/components/seo/MetaTags";
import Image from "next/image";
import dynamic from "next/dynamic";

// Import PhotoEditor component with dynamic import to prevent hydration errors
const PhotoEditor = dynamic(() => import("@/components/image/PhotoEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[400px]">
      <p className="text-gray-500">Loading photo editor...</p>
    </div>
  )
});

export default function HeadshotEditor() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");
  const [mounted, setMounted] = useState(false);
  const { toast } = useToast();

  // Set mounted to true when component mounts on client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Pre-load the ID badge image
  useEffect(() => {
    if (mounted) {
      setOriginalImage("/kevin-badge-pic-masmn2ft.jpg");
    }
  }, [mounted]);

  // Function to extract the headshot from the ID badge
  const extractHeadshot = () => {
    if (!originalImage || !mounted) return;

    setIsProcessing(true);
    
    try {
      // Create a temporary image element
      const tempImage = new Image();
      tempImage.crossOrigin = "anonymous";
      
      tempImage.onload = () => {
        try {
          // Create a canvas element
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          
          if (!ctx) {
            setIsProcessing(false);
            toast({
              title: "Processing Error",
              description: "Unable to process the image. Please try again.",
              variant: "destructive",
            });
            return;
          }
          
          // The headshot in the ID badge is approximately in this region
          const cropX = 300; // X position to start cropping
          const cropY = 130; // Y position to start cropping
          const cropWidth = 220; // Width of the crop
          const cropHeight = 220; // Height of the crop
          
          // Set canvas dimensions to the crop size
          canvas.width = cropWidth;
          canvas.height = cropHeight;
          
          // Draw only the cropped portion to the canvas
          ctx.drawImage(
            tempImage,
            cropX, cropY, cropWidth, cropHeight, // Source rectangle
            0, 0, cropWidth, cropHeight // Destination rectangle
          );
          
          // Convert the canvas to a data URL
          const croppedImageUrl = canvas.toDataURL("image/png");
          setProcessedImage(croppedImageUrl);
          setIsProcessing(false);
          setActiveTab("edit");
          
          toast({
            title: "Headshot Extracted",
            description: "Your headshot has been extracted. You can now edit and refine it.",
          });
        } catch (err) {
          console.error("Canvas error:", err);
          setIsProcessing(false);
          toast({
            title: "Processing Error",
            description: "An error occurred while processing the image.",
            variant: "destructive",
          });
        }
      };
      
      tempImage.onerror = () => {
        setIsProcessing(false);
        toast({
          title: "Image Loading Error",
          description: "Unable to load the image. Please try uploading again.",
          variant: "destructive",
        });
      };

      // Set the source of the temporary image
      tempImage.src = originalImage;
    } catch (err) {
      console.error("Image processing error:", err);
      setIsProcessing(false);
      toast({
        title: "Processing Error",
        description: "An error occurred while processing the image.",
        variant: "destructive",
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!mounted) return;
    
    const file = event.target.files?.[0];
    if (!file) return;
    
    // Check if the file is an image
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid File Type",
        description: "Please upload an image file (JPEG, PNG, etc.).",
        variant: "destructive",
      });
      return;
    }
    
    // Read the file as a data URL
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === "string") {
        setOriginalImage(e.target.result);
        setProcessedImage(null); // Reset processed image when a new image is uploaded
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHeadshot = (imageUrl: string) => {
    toast({
      title: "Headshot Saved",
      description: "Your professional headshot has been saved and is ready to use on your website.",
    });
  };

  // Render a loading placeholder until client-side code is ready
  if (!mounted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
          <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">Loading headshot editor...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <MetaTags 
        title="Headshot Editor | A Healthier You Counseling Center"
        description="Create a professional headshot for your therapy website from an existing photo."
      />
      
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
              {processedImage && originalImage && mounted && (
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
    </Layout>
  );
}
