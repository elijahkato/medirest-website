// Single source of truth for Medirest's details.
// Items marked TODO must be confirmed by the hospital before launch.

export const site = {
  name: 'Medirest Hospital',
  tagline: 'World-class care, right here at home',
  description:
    'Medirest Hospital, Abuja — quality, efficient and cost-effective healthcare with specialist consultation, maternity, paediatrics, surgery, laboratory services and online telemedicine.',
  // TODO: confirm single official address (website and Facebook differ)
  address: '8, Linda Chalker Crescent, Asokoro Extension, Guzape, Abuja',
  // TODO: confirm which number is the main line and which is emergency
  phoneMain: '+2349158214971',
  phoneMainDisplay: '0915 821 4971',
  phonesOther: ['+2349012566613', '+2347067022392', '+2349076190103'],
  emergencyPhone: '+2349158214971',
  emergencyDisplay: '0915 821 4971',
  whatsapp: '2349158214971', // TODO: confirm WhatsApp number
  email: 'info@mediresthospital.com',
  // TODO: confirm opening hours
  hours: [
    { days: 'Monday – Friday', time: '8:00am – 6:00pm' },
    { days: 'Saturday', time: '9:00am – 4:00pm' },
    { days: 'Emergency', time: 'Call the emergency line' },
  ],
  social: {
    facebook: 'https://www.facebook.com/p/Medirest-Hospital-100086197916242/',
    instagram: 'https://www.instagram.com/mediresthospitalabuja_/',
  },
  mapQuery: 'Linda Chalker Crescent, Asokoro Extension, Abuja',
  builtBy: { name: 'Katonium Concepts', url: 'https://katonium.com.ng' }, // TODO: confirm Katonium URL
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
