
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* 
          CRITICAL: DO NOT REMOVE THIS SCRIPT
          The Softgen AI monitoring script is essential for core app functionality.
          The application will not function without it.
        */}
        <script 
          src="https://cdn.softgen.ai/script.js" 
          async 
          data-softgen-monitoring="true"
        />
        
        {/* Direct CSS injection for Mindful Greens color palette */}
        <style dangerouslySetInnerHTML={{ __html: `
          :root {
            --background: 60 5% 97%;
            --foreground: 160 30% 15%;
            --card: 0 0% 100%;
            --card-foreground: 160 30% 15%;
            --popover: 0 0% 100%;
            --popover-foreground: 160 30% 15%;
            --primary: 150 20% 53%;
            --primary-foreground: 0 0% 100%;
            --secondary: 210 15% 69%;
            --secondary-foreground: 160 30% 15%;
            --muted: 150 10% 96%;
            --muted-foreground: 160 15% 40%;
            --accent: 40 50% 60%;
            --accent-foreground: 160 30% 15%;
            --destructive: 0 84.2% 60.2%;
            --destructive-foreground: 0 0% 100%;
            --border: 150 15% 90%;
            --input: 150 15% 90%;
            --ring: 150 20% 53%;
          }
          
          .bg-amber-50 { background-color: hsl(150, 10%, 96%) !important; }
          .bg-amber-100 { background-color: hsl(150, 15%, 90%) !important; }
          .bg-amber-200 { background-color: hsl(150, 15%, 85%) !important; }
          .bg-amber-300 { background-color: hsl(150, 15%, 80%) !important; }
          .bg-amber-400 { background-color: hsl(150, 20%, 70%) !important; }
          .bg-amber-500 { background-color: hsl(150, 20%, 60%) !important; }
          .bg-amber-600 { background-color: hsl(150, 20%, 53%) !important; }
          .bg-amber-700 { background-color: hsl(150, 25%, 45%) !important; }
          
          .text-amber-400 { color: hsl(150, 20%, 70%) !important; }
          .text-amber-500 { color: hsl(150, 20%, 60%) !important; }
          .text-amber-600 { color: hsl(150, 20%, 53%) !important; }
          .text-amber-700 { color: hsl(150, 25%, 45%) !important; }
          
          .border-amber-100 { border-color: hsl(150, 15%, 90%) !important; }
          .border-amber-200 { border-color: hsl(150, 15%, 85%) !important; }
          .border-amber-300 { border-color: hsl(150, 15%, 80%) !important; }
          
          .hover\\:bg-amber-50:hover { background-color: hsl(150, 10%, 96%) !important; }
          .hover\\:bg-amber-100:hover { background-color: hsl(150, 15%, 90%) !important; }
          
          .hover\\:text-amber-400:hover { color: hsl(150, 20%, 70%) !important; }
          .hover\\:text-amber-600:hover { color: hsl(150, 20%, 53%) !important; }
          .hover\\:text-amber-700:hover { color: hsl(150, 25%, 45%) !important; }
          
          .from-amber-500 { --tw-gradient-from: hsl(150, 20%, 60%) !important; }
          .to-amber-600 { --tw-gradient-to: hsl(150, 20%, 53%) !important; }
          
          .bg-gradient-to-r.from-amber-500.to-amber-600 {
            background-image: linear-gradient(to right, hsl(150, 20%, 60%), hsl(150, 20%, 53%)) !important;
          }
        `}} />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
