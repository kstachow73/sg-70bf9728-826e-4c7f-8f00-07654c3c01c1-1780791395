
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Square } from "lucide-react";

interface VoiceRecorderProps {
  audioSrc: string | null;
  transcript: string | null;
  isRecording: boolean;
  recordingTime: number;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onTranscriptChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function VoiceRecorder({
  audioSrc,
  transcript,
  isRecording,
  recordingTime,
  onUpload,
  onStartRecording,
  onStopRecording,
  onTranscriptChange,
  onBack,
  onNext
}: VoiceRecorderProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Your Voice</CardTitle>
        <CardDescription>
          Record a voice message or upload an audio file. This will be synchronized with your headshot.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Record Audio</h3>
              <div className="flex items-center space-x-4">
                {!isRecording ? (
                  <Button 
                    onClick={onStartRecording} 
                    className="bg-red-600 hover:bg-red-700"
                    disabled={isRecording || !!audioSrc}
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Start Recording
                  </Button>
                ) : (
                  <>
                    <Button 
                      onClick={onStopRecording} 
                      variant="outline"
                      className="border-red-300 text-red-700"
                    >
                      <Square className="h-4 w-4 mr-2" />
                      Stop Recording
                    </Button>
                    <span className="text-red-600 font-medium">{formatTime(recordingTime)}</span>
                  </>
                )}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Or Upload Audio</h3>
              <Input
                type="file"
                accept="audio/*"
                onChange={onUpload}
                className="cursor-pointer"
                disabled={isRecording || !!audioSrc}
              />
            </div>
            
            {audioSrc && (
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Preview Audio</h3>
                <audio 
                  src={audioSrc} 
                  controls 
                  className="w-full"
                />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => {
                    onTranscriptChange("");
                  }}
                >
                  Clear Audio
                </Button>
              </div>
            )}
          </div>
          
          <div className="flex flex-col">
            <h3 className="text-lg font-medium mb-2">Transcript</h3>
            {transcript ? (
              <div className="relative">
                <Textarea 
                  value={transcript} 
                  onChange={(e) => onTranscriptChange(e.target.value)}
                  className="min-h-[200px]"
                />
                <p className="text-xs text-gray-500 mt-2">
                  You can edit this transcript if needed. The video will be synchronized with this text.
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-md p-4 min-h-[200px] flex items-center justify-center border border-gray-200">
                <p className="text-gray-500 text-center">
                  {audioSrc ? "Generating transcript..." : "Record or upload audio to generate transcript"}
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline"
          onClick={onBack}
        >
          Back
        </Button>
        <Button 
          onClick={onNext}
          disabled={!audioSrc || !transcript}
        >
          Continue to Video Generation
        </Button>
      </CardFooter>
    </Card>
  );
}
