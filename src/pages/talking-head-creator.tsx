
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Upload, Play, Square, Download, RefreshCw, Video } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function TalkingHeadCreator() {
  // State for image upload
  const [headshot, setHeadshot] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // State for audio recording/upload
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcript, setTranscript] = useState("");
  
  // State for video generation
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  
  // Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Handle headshot upload
  const handleHeadshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setHeadshot(event.target?.result as string);
        processHeadshot(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Process headshot for video use
  const processHeadshot = (imageSrc: string) => {
    setIsProcessing(true);
    
    // Simulate image processing (in a real app, this would call an API)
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
        setAudioSrc(event.target?.result as string);
        // Simulate transcript generation
        simulateTranscription();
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
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioSrc(audioUrl);
        
        // Simulate transcript generation
        simulateTranscription();
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      // Start timer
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
      
      // Stop timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };
  
  // Simulate transcript generation
  const simulateTranscription = () => {
    // In a real app, this would send the audio to a speech-to-text API
    setTimeout(() => {
      setTranscript("Hello, I'm Kevin Stachowiak, a licensed therapist at A Healthier You Counseling Center. I specialize in helping clients manage depression, anxiety, and other mental health concerns. I believe in creating a safe, affirming space for all clients. I'd love to work with you on your journey toward healing and growth.");
    }, 1500);
  };
  
  // Generate talking head video
  const generateVideo = () => {
    if (!processedImage || !audioSrc) {
      return;
    }
    
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate video generation progress
    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        const newProgress = prev + 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          
          // Simulate completed video (in a real app, this would be the result from an API)
          setTimeout(() => {
            setVideoSrc(processedImage); // Using the image as a placeholder
            setIsGenerating(false);
          }, 500);
          
          return 100;
        }
        return newProgress;
      });
    }, 500);
  };
  
  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Talking Head Video Creator</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create a personalized video where your headshot appears to speak your recorded message. Perfect for introducing yourself to potential clients.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="step1" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="step1">1. Upload Headshot</TabsTrigger>
                <TabsTrigger value="step2">2. Add Voice</TabsTrigger>
                <TabsTrigger value="step3">3. Generate Video</TabsTrigger>
              </TabsList>
              
              {/* Step 1: Upload Headshot */}
              <TabsContent value="step1">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Your Headshot</CardTitle>
                    <CardDescription>
                      Upload a clear, front-facing photo of yourself. For best results, use a photo with good lighting and a neutral expression.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-full max-w-xs mb-4">
                          <label htmlFor="headshot-upload" className="block mb-2 text-sm font-medium text-gray-700">
                            Select Image
                          </label>
                          <Input
                            id="headshot-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleHeadshotUpload}
                            className="cursor-pointer"
                          />
                        </div>
                        
                        <div className="mt-4">
                          <p className="text-sm text-gray-500 mb-2">Tips for best results:</p>
                          <ul className="text-sm text-gray-500 list-disc pl-5">
                            <li>Use a well-lit, front-facing photo</li>
                            <li>Ensure your face is clearly visible</li>
                            <li>Use a neutral background if possible</li>
                            <li>Higher resolution images work better</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        <div className="w-64 h-64 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-gray-200">
                          {headshot ? (
                            <img 
                              src={headshot} 
                              alt="Your headshot" 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-4">
                              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-500">Upload your photo</p>
                            </div>
                          )}
                        </div>
                        
                        {isProcessing && (
                          <div className="mt-4 text-center">
                            <RefreshCw className="h-5 w-5 text-amber-600 animate-spin mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Processing image...</p>
                          </div>
                        )}
                        
                        {processedImage && !isProcessing && (
                          <div className="mt-4 text-center">
                            <p className="text-sm text-green-600 mb-2">✓ Image processed successfully</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Cancel</Button>
                    <Button 
                      onClick={() => document.querySelector('[data-value="step2"]')?.click()}
                      disabled={!processedImage}
                    >
                      Continue to Voice
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              
              {/* Step 2: Add Voice */}
              <TabsContent value="step2">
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
                                onClick={startRecording} 
                                className="bg-red-600 hover:bg-red-700"
                                disabled={isRecording || !!audioSrc}
                              >
                                <Mic className="h-4 w-4 mr-2" />
                                Start Recording
                              </Button>
                            ) : (
                              <>
                                <Button 
                                  onClick={stopRecording} 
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
                            onChange={handleAudioUpload}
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
                                setAudioSrc(null);
                                setTranscript("");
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
                              onChange={(e) => setTranscript(e.target.value)}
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
                      onClick={() => document.querySelector('[data-value="step1"]')?.click()}
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={() => document.querySelector('[data-value="step3"]')?.click()}
                      disabled={!audioSrc || !transcript}
                    >
                      Continue to Video Generation
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              
              {/* Step 3: Generate Video */}
              <TabsContent value="step3">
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
                            onClick={generateVideo}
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
                      onClick={() => document.querySelector('[data-value="step2"]')?.click()}
                      disabled={isGenerating}
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={() => {
                        // Reset everything to start over
                        setHeadshot(null);
                        setProcessedImage(null);
                        setAudioSrc(null);
                        setTranscript("");
                        setVideoSrc(null);
                        setIsGenerating(false);
                        setGenerationProgress(0);
                        document.querySelector('[data-value="step1"]')?.click();
                      }}
                      variant="outline"
                      disabled={isGenerating}
                    >
                      Start Over
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="mt-8 bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">How to Use Your Talking Head Video</h3>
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
