export const CLINIC_INFO = {
  name: 'Trimurti Dental Clinic',
  doctorName: 'Dr. Swati Deore',
  qualification: 'BDS – GDS, Mumbai',
  experience: '20+ Years of Experience',
  rating: '5.0',
  ratingOutOf: '5.0',
  reviewCount: '1,263',
  phoneDisplay: '094206 92977',
  phoneRaw: '09420692977',
  phoneTel: 'tel:09420692977',
  whatsappDisplay: '+91 94206 92977',
  whatsappDigits: '919420692977',
  instagramHandle: '@trimurti_dental_clinic',
  instagramUrl: 'https://www.instagram.com/trimurti_dental_clinic/',
  address:
    'Trimurti Dental Clinic, Behind Atul Dairy, Trimurti Chowk, CIDCO, Durganagar, Nashik, Maharashtra 422008, India.',
  addressShort:
    'Behind Atul Dairy, Trimurti Chowk, CIDCO, Durganagar, Nashik, Maharashtra 422008',
  mapsQuery:
    'Trimurti Dental Clinic, Behind Atul Dairy, Trimurti Chowk, CIDCO, Durganagar, Nashik, Maharashtra 422008, India',
};

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_suite_1797861748397.jpg',
  reception: '/src/assets/images/clinic_reception_1797861750820.jpg',
  smileCare: '/src/assets/images/smile_design_care_1797861746986.jpg',
  implantModel: '/src/assets/images/dental_implant_model_1797861749399.jpg',
  alignersKit: '/src/assets/images/braces_aligners_kit_1797861750982.jpg',
  dentalRoom: '/src/assets/images/digital_dental_room_1797861750885.jpg',
};

export const WEEKLY_HOURS = [
  { day: 'Monday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Tuesday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Wednesday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Thursday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Friday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Saturday', morning: '10:00 AM – 1:00 PM', evening: '6:00 PM – 9:00 PM', closed: false },
  { day: 'Sunday', morning: 'CLOSED', evening: '', closed: true },
];

export type ServiceCategory =
  | 'All'
  | 'Implants & Restorative'
  | 'Braces & Smile'
  | 'Kids & Preventive'
  | 'Gums, Surgery & Urgent';

export type ServiceIconKey =
  | 'align'
  | 'crown'
  | 'implant'
  | 'baby'
  | 'surgery'
  | 'droplet'
  | 'zap'
  | 'scan'
  | 'smile'
  | 'sparkles'
  | 'layers'
  | 'heart'
  | 'wind'
  | 'alert'
  | 'wrench'
  | 'thermometer'
  | 'grid'
  | 'shield'
  | 'check'
  | 'moon'
  | 'compass'
  | 'pillar'
  | 'feather'
  | 'activity';

