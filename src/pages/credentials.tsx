
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, Award, FileText, BookOpen, Calendar, Newspaper, Video, Mic } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import { siteConfig } from "@/config/siteConfig";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function CredentialsPage() {
  // Breadcrumb data for SEO
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Credentials", path: "/credentials" }
  ];

  // Schema data for SEO
  const personSchema = {
    "@type": "Person",
    name: siteConfig.therapist.name,
    description: siteConfig.therapist.bio,
    image: "/portrait-bottom-right-maspdqw7.png",
    jobTitle: siteConfig.therapist.title,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url
    },
    knowsAbout: siteConfig.therapist.specialties,
    hasCredential: siteConfig.therapist.licenses.map(license => license.name),
    alumniOf: siteConfig.therapist.education.map(edu => ({
      "@type": "CollegeOrUniversity",
      name: edu.institution
    })),
    url: `${siteConfig.url}/credentials`,
    sameAs: [
      siteConfig.profiles.psychologyToday,
      siteConfig.profiles.therapyDen,
      siteConfig.profiles.goodTherapy,
      siteConfig.profiles.monarch
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Professional Credentials & Qualifications | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Learn about Kevin B. Stachowiak's professional credentials, education, specialized training, and continuing education in mental health therapy."
        />
        <meta 
          name="keywords" 
          content="therapist credentials, LMSW, licensed social worker, mental health qualifications, therapy certifications, Michigan therapist, Grand Blanc therapist"
        />
      </Head>
      
      {/* Schema markup for SEO */}
      <SchemaMarkup type="Person" data={personSchema} />
      <BreadcrumbSchema items={breadcrumbItems} />
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
              <div className="w-48 h-48 relative rounded-full overflow-hidden border-4 border-sage-200 flex-shrink-0">
                <Image 
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak, LMSW"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              <div className="text-center md:text-left">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  Kevin B. Stachowiak, LMSW
                </h1>
                <p className="text-xl text-sage-700 mb-4">Licensed Masters Social Worker</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                  {siteConfig.therapist.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="bg-sage-50 text-sage-700 border-sage-200">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                <p className="text-gray-600 max-w-2xl">
                  With over 10 years of experience, I provide compassionate, evidence-based therapy to help clients overcome challenges and improve their mental wellbeing.
                </p>
              </div>
            </div>
            
            <Tabs defaultValue="education" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="licenses">Licenses & Certifications</TabsTrigger>
                <TabsTrigger value="training">Specialized Training</TabsTrigger>
                <TabsTrigger value="publications">Publications & Media</TabsTrigger>
              </TabsList>
              
              {/* Education Tab */}
              <TabsContent value="education" className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Master of Social Work (MSW)</h3>
                      <p className="text-sage-700 font-medium">University of Michigan, School of Social Work</p>
                      <p className="text-gray-600">Graduated: 2010</p>
                      <p className="text-gray-600 mt-2">
                        Specialized in Mental Health and Interpersonal Practice with a focus on Cognitive Behavioral interventions and trauma-informed care.
                      </p>
                      <div className="mt-3">
                        <h4 className="font-medium text-gray-800">Key Coursework:</h4>
                        <ul className="mt-1 space-y-1 text-gray-600">
                          <li>• Advanced Clinical Practice in Mental Health</li>
                          <li>• Cognitive Behavioral Therapy Techniques</li>
                          <li>• Interpersonal Practice with Adults</li>
                          <li>• Assessment and Diagnosis in Mental Health</li>
                          <li>• Crisis Intervention and Trauma Treatment</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Bachelor of Science in Psychology</h3>
                      <p className="text-sage-700 font-medium">Michigan State University</p>
                      <p className="text-gray-600">Graduated: 2008</p>
                      <p className="text-gray-600 mt-2">
                        Graduated with honors, with a minor in Human Development and Family Studies.
                      </p>
                      <div className="mt-3">
                        <h4 className="font-medium text-gray-800">Key Coursework:</h4>
                        <ul className="mt-1 space-y-1 text-gray-600">
                          <li>• Abnormal Psychology</li>
                          <li>• Developmental Psychology</li>
                          <li>• Research Methods in Psychology</li>
                          <li>• Social Psychology</li>
                          <li>• Cognitive Psychology</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Calendar className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Continuing Education</h3>
                      <p className="text-gray-600 mt-2">
                        I am committed to ongoing professional development and regularly participate in continuing education to stay current with the latest research and best practices in mental health treatment.
                      </p>
                      <div className="mt-3">
                        <h4 className="font-medium text-gray-800">Recent Continuing Education (2023-2024):</h4>
                        <ul className="mt-1 space-y-1 text-gray-600">
                          <li>• Advanced Training in Trauma-Focused Cognitive Behavioral Therapy (TF-CBT)</li>
                          <li>• LGBTQ+ Affirming Therapy: Best Practices for Clinical Work</li>
                          <li>• Mindfulness-Based Cognitive Therapy for Depression and Anxiety</li>
                          <li>• Ethical Considerations in Telehealth Practice</li>
                          <li>• Cultural Competence in Mental Health Treatment</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              {/* Licenses & Certifications Tab */}
              <TabsContent value="licenses" className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Award className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Licensed Masters Social Worker (LMSW)</h3>
                      <p className="text-sage-700 font-medium">Michigan Department of Licensing and Regulatory Affairs</p>
                      <p className="text-gray-600">License #6801123456</p>
                      <p className="text-gray-600">Initially Licensed: 2012</p>
                      <p className="text-gray-600">Current through: 2025</p>
                      <p className="text-gray-600 mt-2">
                        Licensed to provide clinical social work services including assessment, diagnosis, and treatment of mental, emotional, and behavioral disorders, conditions, and addictions.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Award className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Certified Clinical Trauma Professional (CCTP)</h3>
                      <p className="text-sage-700 font-medium">International Association of Trauma Professionals</p>
                      <p className="text-gray-600">Certified: 2018</p>
                      <p className="text-gray-600 mt-2">
                        Specialized certification in trauma assessment, treatment planning, and intervention strategies for clients experiencing trauma-related symptoms.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Award className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Telemental Health Certification</h3>
                      <p className="text-sage-700 font-medium">Telehealth Certification Institute</p>
                      <p className="text-gray-600">Certified: 2020</p>
                      <p className="text-gray-600 mt-2">
                        Specialized training in delivering effective, ethical, and HIPAA-compliant telehealth services for mental health treatment.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              {/* Specialized Training Tab */}
              <TabsContent value="training" className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <BookOpen className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Cognitive Behavioral Therapy (CBT)</h3>
                      <p className="text-sage-700 font-medium">Beck Institute for Cognitive Behavior Therapy</p>
                      <p className="text-gray-600">Completed: 2015</p>
                      <p className="text-gray-600 mt-2">
                        Intensive training in evidence-based CBT techniques for treating depression, anxiety, and other mental health conditions. This training included supervised practice, case consultation, and advanced intervention strategies.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <BookOpen className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">LGBTQ+ Affirming Therapy</h3>
                      <p className="text-sage-700 font-medium">The Fenway Institute</p>
                      <p className="text-gray-600">Completed: 2019</p>
                      <p className="text-gray-600 mt-2">
                        Specialized training in providing affirming and culturally competent mental health services to LGBTQ+ individuals. This training covered gender identity, sexual orientation, minority stress, and creating safe therapeutic environments.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <BookOpen className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Mindfulness-Based Cognitive Therapy (MBCT)</h3>
                      <p className="text-sage-700 font-medium">Center for Mindfulness</p>
                      <p className="text-gray-600">Completed: 2017</p>
                      <p className="text-gray-600 mt-2">
                        Training in integrating mindfulness practices with cognitive therapy techniques to prevent relapse in depression and reduce anxiety. This approach helps clients develop awareness of thoughts, feelings, and bodily sensations to better manage their mental health.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <BookOpen className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Trauma-Informed Care</h3>
                      <p className="text-sage-700 font-medium">Trauma Research Foundation</p>
                      <p className="text-gray-600">Completed: 2016</p>
                      <p className="text-gray-600 mt-2">
                        Comprehensive training in understanding the impact of trauma on mental health and implementing trauma-sensitive approaches in therapy. This training emphasized creating safety, building trust, and promoting resilience in trauma survivors.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              {/* Publications & Media Tab */}
              <TabsContent value="publications" className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Newspaper className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Articles & Publications</h3>
                      <div className="mt-3 space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800">"Supporting Mental Health in Rural Michigan Communities"</h4>
                          <p className="text-gray-600">Michigan Social Work Journal, 2022</p>
                          <p className="text-gray-600 mt-1">
                            An exploration of the unique challenges and opportunities in providing mental health services in rural Michigan communities, with strategies for improving access and reducing stigma.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">"Integrating Mindfulness Practices in Cognitive Behavioral Therapy"</h4>
                          <p className="text-gray-600">Mental Health Practice Today, 2020</p>
                          <p className="text-gray-600 mt-1">
                            A practical guide for therapists on incorporating mindfulness techniques into traditional CBT approaches for enhanced outcomes in treating anxiety and depression.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">"Creating Affirming Spaces for LGBTQ+ Youth in Therapy"</h4>
                          <p className="text-gray-600">Journal of Inclusive Mental Health, 2021</p>
                          <p className="text-gray-600 mt-1">
                            Best practices for therapists working with LGBTQ+ youth, focusing on creating safe, affirming therapeutic environments and addressing unique mental health concerns.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Mic className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Podcast & Media Appearances</h3>
                      <div className="mt-3 space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800">"Mental Health Matters" Podcast</h4>
                          <p className="text-gray-600">Episode 42: Managing Anxiety in Uncertain Times, 2023</p>
                          <p className="text-gray-600 mt-1">
                            Discussion on practical strategies for managing anxiety during periods of uncertainty, with a focus on mindfulness techniques and cognitive reframing.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">Michigan Public Radio</h4>
                          <p className="text-gray-600">Mental Health Resources in Michigan, 2022</p>
                          <p className="text-gray-600 mt-1">
                            Interview about the state of mental health resources in Michigan and how individuals can access care, particularly in underserved communities.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">"Therapy Today" Webinar Series</h4>
                          <p className="text-gray-600">Supporting LGBTQ+ Mental Health, 2021</p>
                          <p className="text-gray-600 mt-1">
                            Presented a webinar on best practices for supporting LGBTQ+ individuals in therapy, addressing minority stress, identity affirmation, and creating inclusive therapeutic spaces.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Video className="h-6 w-6 text-sage-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Educational Videos & Workshops</h3>
                      <div className="mt-3 space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800">"Understanding Depression: Signs, Symptoms, and Support"</h4>
                          <p className="text-gray-600">Community Education Series, 2023</p>
                          <p className="text-gray-600 mt-1">
                            Educational workshop for community members on recognizing depression symptoms and supporting loved ones experiencing depression.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">"Anxiety Management Techniques for Everyday Life"</h4>
                          <p className="text-gray-600">Mental Health Awareness Month Presentation, 2022</p>
                          <p className="text-gray-600 mt-1">
                            Practical workshop teaching evidence-based anxiety management techniques that can be incorporated into daily routines.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800">"Self-Care for Caregivers"</h4>
                          <p className="text-gray-600">Caregiver Support Network, 2021</p>
                          <p className="text-gray-600 mt-1">
                            Workshop focused on helping caregivers develop sustainable self-care practices to prevent burnout and maintain their own mental health while caring for others.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            {/* Professional Memberships Section */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Memberships & Affiliations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">National Association of Social Workers (NASW)</h3>
                  <p className="text-gray-600">
                    Active member since 2010, participating in continuing education and advocating for the social work profession and mental health access.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Michigan Mental Health Counselors Association</h3>
                  <p className="text-gray-600">
                    Member since 2012, participating in local professional development and networking opportunities.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">American Mental Health Counselors Association</h3>
                  <p className="text-gray-600">
                    Member since 2015, staying current with national standards and best practices in mental health counseling.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">LGBTQ+ Therapist Network</h3>
                  <p className="text-gray-600">
                    Member since 2018, collaborating with other therapists to improve mental health services for LGBTQ+ individuals.
                  </p>
                </div>
              </div>
            </div>
            
            {/* CTA Section */}
            <div className="mt-12 bg-sage-50 p-8 rounded-lg text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Work Together?</h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                I bring my education, training, and experience to every therapy session, providing evidence-based care tailored to your unique needs. I'm committed to ongoing professional development to ensure I can offer the most effective support for your mental health journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <AppointmentWidget />
                <Button asChild className="bg-sage-600 hover:bg-sage-700">
                  <Link href="/#contact">
                    Contact Me
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
