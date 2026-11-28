export type AttireLook = {
  title: string;
  image: string;
  alt: string;
  description: string;
  swatches: { name: string; hex: string }[];
};

export type AttireGroup = { id: string; label: string; intro: string; looks: AttireLook[] };

/** Copy written from the dress-code illustrations; the couple should confirm the wording. */
export const attire: AttireGroup[] = [
  {
    id: "guests",
    label: "Guests",
    intro: "Formal or semi-formal attire in blush, cream, champagne and soft neutrals.",
    looks: [
      {
        title: "Ladies",
        image: "/images/attire-guest-female.jpg",
        alt: "Illustration of five women in a floral wrap dress, cream jumpsuit, tiered champagne dress, black slip dress and blush pleated skirt",
        description:
          "Midi or maxi dresses, jumpsuits or skirts in blush, cream, champagne or black. Soft florals are welcome.",
        swatches: [
          { name: "Blush", hex: "#E7C1C0" },
          { name: "Cream", hex: "#F3EAD8" },
          { name: "Champagne", hex: "#D9BE97" },
          { name: "Dusty rose", hex: "#B9707A" },
          { name: "Black", hex: "#2A2626" },
        ],
      },
      {
        title: "Gentlemen",
        image: "/images/attire-guest-male.jpg",
        alt: "Illustration of five men in cream, beige and light grey long- and short-sleeved shirts and short barongs with dark trousers",
        description:
          "Long- or short-sleeved shirts, polos or a short barong in cream, beige or light grey, with dark slacks and dress shoes or loafers.",
        swatches: [
          { name: "Cream", hex: "#EFE6D2" },
          { name: "Beige", hex: "#D9C8A6" },
          { name: "Light grey", hex: "#C9C9CC" },
          { name: "Navy", hex: "#2B3550" },
          { name: "Charcoal", hex: "#3D3D40" },
        ],
      },
    ],
  },
  {
    id: "sponsors",
    label: "Principal sponsors",
    intro: "Our principal sponsors have their own dress code, in shades of blush and ecru.",
    looks: [
      {
        title: "Ladies",
        image: "/images/attire-sponsor-female.jpg",
        alt: "Illustration of five women in floor-length and midi gowns in shades of blush and dusty pink",
        description: "Floor-length or midi gowns in blush and dusty pink: flowing chiffon, satin or wrap styles.",
        swatches: [
          { name: "Blush", hex: "#F1D2CF" },
          { name: "Rose", hex: "#E3A9A8" },
          { name: "Dusty pink", hex: "#C98587" },
          { name: "Mauve", hex: "#B9777E" },
        ],
      },
      {
        title: "Gentlemen",
        image: "/images/attire-sponsor-male.jpg",
        alt: "Illustration of five men in long-sleeved embroidered Barong Tagalog in ecru, cream and light grey with dark trousers",
        description: "Long-sleeved Barong Tagalog in ecru, cream or light grey, with dark trousers and leather shoes.",
        swatches: [
          { name: "Ecru", hex: "#EDE3CC" },
          { name: "Cream", hex: "#F4EDDC" },
          { name: "Light grey", hex: "#CFCED3" },
          { name: "Black", hex: "#262424" },
        ],
      },
    ],
  },
];