export interface DentalService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  careHighlights: string[];
  icon: ServiceIconKey;
  previewImage?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Implants & Restorative',
  'Braces & Smile',
  'Kids & Preventive',
  'Gums, Surgery & Urgent',
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'braces-treatment',
    number: '01',
    name: 'Braces Treatment',
    category: 'Braces & Smile',
    shortDescription:
      'Structured orthodontic alignment to straighten crowded, spaced, or rotated teeth comfortably.',
    fullDescription:
      'Braces treatment gently guides teeth into balanced alignment over time, improving bite function, ease of cleaning, and overall smile harmony for teenagers and adults.',
    careHighlights: [
      'Individual bite and spacing evaluation',
      'Clear progress check-ups across every phase',
      'Comfort-focused adjustments and retainer planning',
    ],
    icon: 'align',
    previewImage: CLINIC_IMAGES.alignersKit,
  },
  {
    id: 'dental-crowns-and-bridges',
    number: '02',
    name: 'Dental Crowns & Bridges',
    category: 'Implants & Restorative',
    shortDescription:
      'Natural-looking protective caps and fixed bridges that restore strength and appearance.',
    fullDescription:
      'Custom-fitted crowns protect weakened or root-canal-treated teeth, while fixed bridges seamlessly replace one or more missing teeth with shade-matched comfort.',
    careHighlights: [
      'Shade-matched tooth-colored restorations',
      'Precise fit for comfortable everyday chewing',
      'Long-term guidance on hygiene and care',
    ],
    icon: 'crown',
    previewImage: CLINIC_IMAGES.implantModel,
  },
  {
    id: 'dental-implants',
    number: '03',
    name: 'Dental Implants',
    category: 'Implants & Restorative',
    shortDescription:
      'Permanent, natural-feeling tooth replacement designed for stability, comfort, and function.',
    fullDescription:
      'Dental implants provide a durable root-like foundation for single crowns or multiple missing teeth, helping restore confident chewing and a natural smile without disturbing adjacent healthy teeth.',
    careHighlights: [
      'Thorough diagnostic planning before placement',
      'Gentle, pain-controlled surgical protocol',
      'Natural-looking final crown fitting',
    ],
    icon: 'implant',
    previewImage: CLINIC_IMAGES.implantModel,
  },
  {
    id: 'kids-dentistry',
    number: '04',
    name: 'Kids Dentistry',
    category: 'Kids & Preventive',
    shortDescription:
      'Calm, reassuring dental visits tailored to help children feel safe and build healthy habits.',
    fullDescription:
      'Our approach to children’s dentistry emphasizes patience, clear explanations, and gentle preventive treatments so young patients grow up confident about dental care.',
    careHighlights: [
      'Warm, child-friendly chairside communication',
      'Early detection of cavities and bite alignment',
      'Parent guidance on brushing and nutrition',
    ],
    icon: 'baby',
  },
  {
    id: 'wisdom-tooth-removal',
    number: '05',
    name: 'Wisdom Tooth Removal',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Careful, comfort-prioritized extraction of impacted or painful third molars.',
    fullDescription:
      'When wisdom teeth cause swelling, pressure, or crowding, Dr. Swati Deore performs careful extractions with thorough local anesthesia and clear post-care instructions.',
    careHighlights: [
      'Diagnostic X-ray review prior to removal',
      'Gentle anesthesia for comfortable care',
      'Simple recovery instructions and follow-up support',
    ],
    icon: 'surgery',
  },
  {
    id: 'gum-treatment',
    number: '06',
    name: 'Gum Treatment',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Thorough periodontal care to soothe bleeding, swollen, or sensitive gums.',
    fullDescription:
      'Healthy gums anchor healthy teeth. Our gum treatments address plaque buildup, inflammation, and gingival concerns to restore comfort and long-term oral stability.',
    careHighlights: [
      'Gentle scaling and root care',
      'Bleeding and sensitivity assessment',
      'Customized home hygiene maintenance tips',
    ],
    icon: 'droplet',
  },
  {
    id: 'laser-dentistry',
    number: '07',
    name: 'Laser Dentistry',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Modern light-assisted dental techniques supporting precision and gentle tissue care.',
    fullDescription:
      'Laser-assisted procedures offer a focused, minimally invasive option for selected soft-tissue and gum treatments, often supporting patient comfort and tidy healing.',
    careHighlights: [
      'Minimally invasive precision for soft tissue',
      'Comfort-oriented approach with calm recovery',
      'Evaluated individually for suitability',
    ],
    icon: 'zap',
    previewImage: CLINIC_IMAGES.dentalRoom,
  },
  {
    id: 'dental-x-ray',
    number: '08',
    name: 'Dental X-Ray',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Clear diagnostic imaging to identify hidden decay, root issues, and bone structure.',
    fullDescription:
      'Diagnostic dental X-rays allow Dr. Swati Deore to inspect areas not visible during a routine visual check, supporting accurate diagnoses and well-planned treatments.',
    careHighlights: [
      'Supports root canal, implant, and wisdom tooth planning',
      'Clear explanation of findings chairside',
      'Performed only when clinically indicated',
    ],
    icon: 'scan',
    previewImage: CLINIC_IMAGES.dentalRoom,
  },
  {
    id: 'dentures-treatment',
    number: '09',
    name: 'Dentures Treatment',
    category: 'Implants & Restorative',
    shortDescription:
      'Well-balanced partial and complete dentures crafted for comfortable speech and chewing.',
    fullDescription:
      'Custom removable dentures restore missing arches with natural-looking teeth and carefully contoured bases, reviewed closely for fit and everyday comfort.',
    careHighlights: [
      'Precision impressions for comfortable fit',
      'Balanced bite alignment for easier meals',
      'Follow-up adjustments as needed',
    ],
    icon: 'smile',
  },
  {
    id: 'smile-designing',
    number: '10',
    name: 'Smile Designing',
    category: 'Braces & Smile',
    shortDescription:
      'Personalized aesthetic planning to enhance tooth proportion, shade, and harmony.',
    fullDescription:
      'Smile designing combines restorative and cosmetic treatments to craft a natural, balanced smile that complements your facial features without looking artificial.',
    careHighlights: [
      'Natural, face-harmonious aesthetic planning',
      'Conservative options discussed transparently',
      'Coordinated shade and shape customization',
    ],
    icon: 'sparkles',
    previewImage: CLINIC_IMAGES.smileCare,
  },
  {
    id: 'dental-veneers',
    number: '11',
    name: 'Dental Veneers',
    category: 'Braces & Smile',
    shortDescription:
      'Thin, custom tooth-colored shells to refine chipped, stained, or uneven front teeth.',
    fullDescription:
      'Veneers provide a refined cosmetic solution for closing minor gaps, masking stubborn discoloration, and creating even, natural-looking front teeth.',
    careHighlights: [
      'Careful color matching for natural translucency',
      'Conservative tooth preparation planning',
      'Smooth, durable finish',
    ],
    icon: 'layers',
    previewImage: CLINIC_IMAGES.smileCare,
  },
  {
    id: 'pediatric-dental-care',
    number: '12',
    name: 'Pediatric Dental Care',
    category: 'Kids & Preventive',
    shortDescription:
      'Ongoing preventive check-ups and gentle restorative care tailored for growing smiles.',
    fullDescription:
      'From first milk teeth through early teens, pediatric dental care tracks healthy jaw development, cavity prevention, and protective treatments with calm reassurance.',
    careHighlights: [
      'Regular milestone growth monitoring',
      'Preventive protection for newly erupted molars',
      'Stress-free environment for children and parents',
    ],
    icon: 'heart',
  },
  {
    id: 'bad-breath-treatment',
    number: '13',
    name: 'Bad Breath Treatment',
    category: 'Kids & Preventive',
    shortDescription:
      'Root-cause evaluation and targeted care for persistent halitosis and freshness.',
    fullDescription:
      'Rather than masking odor temporarily, we identify underlying causes such as plaque retention, gum irritation, or tongue hygiene and create a clear daily refresh plan.',
    careHighlights: [
      'Comprehensive oral source evaluation',
      'Professional cleaning when needed',
      'Practical daily care guidance',
    ],
    icon: 'wind',
  },
  {
    id: 'emergency-dental-care',
    number: '14',
    name: 'Emergency Dental Care',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Prompt attention for sudden toothaches, swelling, trauma, or urgent dental discomfort.',
    fullDescription:
      'Unexpected dental pain or injury requires calm, timely care. Contact our clinic during working hours for prioritized assessment and relief guidance.',
    careHighlights: [
      'Focused pain and swelling evaluation',
      'Urgent stabilization and next-step planning',
      'Direct phone and WhatsApp clinic coordination',
    ],
    icon: 'alert',
  },
  {
    id: 'broken-tooth-repair',
    number: '15',
    name: 'Broken Tooth Repair',
    category: 'Implants & Restorative',
    shortDescription:
      'Restorative solutions for chipped, cracked, or fractured teeth to protect function.',
    fullDescription:
      'Whether a tooth has a minor edge chip or a deeper fracture, we assess structural integrity and restore shape comfortably using bonding, inlays, or protective crowns.',
    careHighlights: [
      'Evaluation to protect underlying tooth nerve',
      'Tooth-colored repair matched to natural shade',
      'Comfort restored for normal biting',
    ],
    icon: 'wrench',
  },
  {
    id: 'tooth-sensitivity-treatment',
    number: '16',
    name: 'Tooth Sensitivity Treatment',
    category: 'Kids & Preventive',
    shortDescription:
      'Targeted relief for sharp discomfort triggered by hot, cold, sweet, or acidic foods.',
    fullDescription:
      'Sensitivity often points to enamel wear, exposed roots, or early cavities. We pinpoint the exact trigger and recommend gentle desensitizing or restorative care.',
    careHighlights: [
      'Checks for enamel erosion, cracks, or gum recession',
      'Desensitizing applications for comfort',
      'Preventive brushing pressure guidance',
    ],
    icon: 'thermometer',
  },
  {
    id: 'full-mouth-rehabilitation',
    number: '17',
    name: 'Full Mouth Rehabilitation',
    category: 'Implants & Restorative',
    shortDescription:
      'Comprehensive, staged reconstruction to rebuild worn, missing, or misaligned teeth.',
    fullDescription:
      'Designed for complex dental needs, full mouth rehabilitation coordinates restorative, implant, and bite therapies step by step to restore comfortable chewing and smile balance.',
    careHighlights: [
      'Phased, transparent treatment roadmap',
      'Focus on comfortable bite and jaw harmony',
      'Tailored combinations of crowns, bridges, or implants',
    ],
    icon: 'grid',
    previewImage: CLINIC_IMAGES.heroSuite,
  },
  {
    id: 'fluoride-treatment',
    number: '18',
    name: 'Fluoride Treatment',
    category: 'Kids & Preventive',
    shortDescription:
      'Quick, gentle mineral strengthening to help protect enamel against everyday cavities.',
    fullDescription:
      'Topical fluoride applications reinforce tooth enamel and support cavity prevention for children and adults prone to tooth decay or sensitivity.',
    careHighlights: [
      'Fast, comfortable chairside application',
      'Supports enamel remineralization',
      'Ideal alongside regular dental check-ups',
    ],
    icon: 'shield',
  },
  {
    id: 'dental-sealants',
    number: '19',
    name: 'Dental Sealants',
    category: 'Kids & Preventive',
    shortDescription:
      'Thin protective coatings placed over molar grooves to help block trapped food and decay.',
    fullDescription:
      'Back teeth often have deep pits that toothbrush bristles struggle to reach. Sealants create a smooth protective barrier without drilling or discomfort.',
    careHighlights: [
      'Pain-free preventive application',
      'Especially helpful for children’s permanent molars',
      'Checked during routine recall visits',
    ],
    icon: 'check',
  },
  {
    id: 'night-guards',
    number: '20',
    name: 'Night Guards',
    category: 'Braces & Smile',
    shortDescription:
      'Custom-fitted protective appliances to cushion teeth against nighttime grinding and clenching.',
    fullDescription:
      'Custom night guards absorb bite pressure during sleep, helping protect tooth enamel from wear and easing morning jaw tension.',
    careHighlights: [
      'Precisely molded for comfortable sleep wear',
      'Protects natural teeth and crowns from grinding wear',
      'Easy cleaning and storage care guide',
    ],
    icon: 'moon',
  },
  {
    id: 'orthodontic-treatment',
    number: '21',
    name: 'Orthodontic Treatment',
    category: 'Braces & Smile',
    shortDescription:
      'Comprehensive tooth and bite correction including braces and clear aligner options.',
    fullDescription:
      'Thoughtful orthodontic care resolves crowding, spacing, overbite, and crossbite concerns using tailored appliance options suited to your lifestyle and age.',
    careHighlights: [
      'Bite and jaw alignment review',
      'Clear aligners and conventional braces guidance',
      'Long-term retention support after completion',
    ],
    icon: 'compass',
    previewImage: CLINIC_IMAGES.alignersKit,
  },
  {
    id: 'post-and-core-treatment',
    number: '22',
    name: 'Post and Core Treatment',
    category: 'Implants & Restorative',
    shortDescription:
      'Internal structural reinforcement to support a crown on a heavily restored tooth.',
    fullDescription:
      'When a root-canal-treated tooth has limited remaining structure, a post and core rebuilds a strong foundation so the final dental crown stays secure and durable.',
    careHighlights: [
      'Strengthens weakened root-canal-treated teeth',
      'Creates a stable anchor for crowns',
      'Planned seamlessly with crown restoration',
    ],
    icon: 'pillar',
  },
  {
    id: 'dental-bonding',
    number: '23',
    name: 'Dental Bonding',
    category: 'Braces & Smile',
    shortDescription:
      'Conservative tooth-colored resin sculpting to close tiny gaps or mend small chips.',
    fullDescription:
      'Dental bonding offers a subtle, efficient way to refine uneven edges, small spaces, or surface blemishes with minimal alteration to your natural tooth.',
    careHighlights: [
      'Minimally invasive cosmetic enhancement',
      'Matched to surrounding natural enamel',
      'Typically completed in a single visit',
    ],
    icon: 'feather',
  },
  {
    id: 'jaw-pain-treatment',
    number: '24',
    name: 'Jaw Pain Treatment',
    category: 'Gums, Surgery & Urgent',
    shortDescription:
      'Careful evaluation and conservative relief for TMJ discomfort, clicking, or jaw tension.',
    fullDescription:
      'Jaw soreness and fatigue can stem from clenching, bite imbalance, or joint strain. We evaluate the underlying triggers and outline gentle relief strategies.',
    careHighlights: [
      'Bite and joint comfort assessment',
      'Conservative relief and appliance guidance',
      'Coordinated monitoring of symptom improvement',
    ],
    icon: 'activity',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  ...DENTAL_SERVICES.map((s) => s.name),
  'Other',
];

