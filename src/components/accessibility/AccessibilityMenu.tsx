
import { useState } from "react";
import { useAccessibility } from "./AccessibilityProvider";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Accessibility, ZoomIn, ZoomOut, RotateCcw, Sun, Eye } from "lucide-react";

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const {
    fontSize,
    contrast,
    reducedMotion,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    toggleHighContrast,
    toggleReducedMotion,
  } = useAccessibility();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 shadow-md rounded-full h-12 w-12"
          aria-label="Accessibility options"
        >
          <Accessibility className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" side="top">
        <div className="space-y-4">
          <h3 className="font-medium text-lg">Accessibility Options</h3>
          
          <div className="space-y-2">
            <h4 className="font-medium">Text Size</h4>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={decreaseFontSize}
                disabled={fontSize === "normal"}
                aria-label="Decrease font size"
              >
                <ZoomOut className="h-4 w-4 mr-1" />
                <span>Smaller</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={increaseFontSize}
                disabled={fontSize === "x-large"}
                aria-label="Increase font size"
              >
                <ZoomIn className="h-4 w-4 mr-1" />
                <span>Larger</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={resetFontSize}
                disabled={fontSize === "normal"}
                aria-label="Reset font size"
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                <span>Reset</span>
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium">Display</h4>
            <div className="flex items-center space-x-2">
              <Button
                variant={contrast === "high" ? "default" : "outline"}
                size="sm"
                onClick={toggleHighContrast}
                aria-label="Toggle high contrast"
              >
                <Sun className="h-4 w-4 mr-1" />
                <span>High Contrast</span>
              </Button>
              
              <Button
                variant={reducedMotion ? "default" : "outline"}
                size="sm"
                onClick={toggleReducedMotion}
                aria-label="Toggle reduced motion"
              >
                <Eye className="h-4 w-4 mr-1" />
                <span>Reduced Motion</span>
              </Button>
            </div>
          </div>
          
          <p className="text-sm text-gray-500">
            Your accessibility preferences will be saved for your next visit.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
