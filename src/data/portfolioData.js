import portraitImg from '../assets/portrait.jpg'

/**
 * Editable Portfolio Content
 * --------------------------
 * Update the fields below to personalize name, biography, skills,
 * experience entries, and contact details.
 *
 * NOTE: Placeholder text is intentionally used wherever personal details,
 * credentials, or contact information have not yet been finalized.
 */

export const portfolioData = {
  identity: {
    name: 'Anchal Rai',
    monogram: 'AR',
    title: 'Beauty & Skincare Specialist',
    tagline:
      'Dedicated to attentive, hygiene-led skin care, restorative facial treatments, and refined personal grooming.',
    introNote:
      'A personal portfolio documenting core treatment disciplines, hands-on practice, and a thoughtful, client-centered approach to beauty and skin wellness.',
    portraitSrc: portraitImg,
    portraitAlt: 'Portrait of Beauty & Skincare Specialist',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'My Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    sectionNumber: '01',
    heading: 'About',
    subheading: 'Practice, Perspective & Professional Focus',
    blocks: [
      {
        id: 'introduction',
        label: 'Professional Introduction',
        content:
          'I am a passionate Hair & Beauty Professional dedicated to enhancing natural beauty through personalized beauty care, creativity and attention to detail. I believe every client deserves quality service, comfort and confidence.',
      },
      {
        id: 'background',
        label: 'Background',
        content:
          'I have completed a 6-month Advanced Diploma in Hair & Beauty from Zylish Academy, where I developed foundational knowledge and practical skills in beauty treatments, skincare, hair care and personal grooming.',
      },
      {
        id: 'approach',
        label: 'Approach to Beauty & Skincare',
        content:
          'My approach focuses on understanding individual needs, maintaining proper hygiene and delivering personalized beauty solutions. I believe in combining professional techniques with care and attention to achieve satisfying results.',
      },
      {
        id: 'experience-overview',
        label: 'Professional Experience',
        content:
          'Currently working at Studio 11, gaining hands-on experience in salon services and client care. I focus on delivering quality beauty services, understanding client preferences, maintaining professional standards and creating a welcoming salon experience.',
      },
    ],
  },

  skills: {
    sectionNumber: '02',
    heading: 'Skills & Disciplines',
    subheading: 'Core areas of hands-on practice and specialist care.',
    items: [
      {
        code: '01',
        title: 'Facial Treatments',
        category: 'Skin Therapy',
        summary:
          'Deep cleansing, gentle exfoliation, soothing facial massage, and calm restorative protocols adapted to skin condition.',
      },
      {
        code: '02',
        title: 'Skincare',
        category: 'Skin Health',
        summary:
          'Foundational skin assessment, barrier-conscious product pairing, hydration support, and steady daily-care guidance.',
      },
      {
        code: '03',
        title: 'Manicure',
        category: 'Hand & Nail Care',
        summary:
          'Precise cuticle care, natural nail shaping, gentle exfoliation, hand massage, and clean, understated finishing.',
      },
      {
        code: '04',
        title: 'Pedicure',
        category: 'Foot & Nail Care',
        summary:
          'Hygienic nail grooming, smoothing of dry skin, restorative foot care, and attentive comfort from start to finish.',
      },
      {
        code: '05',
        title: 'Waxing',
        category: 'Hair Removal',
        summary:
          'Careful skin preparation, controlled temperature and application technique, and calming post-treatment soothing.',
      },
      {
        code: '06',
        title: 'Personal Grooming',
        category: 'Detail & Maintenance',
        summary:
          'Refined, natural-looking upkeep focused on neat proportions, cleanliness, and comfortable everyday presentation.',
      },
      {
        code: '07',
        title: 'Beauty Care',
        category: 'Holistic Presentation',
        summary:
          'Cohesive attention to skin tone, texture, and overall polish—bringing quiet confidence through consistent care.',
      },
    ],
  },

  experience: {
    sectionNumber: '04',
    heading: 'Experience',
    subheading:
      'Structured professional timeline ready to be populated with verified roles and milestones.',
    entries: [
      {
        id: 'exp-1',
        period: '[Feb 2025 - Aug 2025]',
        role: 'Student',
        organization: 'Zylish Academy',
        location: 'Alipurduar, West Bengal',
        summary:
          '"Dedicated and passionate Beauty Professional with a 6-month Advanced Diploma in Hair & Beauty from Zylish Academy. Interested in the beauty and wellness industry, with knowledge of hair care, beauty treatments, skincare and personal grooming. Focused on delivering quality services, maintaining hygiene standards, understanding client requirements and ensuring customer satisfaction. Eager to apply practical training and creative skills in a professional salon or beauty environment."',
      },
      {
        id: 'exp-2',
        period: '[Nov 2025 - Present]',
        role: 'Beauty & Skincare Specialist',
        organization: 'Studio 11 Family Salon',
        location: 'Rayachoty, Andhra Pradesh',
        summary:
          '"Skilled and customer-focused Hair & Beauty Professional with strong communication, creativity and attention to detail. Experienced in delivering personalized beauty services, understanding client needs, maintaining hygiene standards and ensuring excellent customer satisfaction."',
      },
    ],
  },

  contact: {
    sectionNumber: '05',
    heading: 'Contact',
    subheading:
      'For professional inquiries, collaborations, or portfolio correspondence.',
    intro:
      'Whether you\'re looking to explore beauty and skincare services, discuss a professional opportunity, collaborate, or connect about career possibilities, I\'d be delighted to hear from you. Let\'s start a conversation and explore how we can connect.',
    details: [
      {
        label: 'Email',
        value: 'raianchal26@gmail.com',
        href: 'mailto:raianchal26@gmail.com',
        isPlaceholder: false,
      },
      {
        label: 'Location',
        value: 'Rayachoty, Andhra Pradesh',
        href: null,
        isPlaceholder: false,
      },
    ],
  },
}
