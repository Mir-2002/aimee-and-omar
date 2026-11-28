export type Swatch = { name: string; hex: string };

/** A row of colour swatches; `label` names the garment when a look has more than one row. */
export type Palette = { label?: string; swatches: Swatch[] };

export type AttireLook = {
  title: string;
  image: string;
  alt: string;
  description: string;
  palettes: Palette[];
};

export type AttireGroup = { id: string; label: string; intro: string; looks: AttireLook[] };

export const attire: AttireGroup[] = [
  {
    id: "guests",
    label: "Guests",
    intro: "Formal or semi-formal attire: pinks, soft blush and beige for the ladies, and a barong for every gentleman.",
    looks: [
      {
        title: "Ladies",
        image: "/images/attire-guest-female.jpg",
        alt: "Illustration of five women in a pink floral wrap dress, a pale pink jumpsuit, a tiered pink dress, a pink satin slip dress and a blush pleated skirt",
        description:
          "Dresses, jumpsuits or skirts in shades of pink, soft blush or beige. We kindly ask that you avoid black and champagne.",
        palettes: [
          {
            swatches: [
              { name: "Soft blush", hex: "#F2D4D0" },
              { name: "Pink", hex: "#E6AEB0" },
              { name: "Dusty rose", hex: "#CF8E93" },
              { name: "Beige", hex: "#E6D6C0" },
            ],
          },
        ],
      },
      {
        title: "Gentlemen",
        image: "/images/attire-guest-male.jpg",
        alt: "Illustration of five men in long-sleeved embroidered barongs in cream, beige and light grey, with navy, charcoal and black trousers",
        description: "A barong for every gentleman, worn with dark trousers and dress shoes or loafers.",
        palettes: [
          {
            label: "Barong",
            swatches: [
              { name: "Cream", hex: "#EFE6D2" },
              { name: "Beige", hex: "#DCCBA9" },
              { name: "Light grey", hex: "#C9C9CC" },
            ],
          },
          {
            label: "Trousers",
            swatches: [
              { name: "Black", hex: "#262424" },
              { name: "Navy", hex: "#2B3550" },
              { name: "Charcoal", hex: "#3D3D40" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sponsors",
    label: "Principal sponsors",
    intro: "Our principal sponsors have their own dress code, in beige and soft blush.",
    looks: [
      {
        title: "Ladies",
        image: "/images/attire-sponsor-female.jpg",
        alt: "Illustration of five women in Filipiniana and semi-Filipiniana gowns with butterfly sleeves, in beige and blush pink",
        description: "A Filipiniana or semi-Filipiniana in beige or soft blush pink.",
        palettes: [
          {
            swatches: [
              { name: "Beige", hex: "#E6D6C0" },
              { name: "Soft blush", hex: "#F2D4D0" },
              { name: "Blush pink", hex: "#E3AFAE" },
              { name: "Rose", hex: "#CF9396" },
            ],
          },
        ],
      },
      {
        title: "Gentlemen",
        image: "/images/attire-sponsor-male.jpg",
        alt: "Illustration of five men in modern and classic barongs in beige, blush pink and cream, with black, navy and charcoal trousers",
        description:
          "A modern or classic barong in beige, light grey, soft blush or any light shade, with black, navy, charcoal or grey trousers.",
        palettes: [
          {
            label: "Barong",
            swatches: [
              { name: "Beige", hex: "#E3D3B8" },
              { name: "Light grey", hex: "#CFCED3" },
              { name: "Soft blush", hex: "#EFC9C6" },
            ],
          },
          {
            label: "Trousers",
            swatches: [
              { name: "Black", hex: "#262424" },
              { name: "Navy", hex: "#2B3550" },
              { name: "Charcoal", hex: "#3D3D40" },
              { name: "Grey", hex: "#7A7A7E" },
            ],
          },
        ],
      },
    ],
  },
];
