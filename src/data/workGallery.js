/**
 * Editable Selected Work Gallery Data
 * -----------------------------------
 * To replace any temporary reference photograph with her actual work:
 * 1. Place the new image inside `src/assets/work/` (e.g., `my-facial.jpg`).
 * 2. Update the corresponding import below.
 * 3. Adjust `title`, `category`, `focus`, and `alt` as desired.
 */

import facialTreatmentImg from '../assets/work/facial-treatment.jpg'
import manicureTreatmentImg from '../assets/work/manicure-treatment.jpg'
import pedicureTreatmentImg from '../assets/work/pedicure-treatment.jpg'
import waxingTreatmentImg from '../assets/work/waxing-treatment.jpg'

export const workGalleryMeta = {
  sectionNumber: '03',
  heading: 'My Work',
  subheading:
    'Selected treatment-in-progress visual studies across facial care, hand and foot grooming, and skin preparation.',
}

export const workCategories = [
  'All',
  'Facial Treatments',
  'Manicure',
  'Pedicure',
  'Waxing',
]

export const workGalleryItems = [
  {
    id: 'work-facial',
    index: '01',
    title: 'Restorative Facial Treatment',
    category: 'Facial Treatments',
    image: facialTreatmentImg,
    alt: 'Facial skincare treatment in progress showing the specialist’s hands gently working along the client’s cheekbone and jawline.',
    focus:
      'Focused manual facial massage and calming serum application designed to support skin comfort and circulation.',
  },
  {
    id: 'work-manicure',
    index: '02',
    title: 'Precision Hand & Cuticle Care',
    category: 'Manicure',
    image: manicureTreatmentImg,
    alt: 'Manicure in progress showing the client’s relaxed hands on ivory linen and the specialist’s working hands caring for the cuticles.',
    focus:
      'Detailed cuticle refinement, balanced natural nail shaping, and clean, understated hand care.',
  },
  {
    id: 'work-pedicure',
    index: '03',
    title: 'Hygienic Foot & Nail Grooming',
    category: 'Pedicure',
    image: pedicureTreatmentImg,
    alt: 'Pedicure treatment in progress showing the client’s feet resting on a clean ivory towel while the specialist tends to nail and cuticle care.',
    focus:
      'Methodical nail care, gentle skin smoothing, and attentive hygiene throughout the foot treatment.',
  },
  {
    id: 'work-waxing',
    index: '04',
    title: 'Controlled Warm Wax Application',
    category: 'Waxing',
    image: waxingTreatmentImg,
    alt: 'Waxing treatment in progress showing the client’s forearm on clean linen and the specialist’s gloved hands applying warm wax with a wooden spatula.',
    focus:
      'Careful skin preparation, measured application technique, and gloved hygiene for calm post-treatment skin.',
  },
]
