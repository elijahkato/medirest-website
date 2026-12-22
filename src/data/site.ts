// Single source of truth for Medirest's details.
// Items marked TODO must be confirmed by the hospital before launch.

export const site = {
  name: 'Medirest Hospital',
  tagline: 'World-class care, right here at home',
  description:
    'Medirest Hospital, Abuja — quality, efficient and cost-effective healthcare with specialist consultation, maternity, paediatrics, surgery, laboratory services and online telemedicine.',
  // Current address from Google Maps (Dec 2026)
  address: 'No. 3, E-Close, FHA Guzape Paradise Hills Estate, Abuja',
  addressShort: 'Guzape Paradise Hills, Abuja',
  // Main line is the number on Google Maps. TODO: confirm other numbers are still active
  phoneMain: '+2349076190103',
  phoneMainDisplay: '0907 619 0103',
  phonesOther: ['+2349158214971', '+2349012566613', '+2347067022392'],
  emergencyPhone: '+2349076190103',
  emergencyDisplay: '0907 619 0103',
  whatsapp: '2349076190103', // TODO: confirm WhatsApp number
  email: 'info@mediresthospital.com',
  // Google Maps lists Medirest as open 24 hours, 7 days
  hours: [
    { days: 'Monday – Sunday', time: 'Open 24 hours' },
    { days: 'Emergency', time: '24/7' },
    { days: 'Telemedicine', time: 'By appointment' },
  ],
  social: {
    facebook: 'https://www.facebook.com/p/Medirest-Hospital-100086197916242/',
    instagram: 'https://www.instagram.com/mediresthospitalabuja_/',
  },
  mapQuery: 'Medirest Hospital, FHA Guzape Paradise Hills Estate, Abuja',
  builtBy: { name: 'Katonium Concepts', url: 'https://katonium.com.ng' }, // TODO: confirm Katonium URL
};

// ===== IMAGES =====
// Swap any photo here. Put new files in /public/images/ and use '/images/your-file.jpg'.
// Leave a value as '' to show a styled placeholder instead.
export const images = {
  // AI-generated with Higgsfield and Gemini — replace with real Medirest photos when available
  hero: '/images/hero-telemedicine-doctor.webp',
  heroAlt: 'Medirest doctor holding a video consultation',
  aboutMain: '/images/hospital-reception.webp',
  aboutSecond: '/images/medical-team.webp',
  telemedicine: '/images/telemedicine-at-home.webp',
  logo: '/images/medirest-logo.png',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Telemedicine', href: '/telemedicine' },
  { label: 'Contact', href: '/contact' },
];

export type Department = {
  slug: string;
  name: string;
  icon: string;
  image?: string; // file in /public/images — leave empty to show a coloured placeholder
  short: string;
  body: string;
  online?: boolean;   // can be offered by telemedicine
  featured?: boolean; // shown on the homepage
};

