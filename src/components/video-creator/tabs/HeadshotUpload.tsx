
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Upload, RefreshCw } from "lucide-react";
import Image from "next/image";

interface HeadshotUploadProps {
  headshot: string | null;
  processedImage: string | null;
  isProcessing: boolean;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNext: () => void;
}

export function HeadshotUpload({
  headshot,
  processedImage,
  isProcessing,
  onUpload,
  onNext
}: HeadshotUploadProps) {
  return (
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
                onChange={onUpload}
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
                <Image 
                  src={headshot}
                  alt="Your headshot"
                  width={256}
                  height={256}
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
          onClick={onNext}
          disabled={!processedImage}
        >
          Continue to Voice
        </Button>
      </CardFooter>
    </Card>
  );
}
