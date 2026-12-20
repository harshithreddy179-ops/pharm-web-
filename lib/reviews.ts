// Real Google reviews, copied word for word from the store's Google listing.
// Never edit the wording or invent reviews. Show reviewer names as first name + last initial.
export type Review = { name: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const reviews: Review[] = [];
