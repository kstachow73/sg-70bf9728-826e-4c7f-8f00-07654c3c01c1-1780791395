
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image as ImageIcon, User, FileImage } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MetaTags from "@/components/seo/MetaTags";
import Image from "next/image";
import dynamic from "next/dynamic";
import ClientOnly from "@/components/ClientOnly";

// Import PhotoEditor component with dynamic import to prevent hydration errors
const PhotoEditor = dynamic(() => import("@/components/image/PhotoEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[400px]">
      <p className="text-gray-500">Loading photo editor...</p>
    </div>
  )
});

// Client-side only headshot editor content
const HeadshotEditorContent = dynamic(() => import("@/components/image/HeadshotEditorContent"), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
      <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500">Loading headshot editor...</p>
      </div>
    </div>
  )
});

export default function HeadshotEditor() {
  return (
    <Layout>
      <MetaTags 
        title="Headshot Editor | A Healthier You Counseling Center"
        description="Create a professional headshot for your therapy website from an existing photo."
      />
      
      <ClientOnly fallback={
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
          <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">Loading headshot editor...</p>
          </div>
        </div>
      }>
        <HeadshotEditorContent />
      </ClientOnly>
    </Layout>
  );
}
