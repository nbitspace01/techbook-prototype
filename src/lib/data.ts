// Sample data for the prototype. Every name here is fictional.

export const BRAND = {
  name: "Legends of Medicine",
  short: "LoM",
  tagline: "Learn from the Legends",
};

export type Specialty = "Cataract" | "Cornea" | "Glaucoma" | "Retina" | "Refractive" | "Practice Mastery";
export const SPECIALTIES: Specialty[] = ["Cataract", "Cornea", "Glaucoma", "Retina", "Refractive", "Practice Mastery"];

export type Mentor = {
  handle: string;
  name: string;
  title: string;
  specialty: Specialty;
  city: string;
  years: number;
  fellows: number;
  bio: string;
  tone: string; // portrait tint
};

export const MENTORS: Mentor[] = [
  { handle: "arjun-menon", name: "Dr. Arjun Menon", title: "Cataract & Premium IOL Surgeon", specialty: "Cataract", city: "Kochi", years: 32, fellows: 184, bio: "Built one of South India's busiest cataract centres from a single-room clinic. Teaches judgement under pressure: when to operate, and when not to.", tone: "#5b3a2e" },
  { handle: "kavya-iyer", name: "Dr. Kavya Iyer", title: "Cornea & Ocular Surface Surgeon", specialty: "Cornea", city: "Chennai", years: 24, fellows: 212, bio: "Pioneered community cornea programmes across three states. Her method turns a single clinic into a regional referral centre.", tone: "#2f3d4a" },
  { handle: "rahul-desai", name: "Dr. Rahul Desai", title: "Vitreoretinal Surgeon", specialty: "Retina", city: "Pune", years: 28, fellows: 156, bio: "Over 18,000 retinal surgeries. Focuses on outcomes, case selection and building a surgical retina practice that scales without losing quality.", tone: "#3b3b2c" },
  { handle: "meera-kapoor", name: "Dr. Meera Kapoor", title: "Refractive & LASIK Surgeon", specialty: "Refractive", city: "New Delhi", years: 21, fellows: 198, bio: "Runs a high-trust refractive practice. Teaches patient selection, counselling craft, protocols and ethical growth.", tone: "#4a2f3a" },
  { handle: "vikram-rao", name: "Dr. Vikram Rao", title: "Glaucoma Specialist", specialty: "Glaucoma", city: "Bengaluru", years: 26, fellows: 121, bio: "Set up a glaucoma screening pathway that reached two million people. Mentors on lifelong care, teams and difficult decisions.", tone: "#24343a" },
  { handle: "sunita-shah", name: "Dr. Sunita Shah", title: "Eye Hospital Founder & Leader", specialty: "Practice Mastery", city: "Ahmedabad", years: 35, fellows: 240, bio: "Grew a single eye clinic into a 40-centre eye hospital network. Teaches leadership, finance and building institutions that last.", tone: "#3a2c22" },
];

export type ProgrammeStatus = "Published" | "Draft";
export type Programme = {
  slug: string;
  title: [string, string]; // two-line title
  mentor: string; // handle
  specialty: Specialty;
  months: number;
  cohort: number;
  seatsLeft: number;
  price: number;
  was?: number;
  status: ProgrammeStatus;
  fellows: number;
  isNew?: boolean;
  summary: string;
  outcomes: string[];
  requirements: string[];
  curriculum: { section: string; lessons: { title: string; kind: "Video" | "PDF" | "Text" | "Live" | "Case"; mins: number }[] }[];
};

