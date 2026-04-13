export type TestimonialItem = {
  name: string;
  rating: number;
  text: string;
  dateLabel: string;
};

export const testimonials: TestimonialItem[] = [
  {
    name: "Tan Ah Kow",
    rating: 5,
    text: "Excellent service! They fixed my engine issue that other workshops couldn't find. Highly professional and efficient.",
    dateLabel: "Taman Mayang",
  },
  {
    name: "Sarah Lim",
    rating: 5,
    text: "Very professional and honest. The aircond servicing was quick and now it's ice cold. Perfect for the PJ heat!",
    dateLabel: "Petaling Jaya",
  },
  {
    name: "Raj Kumar",
    rating: 5,
    text: "Fair pricing and great communication. They explained everything clearly before starting the work. No hidden costs.",
    dateLabel: "Damansara Utama",
  },
];