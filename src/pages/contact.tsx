import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageCircle, Calendar } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { LocalBusinessData, ContactPageData } from "@/types/schema";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "email",
    urgency: "routine"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled by SimplePractice or secure contact service
    window.open("https://ahealthieryoucounselingcenter.clientsecure.me/contact", "_blank");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Enhanced schema markup for contact page
  const businessSchema: LocalBusinessData = {
    "@type": "LocalBusiness",
    name: "A Healthier You Counseling Center, PLLC",
    description: "Mental health therapy services specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    url: "https://ahycc.com/contact",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S Saginaw St, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI",
      postalCode: "48439",
      addressCountry: "US"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "42.927563",
      longitude: "-83.628977"
    },
    telephone: "+18662272708",
    email: "kevin@ahycc.com",
    priceRange: "$$",
    openingHours: [
      "Mo 09:00-17:00",
      "Tu 09:00-17:00", 
      "We 09:00-17:00",
      "Th 09:00-17:00",
      "Fr 09:00-17:00"
    ],
    hasMap: "https://www.google.com/maps/place/10751+S+Saginaw+St+Suite+L,+Grand+Blanc,+MI+48439"
  };

  const contactPageSchema: ContactPageData = {
    "@type": "ContactPage",
    name: "Contact A Healthier You Counseling Center",
    description: "Contact Kevin B. Stachowiak, LMSW for therapy appointments and mental health services in Grand Blanc, Michigan.",
    url: "https://ahycc.com/contact",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "A Healthier You Counseling Center, PLLC",
      telephone: "+18662272708",
      email: "kevin@ahycc.com"
    }
  };

  return (
    <Layout>
      <Head>
        <title>Contact Kevin B. Stachowiak, LMSW | Schedule Therapy Appointment | Grand Blanc, MI</title>
        <meta name="description" content="Contact Kevin B. Stachowiak, Licensed Masters Social Worker in Grand Blanc, MI. Schedule therapy appointments for depression, anxiety, and LGBTQ+ affirming care. Call (866) 227-2708." />
        <meta name="keywords" content="contact therapist Grand Blanc MI, schedule therapy appointment, mental health counselor near me, therapy booking Grand Blanc, LMSW Michigan contact" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Contact Kevin B. Stachowiak, LMSW | Schedule Therapy Appointment" />
        <meta property="og:description" content="Contact Licensed Masters Social Worker in Grand Blanc, MI for therapy appointments. Specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta property="og:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        <meta property="og:url" content="https://ahycc.com/contact" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Kevin B. Stachowiak, LMSW | Schedule Therapy Appointment" />
        <meta name="twitter:description" content="Contact Licensed Masters Social Worker in Grand Blanc, MI for therapy appointments." />
        <meta name="twitter:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://ahycc.com/contact" />
        
        {/* Author and publisher meta tags */}
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <link rel="author" href="https://ahycc.com/about" />
        <link rel="publisher" href="https://ahycc.com" />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* Voice search optimization */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
      </Head>
      
      {/* Schema markup for SEO */}
      <SchemaMarkup type="LocalBusiness" data={businessSchema} />
      <SchemaMarkup type="WebSite" data={contactPageSchema} />
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Contact Me</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to take the first step toward better mental health? I'm here to help. Reach out to schedule a consultation or ask any questions about therapy services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-6 mb-8">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Phone className="h-6 w-6 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone</h3>
                        <p className="text-gray-600 mb-2">
                          <a href="tel:+18662272708" className="hover:text-sage-600 transition-colors text-lg" aria-label="Call (866) 227-2708">
                            (866) 227-2708
                          </a>
                        </p>
                        <p className="text-sm text-gray-500">
                          Mon-Fri: 9:00 AM - 5:00 PM<br />
                          Leave a voicemail for after-hours inquiries
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Mail className="h-6 w-6 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                        <p className="text-gray-600 mb-2">
                          <a href="mailto:kevin@ahycc.com" className="hover:text-sage-600 transition-colors text-lg" aria-label="Email kevin@ahycc.com">
                            kevin@ahycc.com
                          </a>
                        </p>
                        <p className="text-sm text-gray-500">
                          I typically respond within 24-48 hours
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <MapPin className="h-6 w-6 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Office Location</h3>
                        <p className="text-gray-600 mb-2">
                          <a 
                            href="https://www.google.com/maps/place/10751+S+Saginaw+St+Suite+L,+Grand+Blanc,+MI+48439" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:text-sage-600 transition-colors"
                            aria-label="View office location on Google Maps"
                          >
                            10751 S Saginaw St, Suite L<br />
                            Grand Blanc, MI 48439
                          </a>
                        </p>
                        <p className="text-sm text-gray-500">
                          Easily accessible with parking available<br />
                          Telehealth sessions also available
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Calendar className="h-6 w-6 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Online Scheduling</h3>
                        <p className="text-gray-600 mb-4">
                          Schedule appointments directly through my secure client portal
                        </p>
                        <AppointmentWidget />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Crisis Resources */}
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <div className="bg-red-100 p-3 rounded-full mr-4">
                      <MessageCircle className="h-6 w-6 text-red-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-red-900 mb-2">Crisis Support</h3>
                      <p className="text-red-800 mb-3">
                        If you're experiencing a mental health emergency, please contact:
                      </p>
                      <ul className="space-y-2 text-red-800">
                        <li>• <strong>Emergency:</strong> Call 911</li>
                        <li>• <strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                        <li>• <strong>National Suicide Prevention Lifeline:</strong> 988</li>
                        <li>• <strong>LGBTQ National Hotline:</strong> 1-888-843-4564</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Send a Message</h2>
              
              <Card className="border-sage-200">
                <CardContent className="p-8">
                  <div className="bg-sage-50 p-4 rounded-lg mb-6">
                    <p className="text-sm text-gray-700">
                      <strong>Privacy Notice:</strong> This form is for general inquiries only. Please do not include sensitive personal health information. For secure communication, use the client portal after scheduling an appointment.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="min-h-[44px]"
                          aria-describedby="name-help"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="min-h-[44px]"
                          aria-describedby="email-help"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="min-h-[44px]"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredContact" className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Contact Method
                      </label>
                      <select
                        id="preferredContact"
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleInputChange}
                        className="w-full min-h-[44px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-sage-500"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                        Urgency Level
                      </label>
                      <select
                        id="urgency"
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="w-full min-h-[44px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-sage-500"
                      >
                        <option value="routine">Routine (within 2-3 days)</option>
                        <option value="urgent">Urgent (within 24 hours)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        className="resize-none"
                        placeholder="Please briefly describe how I can help you or any questions you have about therapy services..."
                        aria-describedby="message-help"
                      />
                      <p id="message-help" className="text-xs text-gray-500 mt-1">
                        Please do not include sensitive personal health information in this message.
                      </p>
                    </div>

                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        className="mt-1 mr-3 h-4 w-4 text-sage-600 focus:ring-sage-500 border-gray-300 rounded"
                      />
                      <label htmlFor="consent" className="text-sm text-gray-700">
                        I understand that this form is for general inquiries only and that no therapeutic relationship is established through this contact. For urgent mental health concerns, I will contact emergency services or crisis hotlines. *
                      </label>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-sage-600 hover:bg-sage-700 min-h-[44px] text-white"
                      aria-label="Send message to Kevin B. Stachowiak"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <div className="mt-8 space-y-4">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">What to Expect</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• I typically respond to new inquiries within 24-48 hours</li>
                      <li>• Initial consultations can be scheduled by phone or online</li>
                      <li>• Both in-person and telehealth appointments available</li>
                      <li>• Insurance verification assistance provided</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Before Your First Session</h3>
                    <p className="text-gray-700 mb-3">
                      Once we schedule your appointment, you'll receive:
                    </p>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Secure client portal access for intake forms</li>
                      <li>• Information about what to expect in therapy</li>
                      <li>• Details about my approach and specialties</li>
                      <li>• Insurance and payment information</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-sage-50 p-8 rounded-lg text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Ready to Get Started?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Learn About Services</h4>
                <Button asChild variant="outline" className="min-h-[44px]">
                  <Link href="/services">View Services</Link>
                </Button>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Read FAQs</h4>
                <Button asChild variant="outline" className="min-h-[44px]">
                  <Link href="/faq">Common Questions</Link>
                </Button>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">About Kevin</h4>
                <Button asChild variant="outline" className="min-h-[44px]">
                  <Link href="/about">My Approach</Link>
                </Button>
              </div>
            </div>
          </div>
          
          {/* E-E-A-T Authority Footer */}
          <div className="mt-12 pt-8 border-t border-sage-200 text-center">
            <p className="text-sm text-gray-600">
              <strong>Reviewed by Kevin B. Stachowiak, MSW, LMSW</strong><br />
              Licensed Masters Social Worker | A Healthier You Counseling Center, PLLC<br />
              10751 S Saginaw St, Suite L, Grand Blanc, MI 48439 | (866) 227-2708
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}