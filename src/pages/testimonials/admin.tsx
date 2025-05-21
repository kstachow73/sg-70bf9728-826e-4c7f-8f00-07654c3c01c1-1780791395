
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import Head from "next/head";
import { Check, X, Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  email: string;
  role?: string;
  content: string;
  rating: number;
  approved: boolean;
  created_at: string;
}

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");
  const { toast } = useToast();

  useEffect(() => {
    fetchTestimonials();
  }, [activeTab]);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('approved', activeTab === 'approved')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      setTestimonials(data || []);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      toast({
        title: "Error",
        description: "Failed to load testimonials. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({ approved: true })
        .eq('id', id);
      
      if (error) throw error;
      
      toast({
        title: "Success",
        description: "Testimonial approved successfully.",
      });
      
      // Refresh the list
      fetchTestimonials();
    } catch (error) {
      console.error("Error approving testimonial:", error);
      toast({
        title: "Error",
        description: "Failed to approve testimonial. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleReject = async (id: string) => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      toast({
        title: "Success",
        description: "Testimonial rejected and removed.",
      });
      
      // Refresh the list
      fetchTestimonials();
    } catch (error) {
      console.error("Error rejecting testimonial:", error);
      toast({
        title: "Error",
        description: "Failed to reject testimonial. Please try again.",
        variant: "destructive"
      });
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Layout>
      <Head>
        <title>Testimonials Admin | A Healthier You Counseling Center</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto mb-8">
          <h1 className="text-3xl font-bold mb-4">Testimonials Admin</h1>
          <p className="text-gray-600 mb-6">
            Manage client testimonials by approving or rejecting submissions.
          </p>
          
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="pending">Pending Approval</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
            </TabsList>
            
            <TabsContent value="pending">
              {loading ? (
                <div className="text-center py-8">Loading testimonials...</div>
              ) : testimonials.length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">No pending testimonials to review.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {testimonials.map((testimonial) => (
                    <Card key={testimonial.id} className="overflow-hidden">
                      <CardHeader className="bg-gray-50 pb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                            <p className="text-sm text-gray-500">{testimonial.email}</p>
                            {testimonial.role && (
                              <p className="text-sm text-gray-600 mt-1">{testimonial.role}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="mb-1">{renderStars(testimonial.rating)}</div>
                            <p className="text-xs text-gray-500">
                              Submitted on {formatDate(testimonial.created_at)}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                        <div className="flex justify-end space-x-3">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-red-600 border-red-200 hover:bg-red-50"
                            onClick={() => handleReject(testimonial.id)}
                          >
                            <X className="h-4 w-4 mr-1" /> Reject
                          </Button>
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            onClick={() => handleApprove(testimonial.id)}
                          >
                            <Check className="h-4 w-4 mr-1" /> Approve
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="approved">
              {loading ? (
                <div className="text-center py-8">Loading testimonials...</div>
              ) : testimonials.length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">No approved testimonials yet.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {testimonials.map((testimonial) => (
                    <Card key={testimonial.id}>
                      <CardHeader className="bg-gray-50 pb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                            {testimonial.role && (
                              <p className="text-sm text-gray-600 mt-1">{testimonial.role}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="mb-1">{renderStars(testimonial.rating)}</div>
                            <p className="text-xs text-gray-500">
                              Approved on {formatDate(testimonial.created_at)}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <p className="text-gray-700">"{testimonial.content}"</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}
