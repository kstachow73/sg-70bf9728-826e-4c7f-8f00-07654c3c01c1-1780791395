import React from 'react';
import Head from 'next/head';

interface Review {
  author: string;
  rating: number;
  content: string;
  datePublished: string;
}

interface ReviewSchemaProps {
  businessName: string;
  reviews: Review[];
}

export default function ReviewSchema({ businessName, reviews }: ReviewSchemaProps) {
  const aggregateRating = {
    "@type": "AggregateRating",
    ratingValue: (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1),
    reviewCount: reviews.length,
    bestRating: "5",
    worstRating: "1"
  };

  const reviewsSchema = reviews.map((review, index) => ({
    "@type": "Review",
    "@id": `#review-${index + 1}`,
    author: {
      "@type": "Person",
      name: review.author
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: "5",
      worstRating: "1"
    },
    reviewBody: review.content,
    datePublished: review.datePublished,
    publisher: {
      "@type": "Organization",
      name: businessName
    }
  }));

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: businessName,
    aggregateRating: aggregateRating,
    review: reviewsSchema
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData, null, 2)
        }}
      />
    </Head>
  );
}