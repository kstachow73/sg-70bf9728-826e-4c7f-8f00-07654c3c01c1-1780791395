import Layout from "@/components/layout/Layout";
import ClientDocumentHub from "@/components/documents/ClientDocumentHub";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText, Shield } from "lucide-react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ServiceData } from "@/types/schema";

export default function ClientDocumentsPage() {
  const schemaData: ServiceData = {
    "@type": "Service",
    name: "Client Document Portal",
    description: "Access and complete important therapy forms and documents securely online.",
    provider: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    serviceType: "Mental Health Services",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  return (
    <Layout>
      <SchemaMarkup type="Service" data={schemaData} />
      
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Document Portal</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access and complete your therapy forms securely online
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12">
            <Card className="p-6 border-amber-200">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full flex items-center justify-center w-12 h-12 flex-shrink-0">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">Secure & Confidential</h2>
                  <p className="text-gray-600">
                    Your privacy is our priority. All documents and information shared through this portal are encrypted and protected in accordance with HIPAA regulations. Only you and your therapist have access to your documents.
                  </p>
                </div>
              </div>
              
              <Separator className="my-6 bg-amber-100" />
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-800 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-amber-500" />
                  Benefits of Our Document Portal
                </h3>
                
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    <span>Complete required forms before your first appointment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    <span>Access your documents anytime, anywhere</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    <span>Download, print, or email forms as needed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    <span>Track your progress in completing required paperwork</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    <span>Access helpful therapy resources and guides</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
          
          <ClientDocumentHub 
            clientName="New Client"
            appointmentDate="Your scheduled appointment date will appear here"
          />
          
          <div className="mt-12 text-center text-gray-600 max-w-2xl mx-auto">
            <p className="mb-4">
              If you have any questions about completing these forms or need assistance, please contact our office at (866) 227-2708 or email us at info@ahycc.com.
            </p>
            <p className="text-sm">
              Note: For demonstration purposes, this portal shows sample documents. When you become a client, you will receive a personalized link to access your specific documents.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
