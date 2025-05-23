import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfServicePage() {
  return (
    <Layout>
      <Head>
        <title>Terms of Service | A Healthier You Counseling Center</title>
        <meta name="description" content="Terms of service for A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-sage-900 mb-8 text-center">Terms of Service</h1>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Professional Services</CardTitle>
            </CardHeader>
            <CardContent>
              <p>A Healthier You Counseling Center provides professional mental health services. By using our services, you agree to these terms.</p>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Appointment Policies</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-2">
                <li>24-hour cancellation notice required</li>
                <li>Late cancellations may incur fees</li>
                <li>Sessions are 50 minutes unless otherwise specified</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Payment Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-2">
                <li>Payment due at time of service</li>
                <li>Insurance claims processed when applicable</li>
                <li>Self-pay rates available upon request</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Questions about these terms? Contact us at (866) 227-2708 or help@ahycc.com</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </Layout>
  );
}