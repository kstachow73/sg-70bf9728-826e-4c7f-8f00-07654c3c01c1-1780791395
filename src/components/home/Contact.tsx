
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ContactProps {
  email: string;
  phone: string;
  location: string;
}

export default function Contact({ email, phone, location }: ContactProps) {
  const contactDetails = [
    {
      icon: <Mail className="w-6 h-6 text-emerald-600" />,
      title: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: <Phone className="w-6 h-6 text-emerald-600" />,
      title: "Phone",
      value: phone,
      href: `tel:${phone}`,
    },
    {
      icon: <MapPin className="w-6 h-6 text-emerald-600" />,
      title: "Office Location",
      value: location,
      href: "https://www.google.com/maps/search/?api=1&query=10751+S.+Saginaw+Street%2C+Suite+L%2C+Grand+Blanc%2C+MI+48439",
      target: "_blank",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-sage-50" id="contact">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Contact Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to take the first step? Reach out to schedule a consultation or learn more about my services.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
            <div className="space-y-6">
              {contactDetails.map((detail, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    {detail.icon}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-800">{detail.title}</h4>
                    <a
                      href={detail.href}
                      target={detail.target}
                      rel={detail.target === "_blank" ? "noopener noreferrer" : undefined}
                      className="text-gray-600 hover:text-emerald-600 transition-colors"
                    >
                      {detail.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Card className="p-8 shadow-lg">
            <CardContent>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Begin?</h3>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}