export const PROGRAMMES: Programme[] = [
  {
    slug: "modern-cataract-practice", title: ["Building a Modern", "Cataract Practice"], mentor: "arjun-menon", specialty: "Cataract", months: 9, cohort: 6, seatsLeft: 2, price: 480000, was: 540000, status: "Published", fellows: 42, isNew: true,
    summary: "A nine-month journey with Dr. Arjun Menon on building a cataract practice that patients trust and peers refer to.",
    outcomes: ["Decide confidently on complex and high-risk cataracts", "Build a premium IOL practice patients trust", "Design a referral network around your centre", "Set up OT protocols your team can run without you"],
    requirements: ["MS/DNB Ophthalmology", "At least 2 years in independent practice", "Performing phacoemulsification independently"],
    curriculum: [
      { section: "Foundations of the Practice", lessons: [{ title: "Where your practice stands today", kind: "Video", mins: 24 }, { title: "Practice audit workbook", kind: "PDF", mins: 15 }, { title: "First Dialogue with Dr. Menon", kind: "Live", mins: 60 }] },
      { section: "Judgement in the OT", lessons: [{ title: "Reading the complex cataract", kind: "Video", mins: 38 }, { title: "Case review: posterior polar cataract", kind: "Case", mins: 45 }, { title: "When not to operate", kind: "Text", mins: 12 }] },
      { section: "Building the Referral Engine", lessons: [{ title: "The optometrist and GP network map", kind: "Video", mins: 31 }, { title: "Live clinic: your referral plan", kind: "Live", mins: 90 }] },
    ],
  },
  {
    slug: "advancing-cornea", title: ["Advancing the", "Frontiers of Cornea"], mentor: "kavya-iyer", specialty: "Cornea", months: 12, cohort: 4, seatsLeft: 1, price: 520000, status: "Published", fellows: 31,
    summary: "Twelve months with Dr. Kavya Iyer on complex cornea surgery and building a regional cornea service.",
    outcomes: ["Legend lamellar keratoplasty decisions", "Run an eye-bank partnership", "Build a cornea referral service in your region"],
    requirements: ["MS/DNB Ophthalmology", "Cornea fellowship or 3 years in anterior segment practice"],
    curriculum: [
      { section: "The Cornea Service", lessons: [{ title: "Anatomy of a referral centre", kind: "Video", mins: 28 }, { title: "Eye-bank partnerships", kind: "PDF", mins: 10 }] },
      { section: "Surgical Judgement", lessons: [{ title: "DMEK vs DSAEK: choosing well", kind: "Video", mins: 42 }, { title: "Case review: failed graft", kind: "Case", mins: 50 }] },
    ],
  },
  {
    slug: "surgical-retina", title: ["Mastering", "Surgical Retina"], mentor: "rahul-desai", specialty: "Retina", months: 8, cohort: 6, seatsLeft: 3, price: 420000, status: "Published", fellows: 38,
    summary: "Eight months with Dr. Rahul Desai on vitreoretinal outcomes, case selection and a retina practice that scales.",
    outcomes: ["Improve outcomes in complex retinal detachments", "Choose cases and techniques on evidence", "Run a high-volume retina OT with consistent quality"],
    requirements: ["MS/DNB Ophthalmology with retina fellowship", "Performing vitrectomy independently"],
    curriculum: [
      { section: "Outcomes First", lessons: [{ title: "Measuring what matters", kind: "Video", mins: 26 }, { title: "Live OT walkthrough", kind: "Live", mins: 120 }] },
      { section: "Complex Detachments", lessons: [{ title: "Planning the PVR case", kind: "Video", mins: 35 }, { title: "Case review: giant retinal tear", kind: "Case", mins: 40 }] },
    ],
  },
  {
    slug: "refractive-next-decade", title: ["The Refractive Practice", "of the Next Decade"], mentor: "meera-kapoor", specialty: "Refractive", months: 7, cohort: 6, seatsLeft: 4, price: 360000, status: "Published", fellows: 47,
    summary: "Seven months with Dr. Meera Kapoor on patient selection, counselling craft and ethical growth in refractive surgery.",
    outcomes: ["Select patients safely for LASIK, SMILE and ICL", "Run counselling that builds lifelong trust", "Grow a refractive practice ethically"],
    requirements: ["MS/DNB Ophthalmology"],
    curriculum: [
      { section: "The Consultation", lessons: [{ title: "The first ten minutes", kind: "Video", mins: 22 }, { title: "Counselling scripts", kind: "PDF", mins: 8 }] },
      { section: "Protocols", lessons: [{ title: "Screening for ectasia risk", kind: "Video", mins: 33 }] },
    ],
  },
  {
    slug: "modern-glaucoma-practice", title: ["Building a Modern", "Glaucoma Practice"], mentor: "vikram-rao", specialty: "Glaucoma", months: 9, cohort: 5, seatsLeft: 2, price: 450000, status: "Published", fellows: 22,
    summary: "Nine months with Dr. Vikram Rao on lifelong glaucoma care, screening pathways and making hard surgical calls.",
    outcomes: ["Design a glaucoma screening pathway", "Decide between laser, drops and surgery with confidence", "Keep patients in care for life"],
    requirements: ["MS/DNB Ophthalmology", "Interest in glaucoma practice"],
    curriculum: [{ section: "The Pathway", lessons: [{ title: "Mapping the patient's lifetime", kind: "Video", mins: 30 }, { title: "Live: your clinic's pathway", kind: "Live", mins: 90 }] }],
  },
  {
    slug: "institutions-of-scale", title: ["Building Institutions", "of Scale and Impact"], mentor: "sunita-shah", specialty: "Practice Mastery", months: 12, cohort: 8, seatsLeft: 5, price: 600000, status: "Published", fellows: 58,
    summary: "Twelve months with Dr. Sunita Shah on leadership, eye-hospital finance and building institutions that outlast you.",
    outcomes: ["Read and run hospital finances", "Hire and keep great ophthalmologists", "Plan your second and third centre"],
    requirements: ["Running or planning your own eye clinic or hospital"],
    curriculum: [{ section: "Leadership", lessons: [{ title: "From surgeon to leader", kind: "Video", mins: 27 }, { title: "Finance for founders", kind: "PDF", mins: 20 }] }],
  },
  {
    slug: "pediatric-cataract", title: ["Paediatric Cataract", "and Beyond"], mentor: "kavya-iyer", specialty: "Cataract", months: 6, cohort: 6, seatsLeft: 6, price: 300000, status: "Draft", fellows: 0,
    summary: "Draft programme: six months on paediatric cataract care.",
    outcomes: ["Draft"], requirements: ["Draft"], curriculum: [],
  },
];

