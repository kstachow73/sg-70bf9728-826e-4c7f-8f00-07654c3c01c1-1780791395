
import { ReviewData } from "@/types/schema";
import SchemaMarkup from "./SchemaMarkup";

interface Review {
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
}

interface ReviewSchemaProps {
  reviews: Array<Review>;
  businessName?: string;
  businessUrl?: string;
  maxRating?: number;
}

/**
 * Component for generating Review schema markup
 * Creates structured data for customer reviews to enhance search results
 */
export default function ReviewSchema({ 
  reviews,
  businessName = "A Healthier You Counseling Center",
  businessUrl = "https://ahycc.com",
  maxRating = 5
}: ReviewSchemaProps) {
  // Create schema data for each review
  return (
    <>
      {reviews.map((review, index) => {
        const reviewData: ReviewData = {
          "@type": "Review",
          itemReviewed: {
            "@type": "LocalBusiness",
            name: businessName,
            url: businessUrl
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.rating.toString(),
            bestRating: maxRating.toString()
          },
          author: {
            "@type": "Person",
            name: review.author
          },
          reviewBody: review.reviewBody,
          datePublished: review.datePublished
        };
        
        return <SchemaMarkup key={index} type="Review" data={reviewData} />;
      })}
    </>
  );
}
