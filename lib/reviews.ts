// Real Google reviews, copied word for word from the store's Google listing.
// Never edit the wording or invent reviews. Show reviewer names as first name + last initial.
export type Review = { name: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const reviews: Review[] = [
  {
    name: "Kumaraswamy P.",
    rating: 5,
    text: "I have never seen such a big medical store. In fact, it looks like a supermarket. Polite staff, excellent service, and well located. You will find almost every medicine, if not they will arrange in 10-15 minutes. I highly recommend this place for all your medicine needs.",
  },
  {
    name: "Harsha V.",
    rating: 5,
    text: "Without asking they are giving upto 20percent discount I like it\nSeating arrangement for customer also very good",
  },
  {
    name: "Raviteja P.",
    rating: 5,
    text: "Very good medical store when I order the medicine if it's not available he delivered in 1 day thankyou",
  },
];
