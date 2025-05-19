
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import BlogPost from "@/components/blog/BlogPost";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Share2, BookmarkPlus, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ArticleData } from "@/types/schema";
import BlogCategoryLinks from "@/components/blog/BlogCategoryLinks";
import Head from "next/head";

// Sample blog posts data - in a real app, this would come from a CMS or API
const blogPosts = {
  "managing-seasonal-depression-michigan": {
    id: "1",
    title: "Understanding and Managing Seasonal Depression in Michigan",
    excerpt: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
    content: `
      <h2>Understanding Seasonal Affective Disorder in Michigan</h2>
      <p>Seasonal Affective Disorder (SAD) affects approximately 10% of Michigan residents, with many more experiencing milder forms of "winter blues." The condition is particularly prevalent in our state due to our northern latitude and the reduced sunlight we experience during winter months.</p>
      
      <p>Michigan winters bring unique challenges that can contribute to SAD:</p>
      <ul>
        <li>Shorter daylight hours (as few as 9 hours in December and January)</li>
        <li>Frequent cloud cover (Michigan ranks among the cloudiest states during winter)</li>
        <li>Extended cold periods that limit outdoor activities</li>
        <li>Snow and ice that can lead to social isolation</li>
      </ul>
      
      <h2>Recognizing the Symptoms</h2>
      <p>Seasonal depression often manifests differently than other forms of depression. Common symptoms include:</p>
      <ul>
        <li>Increased sleep and difficulty waking</li>
        <li>Carbohydrate cravings and weight gain</li>
        <li>Fatigue and low energy despite increased sleep</li>
        <li>Withdrawal from social activities</li>
        <li>Difficulty concentrating</li>
      </ul>
      
      <h2>Michigan-Specific Strategies for Managing SAD</h2>
      
      <h3>1. Light Therapy</h3>
      <p>Light therapy is particularly effective for Michigan residents. Using a 10,000-lux light box for 20-30 minutes each morning can help regulate your circadian rhythm and boost mood. Many Michigan health insurance plans now cover light therapy boxes with a prescription.</p>
      
      <h3>2. Embrace Winter Activities</h3>
      <p>Michigan offers numerous winter recreation opportunities that combine physical activity with natural light exposure:</p>
      <ul>
        <li>Cross-country skiing at local parks or the many trails throughout the state</li>
        <li>Snowshoeing in Michigan's beautiful state forests</li>
        <li>Winter hiking at Grand Blanc's For-Mar Nature Preserve</li>
        <li>Ice skating at local rinks or frozen lakes (when safe)</li>
      </ul>
      
      <h3>3. Vitamin D Supplementation</h3>
      <p>Michigan's northern latitude makes it difficult to get adequate vitamin D from sunlight during winter months. Consider having your vitamin D levels checked and discuss supplementation with your healthcare provider.</p>
      
      <h3>4. Community Connection</h3>
      <p>Michigan communities offer many winter activities to combat isolation:</p>
      <ul>
        <li>Winter farmers markets in Grand Blanc and Flint</li>
        <li>Community classes and workshops</li>
        <li>Indoor recreation at local community centers</li>
        <li>Volunteer opportunities that provide purpose and connection</li>
      </ul>
      
      <h3>5. Professional Support</h3>
      <p>Therapy can be particularly helpful for managing SAD. Cognitive-behavioral therapy (CBT) has been shown to be as effective as light therapy for many people with seasonal depression. At A Healthier You Counseling Center, we offer specialized approaches for seasonal depression that address both the physiological and psychological aspects of the condition.</p>
      
      <h2>When to Seek Help</h2>
      <p>If you find that seasonal changes significantly impact your mood, energy, sleep, or daily functioning, it may be time to seek professional support. Early intervention can prevent symptoms from worsening and help you develop effective coping strategies before the depths of winter.</p>
      
      <p>Remember that seasonal depression is a common and treatable condition. With the right strategies and support, you can experience significant relief and even learn to appreciate Michigan's winter months in new ways.</p>
    `,
    slug: "managing-seasonal-depression-michigan",
    featuredImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    author: {
      name: "Tamara Grigsby",
      avatar: "/images/tamara-grigsby.jpg",
      role: "LMSW, Therapist"
    },
    date: "2023-11-15T10:00:00Z",
    readTime: "6 min",
    categories: ["Depression", "Seasonal"],
    tags: ["depression", "michigan", "seasonal", "mental-health", "SAD", "winter-blues"],
    viewCount: 245,
    likeCount: 18,
    commentCount: 5,
    isDetailed: true,
    relatedPosts: ["evidence-based-anxiety-techniques", "self-care-winter-michigan"]
  },
  "evidence-based-anxiety-techniques": {
    id: "2",
    title: "5 Evidence-Based Techniques for Managing Anxiety",
    excerpt: "Discover practical, research-backed strategies to reduce anxiety symptoms and regain control of your thoughts and emotions.",
    content: `
      <h2>Understanding Anxiety in Michigan's Fast-Paced Environment</h2>
      <p>Anxiety disorders affect approximately 19% of Michigan adults, slightly higher than the national average. While anxiety can have many causes, the unique pressures of life in Michigan—from economic transitions to seasonal changes to the fast pace of modern life—can contribute to or exacerbate anxiety symptoms.</p>
      
      <p>The good news is that anxiety is highly treatable. Research has identified several evidence-based techniques that can significantly reduce anxiety symptoms and improve quality of life. Here are five approaches that have strong scientific support:</p>
      
      <h2>1. Cognitive Behavioral Therapy (CBT) Techniques</h2>
      <p>CBT is considered the gold standard for anxiety treatment. One core CBT technique you can practice at home is cognitive restructuring:</p>
      
      <h3>Thought Challenging Exercise:</h3>
      <ol>
        <li>Identify anxious thoughts (e.g., "I'll fail at this presentation")</li>
        <li>Examine the evidence for and against this thought</li>
        <li>Consider alternative perspectives (e.g., "I've prepared well and succeeded at similar tasks")</li>
        <li>Develop a more balanced thought (e.g., "I may be nervous, but I'm prepared and can handle this challenge")</li>
      </ol>
      
      <p>Research shows that regularly practicing thought challenging can reduce anxiety symptoms by 50-80% in many individuals.</p>
      
      <h2>2. Mindfulness-Based Stress Reduction (MBSR)</h2>
      <p>Mindfulness practices have strong evidence for reducing anxiety. A simple daily practice:</p>
      
      <h3>5-5-5 Breathing Technique:</h3>
      <ol>
        <li>Inhale slowly for 5 seconds</li>
        <li>Hold for 5 seconds</li>
        <li>Exhale slowly for 5 seconds</li>
        <li>Repeat for 3-5 minutes</li>
      </ol>
      
      <p>Michigan State University research found that just 10 minutes of daily mindfulness practice reduced anxiety symptoms by 30% after 8 weeks.</p>
      
      <h2>3. Regular Physical Activity</h2>
      <p>Exercise is a powerful anxiety reducer, with effects comparable to medication for some people. Michigan offers abundant opportunities for physical activity year-round:</p>
      
      <ul>
        <li>Walking or hiking the extensive trail systems in Grand Blanc and surrounding areas</li>
        <li>Winter activities like cross-country skiing or snowshoeing</li>
        <li>Indoor options at local recreation centers during inclement weather</li>
      </ul>
      
      <p>Research recommendation: 30 minutes of moderate activity 5 times per week can reduce anxiety symptoms by up to 40%.</p>
      
      <h2>4. Exposure Therapy Principles</h2>
      <p>Gradually facing feared situations is one of the most effective ways to reduce anxiety. You can apply this principle in daily life:</p>
      
      <h3>Creating an Exposure Ladder:</h3>
      <ol>
        <li>Identify a situation that causes anxiety</li>
        <li>Break it down into small, manageable steps</li>
        <li>Start with the least anxiety-provoking step</li>
        <li>Practice until anxiety decreases (usually 30-60 minutes or across multiple shorter sessions)</li>
        <li>Move to the next step</li>
      </ol>
      
      <p>Research shows that exposure therapy has a 60-90% success rate for specific anxiety disorders like phobias and social anxiety.</p>
      
      <h2>5. Lifestyle Modifications</h2>
      <p>Several evidence-based lifestyle changes can significantly reduce anxiety:</p>
      
      <ul>
        <li><strong>Sleep hygiene:</strong> Maintaining consistent sleep and wake times</li>
        <li><strong>Caffeine reduction:</strong> Limiting caffeine can reduce anxiety symptoms by 15-25%</li>
        <li><strong>Social connection:</strong> Regular meaningful social interaction reduces anxiety risk by up to 50%</li>
        <li><strong>Time in nature:</strong> Michigan's abundant natural areas provide opportunities for "forest bathing," which research shows can reduce stress hormones by up to 15%</li>
      </ul>
      
      <h2>When to Seek Professional Help</h2>
      <p>While self-help strategies are valuable, professional support is recommended if:</p>
      
      <ul>
        <li>Anxiety significantly interferes with daily functioning</li>
        <li>Self-help strategies haven't provided sufficient relief after 4-6 weeks</li>
        <li>You experience panic attacks or persistent worry</li>
        <li>Anxiety is accompanied by depression or substance use</li>
      </ul>
      
      <p>At A Healthier You Counseling Center in Grand Blanc, we offer specialized anxiety treatment that combines these evidence-based approaches in a personalized treatment plan. Many clients experience significant improvement within 8-12 sessions.</p>
      
      <p>Remember that anxiety is highly treatable, and seeking help is a sign of strength, not weakness. With the right strategies and support, you can experience relief from anxiety and build resilience for the future.</p>
    `,
    slug: "evidence-based-anxiety-techniques",
    featuredImage: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88",
    author: {
      name: "Tamara Grigsby",
      avatar: "/images/tamara-grigsby.jpg",
      role: "LMSW, Therapist"
    },
    date: "2023-10-28T14:30:00Z",
    readTime: "8 min",
    categories: ["Anxiety"],
    tags: ["anxiety", "coping-skills", "mental-health", "therapy-tips", "michigan", "evidence-based"],
    viewCount: 187,
    likeCount: 12,
    commentCount: 3,
    isDetailed: true,
    relatedPosts: ["managing-seasonal-depression-michigan", "mindfulness-techniques-daily-life"]
  },
  "supporting-transgender-child-guide": {
    id: "3",
    title: "Supporting Your Transgender Child: A Guide for Michigan Parents",
    excerpt: "Practical advice and resources for parents looking to provide a supportive environment for their transgender or gender-questioning child in Michigan.",
    content: `
      <h2>Understanding Gender Identity</h2>
      <p>Gender identity—a person's internal sense of their own gender—develops early in life. For transgender individuals, their gender identity differs from the sex they were assigned at birth. This is a natural variation in human development, not a choice or a phase.</p>
      
      <p>Research consistently shows that transgender youth who receive support from their families have significantly better mental health outcomes than those who don't. In fact, studies indicate that family acceptance reduces the risk of depression by 40% and suicide attempts by over 50%.</p>
      
      <h2>Signs Your Child May Be Transgender or Gender-Questioning</h2>
      <p>Children may express their gender identity in various ways:</p>
      <ul>
        <li>Consistently asserting they are a different gender ("I'm a boy, not a girl")</li>
        <li>Distress around physical characteristics or developmental changes</li>
        <li>Strong preference for clothes, toys, or activities typically associated with another gender</li>
        <li>Discomfort when referred to by gendered terms that don't match their identity</li>
      </ul>
      
      <p>It's important to note that gender expression (how someone presents themselves) doesn't always indicate gender identity. Some children may explore gender expression without being transgender.</p>
      
      <h2>How to Support Your Child</h2>
      
      <h3>1. Listen and Validate</h3>
      <p>Create a safe space for your child to express themselves. Avoid dismissing their feelings or suggesting it's "just a phase." Validation doesn't require understanding everything immediately—it simply means acknowledging your child's experience as real and important.</p>
      
      <h3>2. Use Affirming Language</h3>
      <p>Using your child's preferred name and pronouns is one of the most important ways to show support. Research shows this simple act significantly reduces depression and suicidal ideation in transgender youth.</p>
      
      <h3>3. Seek Education</h3>
      <p>Educate yourself about gender identity through reputable sources. Organizations like PFLAG Michigan and the Gender Spectrum offer excellent resources for parents.</p>
      
      <h3>4. Connect with Support</h3>
      <p>Michigan offers several support resources for families:</p>
      <ul>
        <li>PFLAG chapters in Grand Rapids, Detroit, Ann Arbor, and other Michigan cities</li>
        <li>Stand with Trans, a Michigan-based organization offering parent support groups</li>
        <li>Transgender Michigan's helpline and resource center</li>
        <li>The Corner Health Center in Ypsilanti, which provides transgender health services</li>
      </ul>
      
      <h2>Navigating School and Social Settings in Michigan</h2>
      
      <h3>School Considerations</h3>
      <p>Michigan schools vary in their policies regarding transgender students. Steps you can take include:</p>
      <ul>
        <li>Meeting with school administrators to discuss your child's needs</li>
        <li>Working with the school to develop a gender support plan</li>
        <li>Knowing your child's rights under Title IX, which protects against gender-based discrimination</li>
        <li>Connecting with your school's Gay-Straight Alliance (GSA) or similar group</li>
      </ul>
      
      <h3>Social Transition</h3>
      <p>Social transition—changes in name, pronouns, appearance, and other social markers—is often an important step. This process should move at your child's pace and may include:</p>
      <ul>
        <li>Name and pronoun changes</li>
        <li>Clothing choices that align with their gender identity</li>
        <li>Hairstyle changes</li>
        <li>Using facilities (restrooms, locker rooms) that match their gender identity</li>
      </ul>
      
      <h2>Healthcare Considerations in Michigan</h2>
      
      <h3>Finding Affirming Healthcare</h3>
      <p>Michigan has several healthcare providers specializing in transgender care:</p>
      <ul>
        <li>University of Michigan Comprehensive Gender Services Program</li>
        <li>Henry Ford Health System's LGBTQ Healthcare Services</li>
        <li>Corktown Health Center in Detroit</li>
        <li>Planned Parenthood locations offering gender-affirming hormone therapy</li>
      </ul>
      
      <h3>Mental Health Support</h3>
      <p>Many transgender youth benefit from working with a therapist who specializes in gender identity. This support can help them navigate challenges and develop resilience. At A Healthier You Counseling Center in Grand Blanc, we offer gender-affirming therapy services for children, adolescents, and their families.</p>
      
      <h2>Legal Considerations in Michigan</h2>
      <p>Michigan allows for legal name and gender marker changes. The process involves:</p>
      <ul>
        <li>Filing a petition with your county's circuit court</li>
        <li>Publishing a notice (though this can be waived for safety concerns)</li>
        <li>Attending a court hearing</li>
        <li>Updating identity documents after receiving the court order</li>
      </ul>
      
      <p>Organizations like Equality Michigan can provide guidance on this process.</p>
      
      <h2>Taking Care of Yourself</h2>
      <p>Supporting a transgender child can be emotionally challenging. Remember to:</p>
      <ul>
        <li>Connect with parent support groups</li>
        <li>Consider your own therapy or counseling</li>
        <li>Practice self-care</li>
        <li>Set boundaries with unsupportive family members if necessary</li>
      </ul>
      
      <h2>Final Thoughts</h2>
      <p>Your support makes a profound difference in your child's well-being. Research consistently shows that transgender youth with supportive families have mental health outcomes similar to their cisgender peers.</p>
      
      <p>Remember that this journey may have challenges, but many families report that supporting their child's authentic self ultimately strengthens family bonds and leads to greater happiness for everyone involved.</p>
      
      <p>If you need additional support or resources, please reach out to us at A Healthier You Counseling Center. We provide gender-affirming therapy and can connect you with additional resources in the Grand Blanc and greater Michigan area.</p>
    `,
    slug: "supporting-transgender-child-guide",
    featuredImage: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
    author: {
      name: "Tamara Grigsby",
      avatar: "/images/tamara-grigsby.jpg",
      role: "LMSW, Therapist"
    },
    date: "2023-10-21T09:15:00Z",
    readTime: "10 min",
    categories: ["Gender Identity", "Parenting"],
    tags: ["transgender", "parenting", "support", "gender", "lgbtq", "michigan-resources"],
    viewCount: 156,
    likeCount: 24,
    commentCount: 7,
    isDetailed: true,
    relatedPosts: ["lgbtq-mental-health-resources-michigan", "talking-to-children-about-gender"]
  },
  "michigan-winter-mental-health-guide": {
    id: "4",
    title: "Michigan Winter Mental Health Guide: Thriving During the Cold Months",
    excerpt: "Practical strategies for maintaining mental wellness during Michigan's challenging winter season, with local resources and activities.",
    content: `
      <h2>Understanding the Michigan Winter Challenge</h2>
      <p>Michigan winters present unique mental health challenges. With shorter days, temperatures that can drop below zero, and frequent cloud cover, many residents experience changes in mood, energy, and motivation during the winter months.</p>
      
      <p>These challenges are real and backed by science. Research shows that reduced sunlight exposure affects our circadian rhythms and can lead to drops in serotonin and vitamin D levels. However, with the right strategies, you can not only survive but thrive during Michigan winters.</p>
      
      <h2>Creating a Winter Wellness Plan</h2>
      
      <h3>1. Light Exposure Strategies</h3>
      <p>Maximizing light exposure is crucial during Michigan winters:</p>
      <ul>
        <li><strong>Morning light:</strong> Try to get outside within two hours of waking, even on cloudy days</li>
        <li><strong>Light therapy:</strong> Consider using a 10,000-lux light box for 20-30 minutes each morning</li>
        <li><strong>Home environment:</strong> Keep curtains open during daylight hours and consider using full-spectrum light bulbs</li>
      </ul>
      
      <h3>2. Movement and Exercise</h3>
      <p>Physical activity is one of the most effective mood boosters. Michigan offers many winter exercise options:</p>
      <ul>
        <li><strong>Indoor options:</strong> Grand Blanc Community Center, Planet Fitness, and the YMCA offer affordable indoor facilities</li>
        <li><strong>Winter sports:</strong> Cross-country skiing at For-Mar Nature Preserve, snowshoeing at Holly Recreation Area, or ice skating at Flint Iceland Arenas</li>
        <li><strong>At-home workouts:</strong> Many libraries offer free access to fitness apps and online classes</li>
      </ul>
      
      <h3>3. Social Connection</h3>
      <p>Combating winter isolation is essential for mental health:</p>
      <ul>
        <li><strong>Community classes:</strong> Grand Blanc Parks & Recreation offers winter workshops and activities</li>
        <li><strong>Volunteer opportunities:</strong> Organizations like the Food Bank of Eastern Michigan need extra help during winter</li>
        <li><strong>Interest groups:</strong> Check the Grand Blanc Library and MeetUp for book clubs, craft groups, and other indoor activities</li>
        <li><strong>Virtual options:</strong> Schedule regular video calls with friends and family if weather limits travel</li>
      </ul>
      
      <h2>Michigan-Specific Winter Activities for Mental Health</h2>
      
      <h3>Outdoor Activities</h3>
      <p>Embracing winter can transform your relationship with the season:</p>
      <ul>
        <li><strong>Winter hiking:</strong> Flushing County Park and Genesee Recreation Area maintain winter trails</li>
        <li><strong>Photography walks:</strong> Winter landscapes offer unique photography opportunities</li>
        <li><strong>Bird watching:</strong> Winter brings different bird species to Michigan</li>
        <li><strong>Winter festivals:</strong> Plymouth Ice Festival, Frankenmuth Snowfest, and other events celebrate winter</li>
      </ul>
      
      <h3>Indoor Enrichment</h3>
      <p>Winter is an ideal time for indoor pursuits that boost mental health:</p>
      <ul>
        <li><strong>Museum visits:</strong> The Flint Institute of Arts offers free Saturday admission for Genesee County residents</li>
        <li><strong>Creative projects:</strong> Local art studios like Creative 360 offer winter workshops</li>
        <li><strong>Culinary exploration:</strong> Try cooking traditional Michigan winter foods or take a cooking class</li>
        <li><strong>Learning opportunities:</strong> Mott Community College and the University of Michigan-Flint offer community education classes</li>
      </ul>
      
      <h2>Nutrition for Winter Mental Health</h2>
      <p>Diet can significantly impact mood during winter:</p>
      <ul>
        <li><strong>Mood-supporting foods:</strong> Fatty fish, dark leafy greens, berries, and nuts contain nutrients that support brain health</li>
        <li><strong>Local options:</strong> Winter farmers markets in Flint and Grand Blanc offer local produce year-round</li>
        <li><strong>Vitamin D:</strong> Consider having levels checked, as many Michiganders are deficient during winter</li>
        <li><strong>Comfort food balance:</strong> Enjoy seasonal comfort foods in moderation while maintaining nutritional balance</li>
      </ul>
      
      <h2>Creating Cozy Spaces: The Michigan Hygge Approach</h2>
      <p>The Danish concept of "hygge" (coziness and comfort) is perfect for Michigan winters:</p>
      <ul>
        <li><strong>Lighting:</strong> Soft lighting from lamps and candles creates a warm atmosphere</li>
        <li><strong>Texture:</strong> Incorporate soft blankets, pillows, and rugs</li>
        <li><strong>Nature elements:</strong> Bring in pine cones, branches, or indoor plants</li>
        <li><strong>Sensory comfort:</strong> Pleasant scents from essential oils or simmering spices</li>
      </ul>
      
      <h2>When to Seek Professional Support</h2>
      <p>While winter blues are common, sometimes more support is needed. Consider reaching out if you experience:</p>
      <ul>
        <li>Persistent low mood that interferes with daily functioning</li>
        <li>Significant changes in sleep or appetite</li>
        <li>Loss of interest in activities you usually enjoy</li>
        <li>Feelings of hopelessness or thoughts of self-harm</li>
      </ul>
      
      <p>At A Healthier You Counseling Center in Grand Blanc, we offer specialized support for seasonal mood changes. Many insurance plans cover mental health services, and we also offer telehealth options for days when weather makes travel difficult.</p>
      
      <h2>Michigan Winter Mental Health Resources</h2>
      <ul>
        <li><strong>Crisis support:</strong> Common Ground Crisis Line (800-231-1127)</li>
        <li><strong>Light therapy:</strong> Many Michigan libraries now loan light therapy lamps</li>
        <li><strong>Support groups:</strong> NAMI Genesee County offers peer support groups</li>
        <li><strong>Activity calendars:</strong> Grand Blanc Parks & Recreation and the Grand Blanc Library publish monthly winter activity calendars</li>
      </ul>
      
      <p>Remember that Michigan winters, while challenging, also offer unique opportunities for reflection, community connection, and different forms of joy. With intentional strategies and support when needed, you can maintain and even enhance your mental wellbeing throughout the winter season.</p>
    `,
    slug: "michigan-winter-mental-health-guide",
    featuredImage: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d",
    author: {
      name: "Tamara Grigsby",
      avatar: "/images/tamara-grigsby.jpg",
      role: "LMSW, Therapist"
    },
    date: "2023-11-05T11:20:00Z",
    readTime: "9 min",
    categories: ["Self-Care", "Seasonal"],
    tags: ["michigan", "winter", "mental-health", "self-care", "seasonal", "local-resources"],
    viewCount: 178,
    likeCount: 22,
    commentCount: 6,
    isDetailed: true,
    relatedPosts: ["managing-seasonal-depression-michigan", "evidence-based-anxiety-techniques"]
  }
};

