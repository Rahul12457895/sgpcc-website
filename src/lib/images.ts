// Flooring references supplied by SGPCC and Flowcrete India.
// https://www.flowcrete.in/our-products/product-ranges/industrial-flooring/
// https://www.flowcrete.in/our-products/product-ranges/flowfresh-antibacterial-resin-flooring/
export type ImageRecord = {src: string; alt: string}
export const images: Record<string, ImageRecord> = {
  flooring: {
    src: "/images/categories/flooring.jpg",
    alt: "Finished industrial floor with marked aisles",
  },
  warehouse: {
    src: "/images/flooring/industrial-03.jpg",
    alt: "Warehouse floor with a marked walkway beside storage racks",
  },
  foodPlant: {
    src: "/images/flooring/flowfresh-01.jpg",
    alt: "Seamless resin floor in a food processing facility",
  },
  heavyDuty: {
    src: "/images/flooring/flowfresh-03.jpg",
    alt: "Heavy-duty flooring around factory machinery",
  },
  application: {
    src: "/images/categories/floor-treatment.png",
    alt: "Power trowel finishing an industrial concrete slab",
  },
  colourDetail: {
    src: "/images/flooring/industrial-04.jpg",
    alt: "Blue resin floor along an industrial production line",
  },
}
