import type { Metadata } from "next";
import ReviewsContent from "@/components/ReviewsContent";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What travelers say about their trips with Unico Travel, in their own words.",
};

export default function ReviewsPage() {
  return <ReviewsContent />;
}
