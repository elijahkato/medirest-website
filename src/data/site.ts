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
  // AI-generated (Higgsfield). TODO: download and move into /public/images/hero.png
  hero: 'https://d8j0ntlcm91z4.cloudfront.net/user_3ISRX6BZwMIIpcG1lkpvrypFAhp/hf_20261222_053901_3450ff74-1721-49aa-80f0-dce4152d322d.png',
  heroAlt: 'Medirest doctor holding a video consultation',
  aboutMain: '',   // TODO: photo of the hospital building or reception
  aboutSecond: '', // TODO: photo of the medical team
  telemedicine: '', // TODO: patient on a video call at home
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Departments', href: '/departments' },
  { label: 'Telemedicine', href: '/telemedicine' },
  { label: 'Contact', href: '/contact' },
];

export type Department = {
  slug: string;
  name: string;
  icon: string;
  short: string;
  body: string;
  online?: boolean; // can be offered by telemedicine
};

export const departments: Department[] = [
  {
    slug: 'general-outpatient',
    name: 'General Outpatient',
    icon: 'stethoscope',
    short: 'Consultations, diagnosis and treatment for everyday illnesses and long-term conditions.',
    body: 'Our outpatient clinic is the first point of care for most patients. Doctors assess, diagnose and treat a wide range of acute and chronic conditions, and refer you to a specialist when needed.',
    online: true,
  },
  {
    slug: 'inpatient-care',
    name: 'Inpatient Care',
    icon: 'bed',
    short: 'Comfortable wards with round-the-clock nursing and medical supervision.',
    body: 'When you need to stay with us, our inpatient team provides continuous nursing and medical care in a clean, calm and dignified environment.',
  },
  {
    slug: 'paediatrics',
    name: 'Paediatrics & Neonatal Care',
    icon: 'baby',
    short: 'Specialist care for newborns, infants, children and adolescents.',
    body: 'From newborn checks to childhood illnesses and immunisation advice, our paediatric team cares for your child with skill and gentleness.',
    online: true,
  },
  {
    slug: 'obstetrics-gynaecology',
    name: 'Obstetrics & Gynaecology',
    icon: 'heart-pulse',
    short: 'Antenatal care, safe delivery and complete women’s health services.',
    body: 'We support women through every stage — antenatal clinics, delivery, postnatal care and gynaecological consultation and treatment.',
    online: true,
  },
  {
    slug: 'fertility',
    name: 'Fertility Clinic',
    icon: 'flower-2',
    short: 'Compassionate assessment and treatment for couples trying to conceive.',
    body: 'Our fertility clinic offers private consultations, investigations and personalised treatment plans for individuals and couples.',
    online: true,
  },
  {
    slug: 'surgery',
    name: 'General Surgery',
    icon: 'scissors',
    short: 'Planned and emergency surgical procedures, with surgical liaison services.',
    body: 'Our surgical team carries out a range of procedures and coordinates with partner specialists through our surgery liaison service.',
  },
  {
    slug: 'laboratory',
    name: 'Laboratory',
    icon: 'microscope',
    short: 'Accurate, timely laboratory investigations to support diagnosis.',
    body: 'Our laboratory runs routine and specialised tests, giving your doctor the results needed to make the right decisions quickly.',
  },
  {
    slug: 'emergency',
    name: 'Accident & Emergency',
    icon: 'siren',
    short: 'Prompt assessment and stabilisation for urgent and emergency cases.',
    body: 'Our accident and emergency unit receives urgent cases and provides rapid assessment and stabilisation. In an emergency, call us immediately or come straight to the hospital.',
  },
  {
    slug: 'health-checks',
    name: 'Comprehensive Health Checks',
    icon: 'clipboard-list',
    short: 'Preventive screening packages for individuals, families and organisations.',
    body: 'Regular health checks catch problems early. We offer screening packages for individuals, families and corporate staff.',
  },
  {
    slug: 'specialist-consultation',
    name: 'Specialist Consultation',
    icon: 'users',
    short: 'Access to consultants across specialties, on-site and through our partners.',
    body: 'Through our in-house consultants and partner network, we connect you with the right specialist — reducing the need to travel abroad for care.',
    online: true,
  },
  {
    slug: 'stress-management',
    name: 'Stress Management & Relaxation Medicine',
    icon: 'brain',
    short: 'Support for stress, burnout and wellbeing through relaxation medicine.',
    body: 'Our stress management clinic and relaxation medicine services help you recover balance and protect your long-term health.',
    online: true,
  },
  {
    slug: 'health-counselling',
    name: 'Health Counselling',
    icon: 'message-circle',
    short: 'Confidential guidance on lifestyle, prevention and living with a condition.',
    body: 'Talk privately with our health counsellors about prevention, lifestyle changes and managing ongoing conditions.',
    online: true,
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
