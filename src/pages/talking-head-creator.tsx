
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { TabNavigation } from "@/components/video-creator/TabNavigation";

export default function TalkingHeadCreator() {
  // State for tab navigation
  const [activeTab, setActiveTab] = useState("step1");
  
  // State for image upload
  const [headshot, setHeadshot] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // State for audio recording/upload
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcript, setTranscript] = useState<string>("");
  
  // State for video generation
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  
  // Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Handle headshot upload
  const handleHeadshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
          setHeadshot(result);
          processHeadshot(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Process headshot for video use
  const processHeadshot = (imageSrc: string) => {
    setIsProcessing(true);
    setTimeout(() => {
      setProcessedImage(imageSrc);
      setIsProcessing(false);
    }, 2000);
  };
  
  // Handle audio upload
  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
          setAudioSrc(result);
          simulateTranscription();
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Start audio recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioSrc(audioUrl);
        simulateTranscription();
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime((prevTime) => prevTime + 1);
      }, 1000);
      
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };
  
  // Stop audio recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };
  
  // Simulate transcript generation
  const simulateTranscription = () => {
    setTimeout(() => {
      setTranscript("Hello, I'm Kevin Stachowiak, a licensed therapist at A Healthier You Counseling Center. I specialize in helping clients manage depression, anxiety, and other mental health concerns. I believe in creating a safe, affirming space for all clients. I'd love to work with you on your journey toward healing and growth.");
    }, 1500);
  };
  
  // Generate talking head video
  const generateVideo = () => {
    if (!processedImage || !audioSrc) return;
    
    setIsGenerating(true);
    setGenerationProgress(0);
    
    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        const newProgress = prev + 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVideoSrc(processedImage);
            setIsGenerating(false);
          }, 500);
          return 100;
        }
        return newProgress;
      });
    }, 500);
  };
  
  // Reset all state
  const handleReset = () => {
    setHeadshot(null);
    setProcessedImage(null);
    setAudioSrc(null);
    setTranscript("");
    setVideoSrc(null);
    setIsGenerating(false);
    setGenerationProgress(0);
    setActiveTab("step1");
  };
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);
  
  return (
    <Layout>
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Talking Head Video Creator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create a personalized video where your headshot appears to speak your recorded message. Perfect for introducing yourself to potential clients.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              headshot={headshot}
              processedImage={processedImage}
              isProcessing={isProcessing}
              audioSrc={audioSrc}
              transcript={transcript}
              isRecording={isRecording}
              recordingTime={recordingTime}
              videoSrc={videoSrc}
              isGenerating={isGenerating}
              generationProgress={generationProgress}
              onHeadshotUpload={handleHeadshotUpload}
              onAudioUpload={handleAudioUpload}
              onStartRecording={startRecording}
              onStopRecording={stopRecording}
              onTranscriptChange={setTranscript}
              onGenerateVideo={generateVideo}
              onReset={handleReset}
            />
            
            <div className="mt-8 bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                How to Use Your Talking Head Video
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-amber-100 text-amber-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">1</span>
                  <span>Add it to your website's homepage as a personal introduction</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-amber-100 text-amber-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">2</span>
                  <span>Include it in email newsletters to potential clients</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-amber-100 text-amber-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">3</span>
                  <span>Share it on your social media profiles</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-amber-100 text-amber-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">4</span>
                  <span>Use it in your online directory listings to stand out from other therapists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
