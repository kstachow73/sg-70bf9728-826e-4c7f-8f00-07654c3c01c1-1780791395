
"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { createBrowserImage } from "@/utils/clientUtils";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";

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

export default function PhotoEditor({ originalImage, processedImage, onSave }: PhotoEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [filters, setFilters] = useState<FilterSettings>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
  });

  const applyFilters = useCallback(() => {
    if (!canvasRef.current || !imageRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reset canvas and draw image
    canvas.width = imageRef.current.width;
    canvas.height = imageRef.current.height;
    ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) blur(${filters.blur}px)`;
    ctx.drawImage(imageRef.current, 0, 0);
  }, [filters]);

  // Initialize image on component mount
  useEffect(() => {
    if (!processedImage || typeof window === "undefined") return;

    const img = createBrowserImage();
    if (!img) return;

    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageRef.current = img;
      applyFilters();
    };
    img.src = processedImage;
  }, [processedImage, applyFilters]);

  const handleFilterChange = useCallback((type: keyof FilterSettings, value: number) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  }, []);

  const handleSave = useCallback(() => {
    if (!canvasRef.current) return;
    const imageUrl = canvasRef.current.toDataURL("image/png");
    onSave(imageUrl);
  }, [onSave]);

  return (
    <ClientOnly>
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
    </ClientOnly>
  );
}