export interface PatientTestimonial {
  id: number;
  name: string;
  text: string;
  focus: string;
}

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 1,
    name: 'DHIRAJ G.',
    text: 'Had a wonderful experience at Trimurti Dental Clinic with Dr. Swati Deore. She is highly professional, polite, and patient-friendly. She explains the treatment thoroughly and ensures that patients feel comfortable throughout the procedure.',
    focus: 'Patient Comfort',
  },
  {
    id: 2,
    name: 'Mrinmayi Chavan',
    text: 'Visited the clinic for a cap replacement and root canal procedure with Dr. Swati. From the friendly front desk staff to the thorough care during the appointment, everything felt well-organised.',
    focus: 'Cap & Root Canal',
  },
  {
    id: 3,
    name: 'Vasant Vasave',
    text: 'Clinic is just as same as it is mentioned in reviews. Dentist is kind, sweet and very mature. She explains everything properly and answers questions in detail. Best dentist I ever saw. Highly recommended.',
    focus: 'Detailed Guidance',
  },
  {
    id: 4,
    name: 'Ravikiran Shinde',
    text: 'I was searching for the best implant clinic in Nashik. I got my implant done from Swati Madam. Beautiful treatment, no pain, wonderful experience.',
    focus: 'Dental Implant',
  },
  {
    id: 5,
    name: 'Bhaushaeb Patil',
    text: 'I am coming to Swati Madam since 15 years. She is the best dentist in Nashik. Her treatment is always painless. She is the best.',
    focus: 'Long-Term Care',
  },
  {
    id: 6,
    name: 'Sonali Aher',
    text: 'Beautiful clinic with a beautiful doctor. Swati Madam is talented, caring and an expert. I like Trimurti Dental Clinic very much.',
    focus: 'Clinic Experience',
  },
  {
    id: 7,
    name: 'Deva Singh',
    text: 'Very happy with my smile. My smile looks completely original. Thank you, Doctor, for the wonderful treatment.',
    focus: 'Smile Care',
  },
  {
    id: 8,
    name: 'Bhushan Thakre',
    text: 'Expert dental treatment with care and perfection. I completed my aligners treatment and am very happy with the results.',
    focus: 'Aligners',
  },
  {
    id: 9,
    name: 'Tejashri Mahajan',
    text: "I couldn't be happier with my braces treatment experience! The entire process was smooth, comfortable and handled with care and professionalism.",
    focus: 'Braces Treatment',
  },
  {
    id: 10,
    name: 'Chandrashekhar Shinde',
    text: 'Dr. Swati replaced my two missing teeth with implants. Wonderful job. I am very happy with the treatment.',
    focus: 'Dental Implants',
  },
  {
    id: 11,
    name: 'Gayatri J',
    text: 'Had a really good experience at the dental clinic. The session was smooth and comfortable. The doctor was gentle, patient and explained everything clearly.',
    focus: 'Gentle Care',
  },
  {
    id: 12,
    name: 'Prakash More',
    text: 'Wonderful treatment. No pain during the whole procedure, from implant placement till cap fitting. Highly recommend.',
    focus: 'Implant & Cap',
  },
  {
    id: 13,
    name: 'Pragnesh Kathiriya',
    text: 'I recently visited this dental clinic and had a very pleasant experience. The clinic is clean, well-maintained and has a calm atmosphere.',
    focus: 'Clinic Hygiene',
  },
  {
    id: 14,
    name: 'Pankaj Shewale',
    text: 'Dr. Swati is so kind and caring. She explains everything in detail and treats every patient with great care.',
    focus: 'Compassionate Care',
  },
  {
    id: 15,
    name: 'Jitendra Bora',
    text: 'The best experience. Dr. Swati is experienced and an expert dentist. The clinic is beautiful and the staff is well-trained.',
    focus: 'Expert Team',
  },
  {
    id: 16,
    name: 'Ramesh Hire',
    text: 'Dr. Swati did my tooth extraction. Painless and fast treatment. I will surely recommend everyone with dental problems to visit here.',
    focus: 'Tooth Extraction',
  },
  {
    id: 17,
    name: 'Ramjas Yadav',
    text: 'I did my implant today. No pain, nice treatment. Clean, beautiful clinic and caring staff.',
    focus: 'Dental Implant',
  },
  {
    id: 18,
    name: 'Anand Deshmukh',
    text: 'Swati Madam is my family dentist since the last 20 years. She is very experienced, polite and meticulous in her work.',
    focus: 'Family Dentist',
  },
  {
    id: 19,
    name: 'Priyanka Waje',
    text: 'Dr. Swati is very polite, understanding and handles all her patients professionally. She is genuinely a wonderful dentist.',
    focus: 'Professional Care',
  },
  {
    id: 20,
    name: 'Smita Deshpande',
    text: 'Treatment handled with care and expertise. Dentist is very experienced and patient-friendly.',
    focus: 'Patient-Friendly',
  },
  {
    id: 21,
    name: 'Dattu Shejwal',
    text: 'Painless implant. No pain during the whole procedure. Best implant dentist in Nashik.',
    focus: 'Dental Implant',
  },
  {
    id: 22,
    name: 'Pawan Pawar',
    text: 'I got my implants done from Swati Madam three years back. Today I had a check-up and have had no complaints ever since.',
    focus: 'Implant Follow-Up',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  span?: 'wide' | 'standard';
}

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suite-view',
    title: 'Modern Treatment Suite',
    category: 'Clinic Concept',
    caption: 'Illustrative preview image of a serene modern dental suite. Replaceable with actual Trimurti Dental Clinic photographs.',
    src: CLINIC_IMAGES.heroSuite,
    span: 'wide',
  },
  {
    id: 'reception-lounge',
    title: 'Calm Reception Lounge',
    category: 'Clinic Concept',
    caption: 'Illustrative preview image of a warm, welcoming patient reception space. Replaceable with actual clinic photography.',
    src: CLINIC_IMAGES.reception,
  },
  {
    id: 'smile-design',
    title: 'Natural Smile Designing',
    category: 'Smile Aesthetics',
    caption: 'Illustrative preview image highlighting healthy, natural-looking smile care. Replaceable by the clinic owner.',
    src: CLINIC_IMAGES.smileCare,
  },
  {
    id: 'implant-precision',
    title: 'Implant & Ceramic Crown Precision',
    category: 'Implants',
    caption: 'Illustrative preview image of a titanium implant and porcelain crown restoration. Replaceable with clinic case photos.',
    src: CLINIC_IMAGES.implantModel,
  },
  {
    id: 'aligners-care',
    title: 'Clear Aligners & Orthodontics',
    category: 'Orthodontics',
    caption: 'Illustrative preview image of custom clear orthodontic aligners. Replaceable with actual clinic photography.',
    src: CLINIC_IMAGES.alignersKit,
  },
  {
    id: 'sterile-room',
    title: 'Sterilized Dental Instruments',
    category: 'Equipment & Hygiene',
    caption: 'Illustrative preview image of organized clinical tools in a clean consultation corner. Replaceable by the clinic owner.',
    src: CLINIC_IMAGES.dentalRoom,
  },
];
