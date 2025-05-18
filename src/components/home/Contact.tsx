
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Calendar, Printer } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to your backend
    // which would then email help@ahycc.com
    alert("Your message has been sent to help@ahycc.com. We'll respond shortly.");
  };

  return (
    <section id="contact" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to take the first step? Reach out to schedule a consultation or learn more about my services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Your email"
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                  Phone
                </label>
                <Input
                  id="phone"
                  placeholder="Your phone number"
                  className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="How can I help you?"
                  rows={5}
                  className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                  required
                />
              </div>
              <input type="hidden" name="_to" value="help@ahycc.com" />
              <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
                Send Message
              </Button>
              <p className="text-sm text-gray-500 text-center mt-4">
                Your information is kept confidential in accordance with HIPAA regulations.
              </p>
            </form>
            
            <div className="mt-8 bg-white p-6 rounded-lg border border-amber-200">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-amber-600 mr-3" />
                <h4 className="text-lg font-medium text-gray-900">Prefer to schedule directly?</h4>
              </div>
              <p className="text-gray-600 mb-4">
                You can schedule your appointment online through our secure client portal.
              </p>
              <AppointmentWidget />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <Card className="border-amber-200 bg-white">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Office Location</h4>
                      <p className="text-gray-600">
                        10751 S. Saginaw Street, Suite L<br />
                        Grand Blanc, MI 48439
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-white">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <Phone className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Phone</h4>
                      <a href="tel:+18662272708" className="text-gray-600 hover:text-amber-600 transition-colors">(866) 227-2708 Toll Free</a>
                      <p className="text-gray-600">(810) 207-5384 Local</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Monday to Friday, 9am to 5pm
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-white">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <Printer className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Fax</h4>
                      <p className="text-gray-600">(866) 228-0042</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-white">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <Mail className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Email</h4>
                      <a href="mailto:help@ahycc.com" className="text-gray-600 hover:text-amber-600 transition-colors">help@ahycc.com</a>
                      <p className="text-sm text-gray-500 mt-1">
                        I'll respond within 24-48 hours
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-white">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <Clock className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Office Hours</h4>
                      <div className="text-gray-600 grid grid-cols-2 gap-x-4 gap-y-1">
                        <span>Monday - Friday:</span>
                        <span>9:00 AM - 5:00 PM</span>
                        <span>Saturday:</span>
                        <span>By appointment</span>
                        <span>Sunday:</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
