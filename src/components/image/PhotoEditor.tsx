
"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import ClientOnly from "@/components/ClientOnly";
import { createBrowserImage } from "@/utils/clientUtils";

interface PhotoEditorProps {
  originalImage: string;
  processedImage: string;
  onSave: (imageUrl: string) => void;
}

interface FilterSettings {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
}

function PhotoEditor({ originalImage, processedImage, onSave }: PhotoEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [filters, setFilters] = useState<FilterSettings>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
  });

  const applyFilters = useCallback(() => {
    if (!canvasRef.current || !imageLoaded || typeof window === "undefined") return;
    
    try {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = createBrowserImage();
      if (!img) return;
      
      img.crossOrigin = "anonymous";
      
      img.onload = () => {
        // Reset canvas and draw image
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) blur(${filters.blur}px)`;
        ctx.drawImage(img, 0, 0);
      };
      
      img.src = processedImage;
    } catch (error) {
      console.error("Error applying filters:", error);
    }
  }, [filters, processedImage, imageLoaded]);

  // Initialize image on component mount
  useEffect(() => {
    if (!processedImage || typeof window === "undefined") return;
    
    try {
      const img = createBrowserImage();
      if (!img) return;
      
      img.crossOrigin = "anonymous";
      img.onload = () => {
        setImageLoaded(true);
      };
      img.src = processedImage;
    } catch (error) {
      console.error("Error loading image:", error);
    }
  }, [processedImage]);

  // Apply filters when they change or image loads
  useEffect(() => {
    applyFilters();
  }, [applyFilters, filters, imageLoaded]);

  const handleFilterChange = useCallback((type: keyof FilterSettings, value: number) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  }, []);

  const handleSave = useCallback(() => {
    if (!canvasRef.current || typeof window === "undefined") return;
    try {
      const imageUrl = canvasRef.current.toDataURL("image/png");
      onSave(imageUrl);
    } catch (error) {
      console.error("Error saving image:", error);
    }
  }, [onSave]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Enhance Your Headshot</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Brightness</label>
              <Slider
                value={[filters.brightness]}
                min={0}
                max={200}
                step={1}
                onValueChange={([value]) => handleFilterChange("brightness", value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Contrast</label>
              <Slider
                value={[filters.contrast]}
                min={0}
                max={200}
                step={1}
                onValueChange={([value]) => handleFilterChange("contrast", value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Saturation</label>
              <Slider
                value={[filters.saturation]}
                min={0}
                max={200}
                step={1}
                onValueChange={([value]) => handleFilterChange("saturation", value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Blur</label>
              <Slider
                value={[filters.blur]}
                min={0}
                max={10}
                step={0.1}
                onValueChange={([value]) => handleFilterChange("blur", value)}
                className="w-full"
              />
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
              <canvas
                ref={canvasRef}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => {
          setFilters({
            brightness: 100,
            contrast: 100,
            saturation: 100,
            blur: 0,
          });
        }}>
          Reset Filters
        </Button>
        <Button onClick={handleSave}>Save Headshot</Button>
      </CardFooter>
    </Card>
  );
}

// Wrap the component with ClientOnly to prevent SSR
export default function PhotoEditorWrapper(props: PhotoEditorProps) {
  return (
    <ClientOnly>
      <PhotoEditor {...props} />
    </ClientOnly>
  );
}
