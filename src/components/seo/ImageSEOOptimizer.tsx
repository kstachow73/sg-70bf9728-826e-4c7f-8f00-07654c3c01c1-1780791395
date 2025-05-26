
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Image, Download, Compress, FileText } from "lucide-react";

interface ImageSEOData {
  id: string;
  src: string;
  originalFilename: string;
  optimizedFilename: string;
  alt: string;
  title: string;
  caption?: string;
  fileSize: number;
  optimizedSize: number;
  dimensions: { width: number; height: number };
  format: string;
  keywords: string[];
  contextualRelevance: number;
}

interface ImageSEOOptimizerProps {
  images: ImageSEOData[];
  onOptimize: (imageId: string, optimizations: Partial<ImageSEOData>) => void;
}

export default function ImageSEOOptimizer({ images, onOptimize }: ImageSEOOptimizerProps) {
  const [selectedImage, setSelectedImage] = useState<ImageSEOData | null>(null);
  const [editingAlt, setEditingAlt] = useState("");
  const [editingTitle, setEditingTitle] = useState("");
  const [editingCaption, setEditingCaption] = useState("");
  const [editingKeywords, setEditingKeywords] = useState<string[]>([]);

  useEffect(() => {
    if (selectedImage) {
      setEditingAlt(selectedImage.alt);
      setEditingTitle(selectedImage.title);
      setEditingCaption(selectedImage.caption || "");
      setEditingKeywords(selectedImage.keywords);
    }
  }, [selectedImage]);

  const generateOptimizedFilename = (originalName: string, keywords: string[]) => {
    const extension = originalName.split('.').pop();
    const keywordSlug = keywords.slice(0, 3).join('-').toLowerCase().replace(/[^a-z0-9-]/g, '');
    return `${keywordSlug}-therapy-grand-blanc-mi.${extension}`;
  };

  const generateAltText = (keywords: string[], context: string) => {
    return `${keywords.slice(0, 2).join(' and ')} therapy session at A Healthier You Counseling Center in Grand Blanc, Michigan`;
  };

  const calculateCompressionSavings = (original: number, optimized: number) => {
    return Math.round(((original - optimized) / original) * 100);
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const handleSaveOptimizations = () => {
    if (!selectedImage) return;

    const optimizedFilename = generateOptimizedFilename(selectedImage.originalFilename, editingKeywords);
    
    onOptimize(selectedImage.id, {
      optimizedFilename,
      alt: editingAlt,
      title: editingTitle,
      caption: editingCaption,
      keywords: editingKeywords
    });

    setSelectedImage(null);
  };

  const generateStructuredData = (image: ImageSEOData) => {
    return {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: image.src,
      name: image.title,
      description: image.alt,
      caption: image.caption,
      width: image.dimensions.width,
      height: image.dimensions.height,
      encodingFormat: image.format,
      keywords: image.keywords.join(", "),
      about: {
        "@type": "MedicalBusiness",
        name: "A Healthier You Counseling Center",
        address: {
          "@type": "PostalAddress",
          streetAddress: "10751 S. Saginaw Street, Suite L",
          addressLocality: "Grand Blanc",
          addressRegion: "MI",
          postalCode: "48439"
        }
      }
    };
  };

  return (
    <div className="space-y-6">
      {/* Image SEO Overview */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Image className="h-5 w-5" />
            Image SEO Optimization Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-800">{images.length}</div>
              <div className="text-sm text-sage-600">Total Images</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {images.filter(img => img.contextualRelevance >= 80).length}
              </div>
              <div className="text-sm text-sage-600">Well Optimized</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {images.filter(img => img.contextualRelevance >= 60 && img.contextualRelevance < 80).length}
              </div>
              <div className="text-sm text-sage-600">Needs Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {images.filter(img => img.contextualRelevance < 60).length}
              </div>
              <div className="text-sm text-sage-600">Poor Optimization</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((image) => (
          <Card key={image.id} className="border-sage-200 hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="aspect-video relative overflow-hidden rounded-md bg-sage-100">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <Badge 
                  className={`absolute top-2 right-2 ${getRelevanceColor(image.contextualRelevance)}`}
                >
                  {image.contextualRelevance}% Optimized
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-sage-800 text-sm truncate">{image.originalFilename}</p>
                  <p className="text-xs text-sage-600">
                    {image.dimensions.width} × {image.dimensions.height} • {(image.fileSize / 1024).toFixed(1)}KB
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Alt Text:</p>
                  <p className="text-xs text-sage-600 line-clamp-2">{image.alt || "Missing alt text"}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {image.keywords.slice(0, 3).map((keyword, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                    {image.keywords.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{image.keywords.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-sage-600">
                    <Compress className="h-3 w-3" />
                    {calculateCompressionSavings(image.fileSize, image.optimizedSize)}% saved
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedImage(image)}
                  >
                    Optimize
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Image Editor Modal */}
      {selectedImage && (
        <Card className="border-sage-200 bg-sage-50">
          <CardHeader>
            <CardTitle className="text-sage-800">
              Optimize Image: {selectedImage.originalFilename}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="aspect-video relative overflow-hidden rounded-md bg-white">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-sage-700">Current Filename:</p>
                  <p className="text-sm text-sage-600 font-mono">{selectedImage.originalFilename}</p>
                  
                  <p className="text-sm font-medium text-sage-700">Suggested Filename:</p>
                  <p className="text-sm text-green-600 font-mono">
                    {generateOptimizedFilename(selectedImage.originalFilename, editingKeywords)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-sage-700 mb-2 block">
                    Alt Text (Required for Accessibility)
                  </label>
                  <Textarea
                    value={editingAlt}
                    onChange={(e) => setEditingAlt(e.target.value)}
                    placeholder="Describe the image for screen readers and SEO"
                    className="min-h-[80px]"
                  />
                  <p className="text-xs text-sage-500 mt-1">
                    Suggested: {generateAltText(editingKeywords, "therapy")}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-sage-700 mb-2 block">
                    Title Attribute
                  </label>
                  <Input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    placeholder="Image title for hover tooltip"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-sage-700 mb-2 block">
                    Caption (Optional)
                  </label>
                  <Input
                    value={editingCaption}
                    onChange={(e) => setEditingCaption(e.target.value)}
                    placeholder="Image caption for context"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-sage-700 mb-2 block">
                    SEO Keywords (comma-separated)
                  </label>
                  <Input
                    value={editingKeywords.join(", ")}
                    onChange={(e) => setEditingKeywords(e.target.value.split(",").map(k => k.trim()))}
                    placeholder="therapy, counseling, mental health"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSaveOptimizations} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Apply Optimizations
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedImage(null)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Structured Data Preview */}
      {selectedImage && (
        <Card className="border-sage-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sage-800">
              <FileText className="h-5 w-5" />
              Image Structured Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-gray-100 p-4 rounded-md text-xs overflow-x-auto">
              {JSON.stringify(generateStructuredData(selectedImage), null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
