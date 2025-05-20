import Layout from "@/components/layout/Layout";
import ReferralHub from "@/components/referrals/ReferralHub";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserPlus, Shield, Clock, CheckCircle } from "lucide-react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ServiceData } from "@/types/schema";

export default function ProviderReferralsPage() {
  const schemaData: ServiceData = {
    "@type": "Service",
    name: "Provider Referral Portal",
    description: "A secure portal for healthcare providers to refer patients for mental health services at A Healthier You Counseling Center.",
    provider: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    serviceType: "Mental Health Referral Service",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  return (
    <Layout>
      <SchemaMarkup type="Service" data={schemaData} />
      
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Provider Referral Portal</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A secure system for healthcare providers to refer patients for mental health services
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12">
            <Card className="p-6 border-amber-200">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full flex items-center justify-center w-12 h-12 flex-shrink-0">
                  <UserPlus className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">For Healthcare Providers</h2>
                  <p className="text-gray-600">
                    Thank you for considering A Healthier You Counseling Center for your patient referrals. Our secure referral system streamlines the process, ensuring your patients receive timely and appropriate care.
                  </p>
                </div>
              </div>
              
              <Separator className="my-6 bg-amber-100" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-amber-500 mr-2" />
                    <h3 className="font-medium text-gray-800">Secure & HIPAA Compliant</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    All patient information is encrypted and protected in accordance with HIPAA regulations.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-amber-500 mr-2" />
                    <h3 className="font-medium text-gray-800">Timely Response</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    We respond to all referrals within 1-2 business days, with urgent cases prioritized.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                    <h3 className="font-medium text-gray-800">Collaborative Care</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    We work closely with referring providers to ensure coordinated, comprehensive care.
                  </p>
                </div>
              </div>
            </Card>
          </div>
          
          <ReferralHub />
          
          <div className="mt-12 text-center text-gray-600 max-w-2xl mx-auto">
            <p className="mb-4">
              For direct provider-to-provider consultation or to discuss complex cases, please call our provider line at (866) 227-2708 ext. 2.
            </p>
            <p className="text-sm">
              Note: For demonstration purposes, this portal uses sample login credentials. Healthcare providers can request actual credentials by contacting our office.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
