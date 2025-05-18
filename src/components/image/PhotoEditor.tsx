
"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Crop, Image as ImageIcon, Save, Undo, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import BeforeAfterSlider from "@/components/interactive/BeforeAfterSlider";
import Image from "next/image";
import ClientOnly from "@/components/ClientOnly";

interface PhotoEditorProps {
  originalImage: string;
  processedImage?: string;
  onSave?: (imageUrl: string) => void;
  className?: string;
}

export default function PhotoEditor({
  originalImage,
  processedImage,
  onSave,
  className = "",
}: PhotoEditorProps) {
  const [activeTab, setActiveTab] = useState("preview");
  const [editedImage, setEditedImage] = useState<string | null>(processedImage || null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [brightness, setBrightness] = useState(105);
  const [contrast, setContrast] = useState(110);
  const [saturation, setSaturation] = useState(100);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // Initialize image reference
  const initImage = useCallback(() => {
    if (!processedImage) return;
    
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageRef.current = img;
      applyFilters();
    };
    img.src = processedImage;
  }, [processedImage]);

  // Apply filters to the image
  const applyFilters = useCallback(() => {
    if (!canvasRef.current || !imageRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    const img = imageRef.current;
    
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    setEditedImage(canvas.toDataURL("image/png"));
  }, [brightness, contrast, saturation]);

  // Initialize the component
  if (processedImage && !imageRef.current) {
    initImage();
  }

  const handleDownload = () => {
    if (!editedImage) return;
    
    const link = document.createElement("a");
    link.href = editedImage;
    link.download = "professional-headshot.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSave = () => {
    if (editedImage && onSave) {
      onSave(editedImage);
    }
  };

  const resetFilters = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    if (processedImage) {
      setEditedImage(processedImage);
    }
  };

  return (
    <ClientOnly fallback={
      <Card className={`w-full max-w-4xl mx-auto ${className}`}>
        <CardHeader>
          <CardTitle>Photo Editor</CardTitle>
          <CardDescription>
            Loading photo editor...
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center h-[400px]">
          <p className="text-gray-500">Loading photo editor...</p>
        </CardContent>
      </Card>
    }>
      <Card className={`w-full max-w-4xl mx-auto ${className}`}>
        <CardHeader>
          <CardTitle>Photo Editor</CardTitle>
          <CardDescription>
            Enhance your professional headshot for your therapy website
          </CardDescription>
        </CardHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="edit" className="flex items-center gap-2">
              <Crop className="h-4 w-4" />
              Edit
            </TabsTrigger>
            <TabsTrigger value="compare" className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Compare
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="preview" className="flex justify-center p-4">
            {editedImage ? (
              <div className="relative max-w-md">
                <div className="relative rounded-lg shadow-md max-h-[400px] w-auto">
                  <Image
                    src={editedImage}
                    alt="Enhanced professional headshot"
                    width={400}
                    height={400}
                    className="rounded-lg max-h-[400px] w-auto object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-[400px] bg-gray-100 rounded-lg">
                <p className="text-gray-500">Enhanced image will appear here</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="edit" className="p-4">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col space-y-4">
                <div className="relative h-[300px] bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {editedImage ? (
                    <>
                      <div className="relative h-full w-full flex items-center justify-center">
                        <Image
                          src={editedImage}
                          alt="Image to edit"
                          width={300}
                          height={300}
                          className="max-h-full max-w-full object-contain"
                          style={{ transform: `scale(${zoomLevel})` }}
                          unoptimized
                        />
                      </div>
                      <canvas ref={canvasRef} className="hidden" />
                    </>
                  ) : (
                    <p className="text-gray-500">No image to edit</p>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.1))}
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setZoomLevel(Math.min(2, zoomLevel + 0.1))}
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={resetFilters}
                    aria-label="Reset filters"
                  >
                    <Undo className="h-4 w-4 mr-1" />
                    Reset
                  </Button>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="brightness-slider" className="text-sm font-medium">Brightness: {brightness}%</label>
                  </div>
                  <Slider
                    id="brightness-slider"
                    value={[brightness]}
                    min={50}
                    max={150}
                    step={1}
                    onValueChange={(value) => setBrightness(value[0])}
                    aria-label="Adjust brightness"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="contrast-slider" className="text-sm font-medium">Contrast: {contrast}%</label>
                  </div>
                  <Slider
                    id="contrast-slider"
                    value={[contrast]}
                    min={50}
                    max={150}
                    step={1}
                    onValueChange={(value) => setContrast(value[0])}
                    aria-label="Adjust contrast"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="saturation-slider" className="text-sm font-medium">Saturation: {saturation}%</label>
                  </div>
                  <Slider
                    id="saturation-slider"
                    value={[saturation]}
                    min={0}
                    max={200}
                    step={1}
                    onValueChange={(value) => setSaturation(value[0])}
                    aria-label="Adjust saturation"
                  />
                </div>
                
                <Button onClick={applyFilters} className="w-full">
                  Apply Enhancements
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="compare" className="p-4">
            {originalImage && editedImage ? (
              <BeforeAfterSlider
                beforeImage={originalImage}
                afterImage={editedImage}
                beforeLabel="Original"
                afterLabel="Enhanced"
                height={400}
                className="rounded-lg overflow-hidden"
              />
            ) : (
              <div className="flex items-center justify-center h-[400px] bg-gray-100 rounded-lg">
                <p className="text-gray-500">Images not available for comparison</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        <CardFooter className="flex justify-between border-t p-4">
          <Button 
            variant="outline" 
            onClick={handleDownload} 
            disabled={!editedImage}
            aria-label="Download edited image"
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={!editedImage}
            aria-label="Save and use image on website"
          >
            <Save className="h-4 w-4 mr-2" />
            Use on Website
          </Button>
        </CardFooter>
      </Card>
    </ClientOnly>
  );
}
