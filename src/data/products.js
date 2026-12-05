import { galleryImages } from './gallery.js';

/**
 * @typedef {{
 *   src: string,
 *   srcSet?: string,
 *   sizes?: string,
 *   alt: string,
 *   width?: number,
 *   height?: number
 * }} ProductImage
 * @typedef {{ label: string, value: string }} ProductSpecification
 * @typedef {{
 *   id: string,
 *   name: string,
 *   category?: string,
 *   description?: string,
 *   images?: ProductImage[],
 *   specifications?: ProductSpecification[],
 *   featured?: boolean
 * }} Product
 */

// Add only owner-approved product details and matching original-photo derivatives.
function getGalleryImage(src) {
  const image = galleryImages.find((galleryImage) => galleryImage.src === src);
  if (!image) {
    throw new Error(`Missing product gallery image: ${src}`);
  }
  return image;
}

export const products = [
  {
    id: 'designer-medallion-double-door',
    name: 'Designer Medallion Double Door',
    category: 'Designer Entrance Doors',
    description:
      'Double steel main entrance door featuring a circular bronze-toned medallion relief and dual handles.',
    featured: true,
    images: [
      {
        src: '/images/products/product-01-mandala-double.jpg',
        alt: 'Double steel main entrance door with an ornate circular medallion relief design.',
        width: 600,
        height: 667,
      },
    ],
  },
  {
    id: 'gold-lattice-double-door',
    name: 'Gold Lattice Double Door',
    category: 'Designer Entrance Doors',
    description:
      'Dark matte double steel door accented with twin gold-toned geometric lattice panels and vertical handles.',
    featured: true,
    images: [
      {
        src: '/images/products/product-02-lattice-double.jpg',
        alt: 'Dark double steel door with gold-toned geometric latticework panels and brass-tone handles.',
        width: 773,
        height: 1024,
      },
    ],
  },
  {
    id: 'wood-finish-ribbed-single-door',
    name: 'Wood-Finish Steel Single Door',
    category: 'Wood-Finish Steel Doors',
    description:
      'Wood-finish single steel door with a dark vertical ribbed centre strip and silver handle.',
    featured: true,
    images: [
      {
        src: '/images/products/product-03-wood-finish-single.jpg',
        alt: 'Wood-finish single steel entrance door with a dark ribbed centre panel displayed in the showroom.',
        width: 1024,
        height: 537,
      },
    ],
  },
  {
    id: 'classic-crown-double-door',
    name: 'Classic Crown Double Door',
    category: 'Decorative Collections',
    description:
      'Grand double entrance steel door with decorative cornice framing, patterned side pilasters, and a central radial design.',
    featured: true,
    images: [
      {
        src: '/images/products/product-04-crown-double.jpg',
        alt: 'Double entrance steel door with decorative crown frame and circular medallion pattern in the showroom.',
        width: 768,
        height: 1024,
      },
    ],
  },
  {
    id: 'dark-horizontal-panel-single-door',
    name: 'Dark Horizontal-Panel Single Door',
    category: 'Steel Door Designs',
    images: [
      getGalleryImage('/images/gallery/black-single-door-424.webp'),
    ],
  },
  {
    id: 'dark-double-entrance-door',
    name: 'Dark Double Entrance Door',
    category: 'Steel Door Designs',
    images: [
      getGalleryImage('/images/gallery/black-double-door-768.webp'),
    ],
  },
  {
    id: 'wood-effect-single-door',
    name: 'Wood-Effect Single Door',
    category: 'Steel Door Designs',
    images: [
      getGalleryImage('/images/gallery/wood-effect-door-768.webp'),
    ],
  },
  {
    id: 'ornate-radial-single-door',
    name: 'Ornate Radial-Pattern Single Door',
    category: 'Steel Door Designs',
    images: [
      getGalleryImage('/images/gallery/ornate-entry-door-550.webp'),
    ],
  },
];