export default function BlogPostPage() {
  const router = useRouter();
  const { slug } = router.query;
  
  // Find the post that matches the slug
  const post = slug && typeof slug === "string" ? blogPosts[slug] : null;
  
  // If the post doesn't exist or the page is still loading, show a loading state
  if (!post) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-gray-500">Loading article...</p>
          </div>
        </div>
      </Layout>
    );
  }
  
  // Generate schema data for SEO
  const schemaData: ArticleData = {
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    datePublished: post.date,
    url: `https://ahycc.com/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: post.author.name,
      url: "https://ahycc.com/about"
    },
    publisher: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      logo: {
        "@type": "ImageObject",
        url: "https://ahycc.com/logo.png"
      }
    }
  };
  
  // Find related posts
  const relatedPostsData = post.relatedPosts
    ? post.relatedPosts
        .map(slug => blogPosts[slug])
        .filter(Boolean)
    : [];
  
  return (
    <Layout>
      <Head>
        <title>{post.title} | A Healthier You Counseling Center</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://ahycc.com/blog/${post.slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.featuredImage} />
        <meta name="keywords" content={post.tags.join(", ")} />
        <meta name="author" content={post.author.name} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:section" content={post.categories[0]} />
        {post.tags.map((tag, index) => (
          <meta key={index} property="article:tag" content={tag} />
        ))}
      </Head>
      
      <SchemaMarkup type="Article" data={schemaData} />
      
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <Button 
                asChild 
                variant="ghost" 
                className="mb-6"
              >
                <Link href="/blog" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              <main className="md:w-2/3">
                <BlogPost post={post} />
                
                <div className="mt-12 border-t pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Share This Article</h3>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex items-center gap-2">
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <BookmarkPlus className="h-4 w-4" />
                      Save
                    </Button>
                  </div>
                </div>
                
                {relatedPostsData.length > 0 && (
                  <div className="mt-12 border-t pt-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {relatedPostsData.map((relatedPost) => (
                        <Card key={relatedPost.id} className="overflow-hidden">
                          <div className="aspect-video relative">
                            <BlogImage
                              src={relatedPost.featuredImage}
                              alt={relatedPost.title}
                              className="w-full h-full"
                            />
                          </div>
                          <CardContent className="p-4">
                            <h4 className="font-bold text-lg mb-2 line-clamp-2">{relatedPost.title}</h4>
                            <p className="text-gray-600 text-sm line-clamp-2 mb-3">{relatedPost.excerpt}</p>
                            <Button 
                              asChild 
                              variant="ghost" 
                              size="sm" 
                              className="px-0 text-amber-600 hover:text-amber-700"
                            >
                              <Link href={`/blog/${relatedPost.slug}`}>
                                Read Article
                              </Link>
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </main>
              
              <aside className="md:w-1/3 space-y-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="h-5 w-5 text-amber-600" />
                      <h3 className="font-bold text-gray-900">Article Details</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Published:</span>
                        <span className="font-medium">{new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Read time:</span>
                        <span className="font-medium">{post.readTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Categories:</span>
                        <div className="flex flex-wrap justify-end gap-1">
                          {post.categories.map((category) => (
                            <Link key={category} href={`/blog/category/${category.toLowerCase()}`}>
                              <Badge variant="outline" className="text-xs">
                                {category}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <Tag className="h-5 w-5 text-amber-600" />
                      <h3 className="font-bold text-gray-900">Tags</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Link key={tag} href={`/blog/tag/${tag}`}>
                          <Badge 
                            variant="outline"
                            className="cursor-pointer hover:bg-amber-50 border-amber-200"
                          >
                            #{tag}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <BlogCategoryLinks />
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl mb-4">Need Support?</h3>
                    <p className="text-gray-600 mb-6">
                      If you're struggling with issues discussed in this article, our compassionate therapists are here to help.
                    </p>
                    <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                      <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                        Schedule a Consultation
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