export const mentorOf = (handle: string) => MENTORS.find((m) => m.handle === handle)!;
export const programme = (slug: string) => PROGRAMMES.find((p) => p.slug === slug);

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const initials = (name: string) =>
  name.replace(/^Dr\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

// The signed-in Mentor for the Studio screens
export const ME = MENTORS[0];
// The signed-in Fellow for the Journey screens
export const FELLOW = { name: "Dr. Nisha Varma", email: "nisha.varma@example.com", phone: "+91 98765 43210", role: "Fellow", city: "Thrissur" };

export const LIVE_SESSIONS = [
  { id: "ls1", title: "OT Grand Round", programme: "modern-cataract-practice", next: "Today · 7:00 PM", state: "today", fellows: 6, duration: 90 },
  { id: "ls2", title: "Referral Network Clinic", programme: "modern-cataract-practice", next: "Tomorrow · 6:30 PM", state: "tomorrow", fellows: 6, duration: 60 },
  { id: "ls3", title: "Monthly Case Conference", programme: "modern-cataract-practice", next: "Sat, 3 Jan · 10:00 AM", state: "later", fellows: 6, duration: 120 },
  { id: "ls4", title: "Practice Audit Review", programme: "modern-cataract-practice", next: "Nothing scheduled", state: "none", fellows: 6, duration: 60 },
];

export const MASTERCLASSES = [
  { id: "mc1", title: "When Not to Operate", date: { d: "08", m: "JAN" }, time: "7:00 PM", status: "Published", pages: "All pages done", registrations: 312, tab: "Upcoming" },
  { id: "mc2", title: "The Physician Referral Map", date: { d: "22", m: "JAN" }, time: "6:30 PM", status: "Draft", pages: "2 of 3 pages done", registrations: 0, tab: "Drafts" },
  { id: "mc3", title: "OT Teams that Work", date: { d: "05", m: "FEB" }, time: "7:00 PM", status: "Published", pages: "All pages done", registrations: 128, tab: "Upcoming" },
  { id: "mc4", title: "Lessons from 50,000 Cataracts", date: { d: "12", m: "DEC" }, time: "7:00 PM", status: "Published", pages: "All pages done", registrations: 541, tab: "Past" },
];

export const DIALOGUES = [
  { id: "d1", title: "Practice Diagnostic Dialogue", kind: "Video call", mins: 45, price: 15000 },
  { id: "d2", title: "Programme Fit Dialogue", kind: "Video call", mins: 30, price: 0 },
  { id: "d3", title: "Second-Opinion Case Review", kind: "Video call", mins: 60, price: 25000 },
  { id: "d4", title: "Quick Career Call", kind: "Phone call", mins: 20, price: 5000 },
];

export const BOOKINGS = [
  { id: "b1", guest: "Dr. Rohan Pillai", dialogue: "Programme Fit Dialogue", time: "10:00 – 10:30 AM", day: "Today", state: "Ended" },
  { id: "b2", guest: "Dr. Ananya Bose", dialogue: "Practice Diagnostic Dialogue", time: "4:00 – 4:45 PM", day: "Today", state: "Happening now" },
  { id: "b3", guest: "Dr. Imran Qureshi", dialogue: "Second-Opinion Case Review", time: "6:00 – 7:00 PM", day: "Today", state: "Upcoming" },
  { id: "b4", guest: "Dr. Leela Nair", dialogue: "Quick Career Call", time: "11:00 – 11:20 AM", day: "Tomorrow", state: "Rescheduled" },
  { id: "b5", guest: "Dr. Faisal Khan", dialogue: "Programme Fit Dialogue", time: "3:00 – 3:30 PM", day: "Tomorrow", state: "Cancelled" },
];

export const FELLOWS = [
  { name: "Dr. Nisha Varma", email: "nisha.varma@example.com", programmes: ["Building a Modern Cataract Practice"], joined: "12 Sep 2026", paid: 480000, progress: 62 },
  { name: "Dr. Rohan Pillai", email: "rohan.pillai@example.com", programmes: ["Building a Modern Cataract Practice"], joined: "12 Sep 2026", paid: 480000, progress: 48 },
  { name: "Dr. Ananya Bose", email: "ananya.bose@example.com", programmes: ["Building a Modern Cataract Practice", "Practice Diagnostic Dialogue"], joined: "14 Sep 2026", paid: 495000, progress: 71 },
  { name: "Dr. Imran Qureshi", email: "imran.q@example.com", programmes: ["Building a Modern Cataract Practice"], joined: "18 Sep 2026", paid: 432000, progress: 35 },
  { name: "Dr. Leela Nair", email: "leela.nair@example.com", programmes: ["When Not to Operate (Masterclass)"], joined: "2 Oct 2026", paid: 0, progress: 0 },
  { name: "Dr. Faisal Khan", email: "faisal.khan@example.com", programmes: ["Building a Modern Cataract Practice"], joined: "3 Oct 2026", paid: 480000, progress: 22 },
];

export const AGREEMENTS = [
  { name: "Cataract Practice: Cohort 6", type: "Programme", price: "₹4,80,000 one-time", signups: 6, start: "12 Sep 2026", paid: true },
  { name: "Cataract Practice: Monthly Plan", type: "Programme", price: "₹56,000 Monthly", signups: 2, start: "12 Sep 2026", paid: true },
  { name: "OT Grand Round", type: "Live Session", price: "₹12,000 one-time", signups: 14, start: "1 Oct 2026", paid: true },
  { name: "When Not to Operate", type: "Masterclass", price: "Free", signups: 312, start: "8 Jan 2027", paid: false },
];

export const PRIVILEGES = [
  { code: "FOUNDER10", discount: "10%", worksOn: "Cataract Practice: Cohort 6", when: "Till 31 Jan 2027", used: 3 },
  { code: "ALUMNI25K", discount: "₹25,000", worksOn: "All programmes", when: "Always", used: 7 },
  { code: "GRANDROUND", discount: "20%", worksOn: "OT Grand Round", when: "1 – 15 Jan 2027", used: 0 },
];

export const TRANSACTIONS = [
  { id: "TXN-80412", date: "18 Dec 2026", customer: "Dr. Faisal Khan", offering: "Cataract Practice: Cohort 6", status: "Success", amount: 480000 },
  { id: "TXN-80397", date: "16 Dec 2026", customer: "Dr. Ananya Bose", offering: "Practice Diagnostic Dialogue", status: "Success", amount: 15000 },
  { id: "TXN-80355", date: "12 Dec 2026", customer: "Dr. Imran Qureshi", offering: "Cataract Practice: Cohort 6", status: "Refunded", amount: 48000 },
  { id: "TXN-80301", date: "9 Dec 2026", customer: "Dr. Leela Nair", offering: "When Not to Operate", status: "Free", amount: 0 },
  { id: "TXN-80288", date: "4 Dec 2026", customer: "Dr. Rohan Pillai", offering: "OT Grand Round", status: "Failed", amount: 12000 },
  { id: "TXN-80251", date: "1 Dec 2026", customer: "Dr. Nisha Varma", offering: "Cataract Practice: Monthly Plan", status: "Success", amount: 56000 },
];

export const INVOICES = [
  { no: "MOP-INV-1042", plan: "Atelier", date: "1 Dec 2026", amount: 24999, paid: 24999, status: "Paid" },
  { no: "MOP-INV-0987", plan: "Atelier", date: "1 Nov 2026", amount: 24999, paid: 24999, status: "Paid" },
  { no: "MOP-INV-0931", plan: "Studio", date: "1 Oct 2026", amount: 9999, paid: 9999, status: "Paid" },
];

export const PLANS = [
  { name: "Foundation", price: 0, note: "Start without a fee", charge: "5% per transaction", includes: ["1 programme", "Showcase page", "Dialogues", "Email support"] },
  { name: "Studio", price: 9999, note: "per month", charge: "Zero commission", includes: ["5 programmes", "Live Sessions & Masterclasses", "Circle community", "Privileges (coupons)"] },
  { name: "Atelier", price: 24999, note: "per month", charge: "Zero commission", includes: ["Unlimited programmes", "Concierge Mail automation", "Team seats", "White label: brand, domain, email"], current: true },
];

export const MAIL_TEMPLATES = [
  { type: "Confirmation on Enrolment", enabled: true, updated: "2 Dec 2026" },
  { type: "Reminder One Day Before Expiry", enabled: true, updated: "28 Nov 2026" },
  { type: "Failed Payment", enabled: true, updated: "28 Nov 2026" },
  { type: "Live Session Created", enabled: true, updated: "20 Nov 2026" },
  { type: "Live Session Rescheduled", enabled: false, updated: "20 Nov 2026" },
  { type: "Live Session Cancelled", enabled: true, updated: "20 Nov 2026" },
  { type: "New Post in Circle", enabled: false, updated: "14 Nov 2026" },
  { type: "Comment Appreciated", enabled: false, updated: "14 Nov 2026" },
];

export const CHANNELS = [
  { id: "general", name: "General", about: "Introductions and announcements" },
  { id: "cases", name: "Case Discussions", about: "Bring a case, get the Legend's view" },
  { id: "practice", name: "Practice Building", about: "Referrals, teams and operations" },
  { id: "wins", name: "Wins", about: "Share what changed in your clinic" },
];

export const POSTS = [
  { id: "p1", channel: "cases", author: "Dr. Arjun Menon", role: "Mentor", time: "2h", title: "Before Thursday's Grand Round", body: "Come with one case where you were unsure whether to operate. We'll walk through the decision together, not the technique.", likes: 18, comments: 7, pinned: true },
  { id: "p2", channel: "cases", author: "Dr. Ananya Bose", role: "Fellow", time: "5h", title: "Posterior polar cataract in a young patient", body: "42-year-old, posterior polar cataract, high visual demand. Would you hydrodissect or go straight to inside-out delineation? Sharing the video in thread.", likes: 9, comments: 12 },
  { id: "p3", channel: "wins", author: "Dr. Rohan Pillai", role: "Fellow", time: "1d", title: "First referral from the district hospital", body: "Used the network map from Module 3. Three GPs visited the centre this week and the first referral came in today.", likes: 31, comments: 5 },
  { id: "p4", channel: "general", author: "Dr. Arjun Menon", role: "Mentor", time: "3d", title: "Welcome to Cohort 6", body: "Six of you, nine months. Introduce yourself: your city, your practice, and the one decision you want to get better at.", likes: 22, comments: 6 },
];

export const ROOMS = [
  { id: "r1", name: "Cohort 6 Lounge", last: "Ananya: Sharing the video now", unread: 2, kind: "room" },
  { id: "r2", name: "Dr. Nisha Varma", last: "Thank you, that framing helps.", unread: 0, kind: "chat" },
  { id: "r3", name: "Dr. Imran Qureshi", last: "Can we move Friday's Dialogue?", unread: 1, kind: "chat" },
  { id: "r4", name: "Announcements", last: "You: Grand Round moved to 7 PM", unread: 0, kind: "room" },
];

export const MESSAGES = [
  { from: "Dr. Ananya Bose", me: false, text: "Sir, sharing the surgical video from the case I posted.", time: "4:02 PM" },
  { from: "Dr. Arjun Menon", me: true, text: "Thank you. Look at the posterior capsule first, then tell me what the patient wants. That decides it more than the number.", time: "4:10 PM" },
  { from: "Dr. Rohan Pillai", me: false, text: "This is exactly the conversation from Module 2.", time: "4:12 PM" },
  { from: "Dr. Ananya Bose", me: false, text: "Sharing the video now", time: "4:15 PM" },
];

export const FAQS = [
  { cat: "Is This Right for Me?", q: "I'm early in my sub-specialty. Can I still apply?", a: "Yes, if the programme's starting point matches yours. Each programme lists the foundation it expects, and the Dialogue with the Legend tells you whether now is the right time." },
  { cat: "Is This Right for Me?", q: "How do I choose the right programme and Legend?", a: "Start with what you want to decide or build differently. If more than one fits, use Practice Outlook and our concierge to narrow it down." },
  { cat: "Can I Make It Work?", q: "Will I need to step away from my clinic?", a: "No. Programmes run alongside your practice: live sessions in the evening, a few in-person days a year." },
  { cat: "How Do I Enter?", q: "What happens after I apply?", a: "You share your background, then book a Dialogue with the Legend. If it's a fit, you receive an invitation to the cohort." },
  { cat: "Programme Fee & Payment", q: "Can I pay in instalments?", a: "Yes. Most programmes offer a monthly plan alongside the one-time fee." },
  { cat: "What Changes Afterwards?", q: "Do I stay connected after the programme?", a: "Yes. Alumni keep access to the Circle and are invited to annual Legends' Rounds." },
];
