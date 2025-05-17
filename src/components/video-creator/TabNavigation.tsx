
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeadshotUpload } from "./tabs/HeadshotUpload";
import { VoiceRecorder } from "./tabs/VoiceRecorder";
import { VideoGenerator } from "./tabs/VideoGenerator";

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  headshot: string | null;
  processedImage: string | null;
  isProcessing: boolean;
  audioSrc: string | null;
  transcript: string | null;
  isRecording: boolean;
  recordingTime: number;
  videoSrc: string | null;
  isGenerating: boolean;
  generationProgress: number;
  onHeadshotUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAudioUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onTranscriptChange: (value: string) => void;
  onGenerateVideo: () => void;
  onReset: () => void;
}

export function TabNavigation({
  activeTab,
  onTabChange,
  headshot,
  processedImage,
  isProcessing,
  audioSrc,
  transcript,
  isRecording,
  recordingTime,
  videoSrc,
  isGenerating,
  generationProgress,
  onHeadshotUpload,
  onAudioUpload,
  onStartRecording,
  onStopRecording,
  onTranscriptChange,
  onGenerateVideo,
  onReset
}: TabNavigationProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="step1">1. Upload Headshot</TabsTrigger>
        <TabsTrigger value="step2">2. Add Voice</TabsTrigger>
        <TabsTrigger value="step3">3. Generate Video</TabsTrigger>
      </TabsList>

      <TabsContent value="step1">
        <HeadshotUpload
          headshot={headshot}
          processedImage={processedImage}
          isProcessing={isProcessing}
          onUpload={onHeadshotUpload}
          onNext={() => onTabChange("step2")}
        />
      </TabsContent>

      <TabsContent value="step2">
        <VoiceRecorder
          audioSrc={audioSrc}
          transcript={transcript}
          isRecording={isRecording}
          recordingTime={recordingTime}
          onUpload={onAudioUpload}
          onStartRecording={onStartRecording}
          onStopRecording={onStopRecording}
          onTranscriptChange={onTranscriptChange}
          onBack={() => onTabChange("step1")}
          onNext={() => onTabChange("step3")}
        />
      </TabsContent>

      <TabsContent value="step3">
        <VideoGenerator
          videoSrc={videoSrc}
          isGenerating={isGenerating}
          generationProgress={generationProgress}
          processedImage={processedImage}
          audioSrc={audioSrc}
          onGenerate={onGenerateVideo}
          onBack={() => onTabChange("step2")}
          onReset={onReset}
        />
      </TabsContent>
    </Tabs>
  );
}
