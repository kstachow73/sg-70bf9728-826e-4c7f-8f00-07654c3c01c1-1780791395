
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Play, Download, Video } from "lucide-react";
import { useRef } from "react";

interface VideoGeneratorProps {
  videoSrc: string | null;
  isGenerating: boolean;
  generationProgress: number;
  processedImage: string | null;
  audioSrc: string | null;
  onGenerate: () => void;
  onBack: () => void;
  onReset: () => void;
}

export function VideoGenerator({
  videoSrc,
  isGenerating,
  generationProgress,
  processedImage,
  audioSrc,
  onGenerate,
  onBack,
  onReset
}: VideoGeneratorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Your Talking Head Video</CardTitle>
        <CardDescription>
          Create a video where your headshot appears to speak your recorded message.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-4">Preview</h3>
              <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                {videoSrc ? (
                  <video 
                    ref={videoRef}
                    src={videoSrc} 
                    controls
                    className="w-full h-full"
                  />
                ) : (
                  <div className="text-center p-4">
                    <Video className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-400">Generate video to preview</p>
                  </div>
                )}
              </div>
            </div>
            
            {!videoSrc && !isGenerating && (
              <Button 
                onClick={onGenerate}
                className="bg-amber-600 hover:bg-amber-700 mb-4"
                disabled={!processedImage || !audioSrc || isGenerating}
              >
                <Play className="h-4 w-4 mr-2" />
                Generate Video
              </Button>
            )}
            
            {isGenerating && (
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Generating video... {generationProgress}%
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-amber-600 h-2.5 rounded-full" 
                    style={{ width: `${generationProgress}%` }}
                  />
                </div>
              </div>
            )}
            
            {videoSrc && !isGenerating && (
              <div className="flex space-x-4 mb-6">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 flex-1"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.play();
                    }
                  }}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Play Video
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download Video
                </Button>
              </div>
            )}
          </div>
          
          <div className="flex flex-col">
            <h3 className="text-lg font-medium mb-4">Video Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Video Quality
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Standard</span>
                  <Slider 
                    defaultValue={[50]} 
                    max={100} 
                    step={25}
                    disabled={isGenerating || !!videoSrc}
                  />
                  <span className="text-sm text-gray-500">HD</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lip Sync Accuracy
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Basic</span>
                  <Slider 
                    defaultValue={[75]} 
                    max={100} 
                    step={25}
                    disabled={isGenerating || !!videoSrc}
                  />
                  <span className="text-sm text-gray-500">Precise</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Animation Style
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Subtle</span>
                  <Slider 
                    defaultValue={[25]} 
                    max={100} 
                    step={25}
                    disabled={isGenerating || !!videoSrc}
                  />
                  <span className="text-sm text-gray-500">Expressive</span>
                </div>
              </div>
            </div>
            
            <Alert className="mt-6">
              <AlertTitle>Note about video generation</AlertTitle>
              <AlertDescription>
                This is a demonstration of the interface. In a real implementation, this would connect to an AI service like D-ID, HeyGen, or Synthesia to generate the actual talking head video.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline"
          onClick={onBack}
          disabled={isGenerating}
        >
          Back
        </Button>
        <Button 
          onClick={onReset}
          variant="outline"
          disabled={isGenerating}
        >
          Start Over
        </Button>
      </CardFooter>
    </Card>
  );
}
