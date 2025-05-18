
import dynamic from "next/dynamic";

// Import Layout dynamically to prevent SSR
const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false
});

// Import MetaTags dynamically to prevent SSR
const MetaTags = dynamic(() => import("@/components/seo/MetaTags"), {
  ssr: false
});

// Completely disable SSR for the HeadshotEditorContent component
const HeadshotEditorContent = dynamic(() => import("@/components/image/HeadshotEditorContent"), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
      <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[600px]">
        <p className="text-gray-500">Loading headshot editor...</p>
      </div>
    </div>
  )
});

// Client-only component with no SSR
function HeadshotEditorPage() {
  return (
    <Layout>
      <MetaTags 
        title="Headshot Editor | A Healthier You Counseling Center"
        description="Create a professional headshot for your therapy website from an existing photo."
      />
      <HeadshotEditorContent />
    </Layout>
  );
}

// Ensure the entire page is client-side rendered
export default dynamic(() => Promise.resolve(HeadshotEditorPage), {
  ssr: false
});
