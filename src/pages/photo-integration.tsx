
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Download, Image as ImageIcon, Save } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import MetaTags from "@/components/seo/MetaTags";
import Link from "next/link";

export default function PhotoIntegration() {
  const [selectedStyle, setSelectedStyle] = useState<string>("rectangular");
  const [selectedSize, setSelectedSize] = useState<string>("large");
  const { toast } = useToast();
  
  const handleSaveSelection = () => {
    toast({
      title: "Photo Style Saved",
      description: "Your photo style preferences have been saved and will be applied across the website.",
    });
  };

  return (
    <Layout>
      <MetaTags 
        title="Photo Integration | A Healthier You Counseling Center"
        description="Customize how your professional photo appears on your therapy website."
      />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Professional Photo Integration</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Customize how your professional photo appears across your therapy website.
            </p>
          </div>
          
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Your Professional Photo</CardTitle>
              <CardDescription>
                This is your current professional photo that will be used across the website.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <div className="relative w-64 h-64 rounded-lg overflow-hidden">
                <Image
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Professional headshot"
                  fill
                  className="object-cover"
                  sizes="256px"
                  priority
                />
              </div>
            </CardContent>
          </Card>
          
          <Tabs defaultValue="style" className="mb-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="style">Photo Style</TabsTrigger>
              <TabsTrigger value="preview">Website Preview</TabsTrigger>
            </TabsList>
            
            <TabsContent value="style" className="space-y-6 pt-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Choose Photo Style</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card 
                    className={`cursor-pointer transition-all ${selectedStyle === "rectangular" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedStyle("rectangular")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className="relative w-40 h-40 mb-4 rounded-lg overflow-hidden">
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Rectangular style"
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedStyle === "rectangular" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Rectangular</span>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card 
                    className={`cursor-pointer transition-all ${selectedStyle === "circular" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedStyle("circular")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className="relative w-40 h-40 mb-4 rounded-full overflow-hidden">
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Circular style"
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedStyle === "circular" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Circular</span>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card 
                    className={`cursor-pointer transition-all ${selectedStyle === "soft-edge" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedStyle("soft-edge")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className="relative w-40 h-40 mb-4 rounded-3xl overflow-hidden">
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Soft edge style"
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedStyle === "soft-edge" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Soft Edges</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-4">Choose Size Preference</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card 
                    className={`cursor-pointer transition-all ${selectedSize === "small" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedSize("small")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className={`relative w-20 h-20 mb-4 ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-2xl" : "rounded-lg"} overflow-hidden`}>
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Small size"
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedSize === "small" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Small</span>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card 
                    className={`cursor-pointer transition-all ${selectedSize === "medium" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedSize("medium")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className={`relative w-32 h-32 mb-4 ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-2xl" : "rounded-lg"} overflow-hidden`}>
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Medium size"
                          fill
                          className="object-cover"
                          sizes="128px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedSize === "medium" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Medium</span>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card 
                    className={`cursor-pointer transition-all ${selectedSize === "large" ? "ring-2 ring-amber-600" : "hover:shadow-md"}`}
                    onClick={() => setSelectedSize("large")}
                  >
                    <CardContent className="p-4 flex flex-col items-center">
                      <div className={`relative w-40 h-40 mb-4 ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-2xl" : "rounded-lg"} overflow-hidden`}>
                        <Image
                          src="/portrait-bottom-right-maspdqw7.png"
                          alt="Large size"
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                      <div className="flex items-center">
                        {selectedSize === "large" && <Check className="h-4 w-4 text-amber-600 mr-1" />}
                        <span>Large</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSaveSelection}>
                  Save Preferences
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="preview" className="pt-6">
              <div className="space-y-8">
                <h3 className="text-lg font-medium mb-4">Preview Your Photo in Website Sections</h3>
                
                {/* Hero Section Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Homepage Hero Section</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-amber-50 p-6 rounded-lg">
                      <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className={`relative ${selectedSize === "small" ? "w-24 h-24" : selectedSize === "medium" ? "w-32 h-32" : "w-48 h-48"} ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-3xl" : "rounded-lg"} overflow-hidden shadow-lg`}>
                          <Image
                            src="/portrait-bottom-right-maspdqw7.png"
                            alt="Therapist portrait"
                            fill
                            className="object-cover"
                            sizes={selectedSize === "small" ? "96px" : selectedSize === "medium" ? "128px" : "192px"}
                          />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold mb-2">Kevin Stachowiak, LMSW</h2>
                          <p className="text-gray-700 mb-4">Licensed Therapist in Grand Blanc, MI</p>
                          <p className="text-gray-600">Specializing in depression, anxiety, and relationship counseling.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* About Section Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle>About Page</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white p-6 rounded-lg">
                      <div className="flex flex-col md:flex-row items-start gap-8">
                        <div className={`relative ${selectedSize === "small" ? "w-32 h-32" : selectedSize === "medium" ? "w-48 h-48" : "w-64 h-64"} ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-3xl" : "rounded-lg"} overflow-hidden shadow-lg`}>
                          <Image
                            src="/portrait-bottom-right-maspdqw7.png"
                            alt="Therapist portrait"
                            fill
                            className="object-cover"
                            sizes={selectedSize === "small" ? "128px" : selectedSize === "medium" ? "192px" : "256px"}
                          />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold mb-3">About Kevin Stachowiak</h2>
                          <p className="text-gray-700 mb-3">
                            As a Licensed Master Social Worker (LMSW), I bring a compassionate and evidence-based approach to therapy. My practice focuses on creating a safe, non-judgmental space where you can explore challenges and develop practical skills for lasting change.
                          </p>
                          <p className="text-gray-700">
                            With specialized training in Cognitive Behavioral Therapy (CBT) and trauma-informed care, I help clients navigate depression, anxiety, relationship issues, and life transitions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Testimonial Section Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Testimonial Section</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-amber-50 p-6 rounded-lg">
                      <div className="flex flex-col items-center text-center">
                        <div className={`relative ${selectedSize === "small" ? "w-16 h-16" : selectedSize === "medium" ? "w-20 h-20" : "w-24 h-24"} ${selectedStyle === "circular" ? "rounded-full" : selectedStyle === "soft-edge" ? "rounded-2xl" : "rounded-lg"} overflow-hidden shadow-lg mb-4`}>
                          <Image
                            src="/portrait-bottom-right-maspdqw7.png"
                            alt="Therapist portrait"
                            fill
                            className="object-cover"
                            sizes={selectedSize === "small" ? "64px" : selectedSize === "medium" ? "80px" : "96px"}
                          />
                        </div>
                        <p className="text-gray-700 italic mb-4">
                          "I'm committed to helping you develop the insights and skills needed to overcome challenges and create a more fulfilling life."
                        </p>
                        <p className="font-semibold">Kevin Stachowiak, LMSW</p>
                        <p className="text-sm text-gray-600">Licensed Master Social Worker</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="flex justify-between mt-8">
                <Button variant="outline" asChild>
                  <Link href="/">
                    Return to Homepage
                  </Link>
                </Button>
                <Button onClick={handleSaveSelection}>
                  Apply to Website
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}
