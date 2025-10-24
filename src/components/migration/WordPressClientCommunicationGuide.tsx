
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, MessageSquare, Calendar, Users, Download, Copy } from "lucide-react";

export default function WordPressClientCommunicationGuide() {
  const [copiedTemplate, setCopiedTemplate] = useState<string | null>(null);

  const emailTemplates = [
    {
      id: "pre-migration",
      title: "Pre-Migration Announcement",
      subject: "Exciting Website Improvements Coming Soon",
      timing: "1 week before migration",
      content: `Dear [Client Name],

I hope this message finds you well. I'm writing to inform you about some exciting improvements coming to our therapy practice website that will enhance your experience with our services.

**What's Happening:**
Over the next week, we'll be upgrading our website to a new platform that will provide:
• Faster loading times and better performance
• Improved appointment booking system
• Enhanced mobile experience
• Better security and reliability

**What This Means for You:**
• All your existing appointment links will continue to work
• No changes to your current therapy schedule
• The same trusted care you've come to expect
• Improved online experience for scheduling and resources

**Timeline:**
The upgrade will take place on [Date] during off-hours to minimize any disruption. You may notice the site is temporarily unavailable for a few hours, but everything will be back to normal by the next business day.

**Questions?**
If you have any concerns or questions about these improvements, please don't hesitate to reach out to me directly at [Phone] or [Email].

Thank you for your patience as we work to improve your experience.

Warm regards,
[Your Name]
[Your Credentials]
[Practice Name]`
    },
    {
      id: "during-migration",
      title: "Migration Day Notice",
      subject: "Website Maintenance in Progress - All Services Continue Normally",
      timing: "Day of migration",
      content: `Dear Valued Clients,

This is a brief update regarding the website improvements we mentioned last week.

**Current Status:**
Our website upgrade is currently in progress. You may notice:
• Temporary website unavailability (a few hours only)
• Some links may redirect to a maintenance page
• All therapy appointments continue as scheduled

**Important Reminders:**
• Your scheduled appointments are NOT affected
• All therapy services continue normally
• Emergency contact information remains the same: [Phone]
• For urgent needs, please call directly

**Expected Completion:**
We expect all improvements to be complete by [Time] today. The new website will be faster, more secure, and easier to use.

Thank you for your patience during this brief maintenance period.

Best regards,
[Your Name]
[Practice Name]`
    },
    {
      id: "post-migration",
      title: "Website Upgrade Complete",
      subject: "Your Improved Therapy Website Experience is Now Live",
      timing: "1 day after migration",
      content: `Dear [Client Name],

Great news! Our website improvements are now complete, and I'm excited to share the enhanced features available to you.

**What's New:**
✅ Faster, more responsive website
✅ Improved appointment booking system
✅ Better mobile experience
✅ Enhanced security and privacy protection
✅ Easier access to therapy resources and tools

**Getting Started:**
• Visit [Website URL] to explore the improvements
• Your existing bookmarks and links will work as before
• Appointment scheduling is now even easier
• New self-help resources are available in the Resources section

**Need Help?**
If you experience any issues or have questions about the new features, please contact me:
• Phone: [Phone Number]
• Email: [Email Address]
• Or use the new contact form on the website

**Feedback Welcome:**
I'd love to hear your thoughts on the improvements. Your feedback helps me continue to enhance your experience with our practice.

Thank you for your patience during the upgrade process.

Looking forward to continuing our work together,

[Your Name]
[Your Credentials]
[Practice Name]

P.S. Don't forget to explore the new resources section - there are some helpful tools for managing anxiety and depression that you might find useful between sessions.`
    }
  ];

  const socialMediaPosts = [
    {
      platform: "Facebook",
      timing: "1 week before",
      content: "🌟 Exciting news! We're upgrading our website to serve you better. Expect faster loading, easier appointment booking, and enhanced mobile experience. All services continue normally during the brief maintenance period next week. #TherapyPractice #WebsiteUpgrade #BetterCare"
    },
    {
      platform: "Instagram",
      timing: "Day of migration",
      content: "🔧 Website maintenance in progress today! While we're making improvements behind the scenes, all therapy appointments continue as scheduled. The new site will be live soon with better features for your mental health journey. #MaintenanceMode #ComingSoon #MentalHealthSupport"
    },
    {
      platform: "LinkedIn",
      timing: "After migration",
      content: "✨ Our practice website has been successfully upgraded! Clients can now enjoy faster performance, improved appointment booking, and better mobile accessibility. These improvements reflect our commitment to providing the best possible experience for those seeking mental health support. #ProfessionalDevelopment #ClientExperience #MentalHealthCare"
    }
  ];

  const faqResponses = [
    {
      question: "Will my appointment information be lost during the upgrade?",
      answer: "Absolutely not. All appointment data is securely backed up and will be fully preserved. Your scheduled sessions will continue exactly as planned."
    },
    {
      question: "Do I need to create a new account on the new website?",
      answer: "No, your existing account information will be transferred to the new system. You'll be able to log in with the same credentials you've always used."
    },
    {
      question: "Will the website look completely different?",
      answer: "The core design will remain familiar, but you'll notice improved navigation, faster loading times, and better mobile responsiveness. The changes are designed to enhance your experience while maintaining the trusted feel you're used to."
    },
    {
      question: "What if I have technical issues with the new website?",
      answer: "I'm here to help! If you experience any technical difficulties, please call me directly at [Phone] or email [Email]. I'll personally ensure any issues are resolved quickly."
    },
    {
      question: "Are my personal therapy records secure during this process?",
      answer: "Yes, absolutely. All client information is encrypted and securely transferred. The new website actually provides enhanced security features to better protect your privacy and confidential information."
    }
  ];

  const copyToClipboard = (content: string, templateId: string) => {
    navigator.clipboard.writeText(content);
    setCopiedTemplate(templateId);
    setTimeout(() => setCopiedTemplate(null), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-blue-600" />
            Client Communication Guide for WordPress Migration
          </CardTitle>
          <p className="text-gray-600">
            Ready-to-use templates and strategies for communicating with therapy clients during migration
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="emails" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="emails">Email Templates</TabsTrigger>
              <TabsTrigger value="social">Social Media</TabsTrigger>
              <TabsTrigger value="faq">FAQ Responses</TabsTrigger>
              <TabsTrigger value="timeline">Communication Timeline</TabsTrigger>
            </TabsList>

            <TabsContent value="emails" className="space-y-6">
              <div className="space-y-6">
                {emailTemplates.map((template) => (
                  <Card key={template.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{template.title}</h3>
                          <p className="text-sm text-gray-600">Subject: {template.subject}</p>
                          <Badge variant="outline" className="mt-2">{template.timing}</Badge>
                        </div>
                        <Button
                          onClick={() => copyToClipboard(template.content, template.id)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          {copiedTemplate === template.id ? (
                            <>✓ Copied</>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy Template
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                          {template.content}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              <div className="space-y-6">
                {socialMediaPosts.map((post, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{post.platform}</h3>
                          <Badge variant="outline">{post.timing}</Badge>
                        </div>
                        <Button
                          onClick={() => copyToClipboard(post.content, `social-${index}`)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          {copiedTemplate === `social-${index}` ? (
                            <>✓ Copied</>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy Post
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">{post.content}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="faq" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Common Client Questions & Responses</h3>
                {faqResponses.map((faq, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">Q: {faq.question}</h4>
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <p className="text-gray-700">A: {faq.answer}</p>
                        </div>
                        <Button
                          onClick={() => copyToClipboard(`Q: ${faq.question}\n\nA: ${faq.answer}`, `faq-${index}`)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          {copiedTemplate === `faq-${index}` ? (
                            <>✓ Copied</>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy Q&A
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-6">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Communication Timeline</h3>
                
                <div className="space-y-4">
                  {[
                    {
                      timing: "2 weeks before",
                      action: "Internal Planning",
                      description: "Finalize migration plan, test staging site, prepare communication materials"
                    },
                    {
                      timing: "1 week before",
                      action: "Client Announcement",
                      description: "Send pre-migration email to all clients, post on social media, update website banner"
                    },
                    {
                      timing: "3 days before",
                      action: "Reminder Notice",
                      description: "Send brief reminder email, post social media reminder"
                    },
                    {
                      timing: "Day of migration",
                      action: "Live Updates",
                      description: "Send day-of email, post maintenance notice, update voicemail message"
                    },
                    {
                      timing: "1 day after",
                      action: "Completion Announcement",
                      description: "Send success email, post celebration on social media, gather feedback"
                    },
                    {
                      timing: "1 week after",
                      action: "Follow-up",
                      description: "Check for any issues, send feedback survey, address any concerns"
                    }
                  ].map((item, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{item.action}</h4>
                              <Badge variant="outline">{item.timing}</Badge>
                            </div>
                            <p className="text-gray-600">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-lg text-green-800">✅ Communication Best Practices</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-green-700">
              <li>• Be transparent about timing and potential disruptions</li>
              <li>• Emphasize benefits and improvements for clients</li>
              <li>• Provide multiple contact methods during migration</li>
              <li>• Use warm, reassuring tone to reduce anxiety</li>
              <li>• Follow up to ensure client satisfaction</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg text-blue-800">💡 Pro Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-blue-700">
              <li>• Customize templates with your practice's voice</li>
              <li>• Schedule emails in advance using your email platform</li>
              <li>• Update your voicemail message during migration</li>
              <li>• Consider calling high-anxiety clients personally</li>
              <li>• Document any client feedback for future improvements</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