// Services as listed on Medirest's current website (mediresthospital.com/services),
// plus the A&E, health checks, specialist consultation and counselling services from its homepage.
export const departments: Department[] = [
  {
    slug: 'general-consultation', name: 'General Out & In-Patient Consultation', icon: 'stethoscope', image: '/images/outpatient.webp', featured: true, online: true,
    short: 'Consultations, diagnosis, treatment and admission for everyday illnesses and long-term conditions.',
    body: 'Our doctors see outpatients for consultation, diagnosis and treatment, and admit patients who need closer care into our wards, with round-the-clock nursing and medical supervision.',
  },
  {
    slug: 'paediatrics', name: 'Paediatrics & Neonatal Care', icon: 'baby', image: '/images/paediatrics.webp', featured: true, online: true,
    short: 'Specialist care for newborns, infants, children and adolescents.',
    body: 'From newborn checks to childhood illnesses and immunisation advice, our paediatric team cares for your child with skill and gentleness.',
  },
  {
    slug: 'obstetrics-gynaecology', name: 'Obstetrics & Gynaecology', icon: 'heart-pulse', image: '/images/maternity.webp', featured: true, online: true,
    short: 'Antenatal care, safe delivery, fertility support and complete women’s health.',
    body: 'We support women through every stage — antenatal clinics, delivery, postnatal care, fertility consultations and gynaecological treatment.',
  },
  {
    slug: 'laboratory', name: 'Laboratory', icon: 'microscope', image: '/images/laboratory.webp', featured: true,
    short: 'Accurate, timely laboratory investigations to support diagnosis.',
    body: 'Our laboratory runs routine and specialised tests, giving your doctor the results needed to make the right decisions quickly.',
  },
  {
    slug: 'surgery', name: 'General Surgery', icon: 'scissors', image: '/images/surgery.webp', featured: true,
    short: 'Planned and emergency surgical procedures, with surgical liaison services.',
    body: 'Our surgical team carries out a range of procedures and coordinates with partner specialists through our surgery liaison service.',
  },
  {
    slug: 'relaxation-medicine', name: 'Relaxation Medicine & Stress Management', icon: 'leaf', image: '/images/relaxation.webp', featured: true, online: true,
    short: 'Clinical support for stress, burnout, sleep and overall wellbeing.',
    body: 'Our relaxation medicine and stress management clinic helps you recover balance and protect your long-term health.',
  },
  {
    slug: 'dental', name: 'Dental Clinic', icon: 'smile', image: '/images/dental.webp', featured: true,
    short: 'Check-ups, cleaning, fillings, extractions and dental care for the whole family.',
    body: 'Our dental clinic provides routine and restorative dental care in a calm, comfortable setting.',
  },
  {
    slug: 'pharmacy', name: 'Pharmacy', icon: 'pill', image: '/images/pharmacy.webp',
    short: 'A well-stocked in-house pharmacy with trusted, genuine medicines.',
    body: 'Fill your prescriptions on site and get clear advice from our pharmacists on how to take your medicines safely.',
  },
  {
    slug: 'family-medicine', name: 'Family Medicine', icon: 'house-heart', image: '/images/family-medicine.webp', featured: true, online: true,
    short: 'Continuous, whole-person care for every member of your family.',
    body: 'Our family physicians look after the health of the whole household — prevention, everyday illness and long-term conditions, all in one place.',
  },
  {
    slug: 'eye-clinic', name: 'Eye Clinic', icon: 'eye', image: '/images/eye-clinic.webp',
    short: 'Eye examinations, diagnosis and treatment of eye conditions.',
    body: 'Our eye clinic offers eye tests and care for common and complex eye conditions.',
  },
  {
    slug: 'sonography-radiology', name: 'Sonography & Radiology', icon: 'scan-line', image: '/images/radiology.webp',
    short: 'Ultrasound scans and medical imaging to support accurate diagnosis.',
    body: 'Our imaging unit provides ultrasound and radiology services, with results shared promptly with your doctor.',
  },
  {
    slug: 'physiotherapy-wellness', name: 'Physiotherapy, Wellness Clinic & Gym', icon: 'dumbbell', image: '/images/physiotherapy.webp',
    short: 'Rehabilitation, mobility and fitness programmes guided by professionals.',
    body: 'Recover from injury or surgery, manage pain and build strength with our physiotherapists and wellness gym.',
  },
  {
    slug: 'emergency', name: 'Accident & Emergency', icon: 'siren', image: '/images/emergency.webp',
    short: 'Prompt assessment and stabilisation for urgent and emergency cases — 24/7.',
    body: 'Our accident and emergency unit receives urgent cases around the clock. In an emergency, call us immediately or come straight to the hospital.',
  },
  {
    slug: 'health-checks', name: 'Comprehensive Health Checks', icon: 'clipboard-list', image: '/images/health-checks.webp',
    short: 'Preventive screening packages for individuals, families and organisations.',
    body: 'Regular health checks catch problems early. We offer screening packages for individuals, families and corporate staff.',
  },
  {
    slug: 'specialist-consultation', name: 'Specialist Consultation', icon: 'users', image: '/images/medical-team.webp', online: true,
    short: 'Access to consultants across specialties, on-site and through our partners.',
    body: 'Through our in-house consultants and partner network, we connect you with the right specialist — reducing the need to travel abroad for care.',
  },
  {
    slug: 'health-counselling', name: 'Health Counselling', icon: 'message-circle', image: '/images/counselling.webp', online: true,
    short: 'Confidential guidance on lifestyle, prevention and living with a condition.',
    body: 'Talk privately with our health counsellors about prevention, lifestyle changes and managing ongoing conditions.',
  },
  {
    slug: 'indoor-catering', name: 'Indoor Catering Services', icon: 'utensils', image: '/images/catering.webp',
    short: 'Fresh, nutritious meals prepared for inpatients and visitors.',
    body: 'Our in-house kitchen prepares balanced meals that support recovery, planned around each patient’s dietary needs.',
  },
];

// TODO: replace with real doctors (name, specialty, MDCN number, photo) once provided.
// Left as roles so nothing fake is published.
export const doctors = [
  { role: 'Medical Director', specialty: 'Hospital leadership & general medicine' },
  { role: 'Consultant Obstetrician', specialty: 'Obstetrics & Gynaecology' },
  { role: 'Consultant Paediatrician', specialty: 'Paediatrics & Neonatal Care' },
  { role: 'Consultant Surgeon', specialty: 'General Surgery' },
];

// Only add REAL patient reviews here (with permission). The section stays hidden while empty.
export const testimonials: { quote: string; name: string; context?: string }[] = [];
