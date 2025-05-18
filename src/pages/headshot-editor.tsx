
import Layout from "@/components/layout/Layout";
import MetaTags from "@/components/seo/MetaTags";
import { Suspense } from "react";
import dynamic from "next/dynamic";

// Dynamically import the HeadshotEditorContent component with SSR disabled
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
      <Suspense fallback={
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
          <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">Loading headshot editor...</p>
          </div>
        </div>
      }>
        <HeadshotEditorContent />
      </Suspense>
    </Layout>
  );
}
