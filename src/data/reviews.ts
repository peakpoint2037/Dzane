export type Review = {
  name: string;
  location?: string;
  kind?: "studio-story";
  product: string;
  caption: string;
  photo?: string;
};

export const reviews: Review[] = [
  {
    name: "Annmaria",
    kind: "studio-story",
    product: "Custom-Stitched Christmas Dress",
    caption: "We stitched this red Christmas dress for Annmaria, with a heart-print collar and sleeves and a little bow at the neckline.",
    photo: "/images/customer-annmaria-veranda.webp",
  },
  {
    name: "Sreekala",
    kind: "studio-story",
    product: "DZANE Fabric + Studio Stitching",
    caption: "Sreekala chose this lavender floral fabric at DZANE, and we stitched it into the outfit she’s wearing here.",
    photo: "/images/customer-sreekala.webp",
  },
  {
    name: "Anju Sivan",
    location: "Idukki",
    product: "Custom Stitched Churidar",
    caption: "We tailored this churidar for Anju and finished the matching dupatta.",
    photo: "/images/review-anju-sivan.jpg",
  },
  {
    name: "Ruia Prasanth",
    location: "Alappuzha",
    product: "Custom Stitched Dress",
    caption: "We stitched this dress for Ruia to wear to a family function.",
    photo: "/images/review-ruia-prasanth.jpg",
  },
  {
    name: "Priya Rachel",
    location: "Ernakulam",
    product: "Churidar Set",
    caption: "Priya chose this ready-made churidar set from our collection.",
  },
  {
    name: "Jilna James",
    location: "Kannur",
    product: "Ladies Wear Set",
    caption: "Jilna chose this ladieswear set from our DZANE collection.",
    photo: "/images/review-jilna-james.jpg",
  },
  {
    name: "Anette Jose",
    location: "Aluva, Ernakulam",
    product: "Custom Stitched Churidar",
    caption: "We custom-stitched this churidar for Anette at our studio.",
    photo: "/images/review-anette-jose.jpg",
  },
  {
    name: "Neethu Sunny",
    location: "Ernakulam",
    product: "Ladies Wear Set",
    caption: "We helped Neethu find her size when she chose a churidar and other pieces from our collection.",
  },
  {
    name: "Kavitha Nair",
    location: "Kottayam",
    product: "Custom Stitched Churidar",
    caption: "Kavitha chose her churidar fabric at DZANE, and we tailored it to her measurements.",
    photo: "/images/review-kavitha-nair.jpg",
  },
  {
    name: "Gladly Eldho",
    location: "Kothamangalam",
    product: "Custom Stitched Churidar",
    caption: "Gladly chose her fabric from our collection, and we took her measurements and stitched her churidar at our studio.",
  },
];
