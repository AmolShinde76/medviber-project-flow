/* Medviber – placeholder data for the MVP design demo.
   Everything here is fictional sample data. */
window.MV = window.MV || {};

MV.TODAY = new Date('2026-11-24T10:00:00');

/* ---------------- Team ---------------- */
MV.team = [
  { id: 1, name: 'Rahul Mehta', role: 'Founder & Admin', dept: 'Management', access: 'Admin', color: 'bg-slate-700', email: 'rahul@medviber.com', phone: '+91 98200 11021', status: 'online', joined: '2021-04-01' },
  { id: 2, name: 'Priya Sharma', role: 'Sales Lead', dept: 'Sales', access: 'Sales', color: 'bg-rose-500', email: 'priya@medviber.com', phone: '+91 98200 11022', status: 'online', joined: '2022-01-10' },
  { id: 3, name: 'Arjun Nair', role: 'Sales Executive', dept: 'Sales', access: 'Sales', color: 'bg-orange-500', email: 'arjun@medviber.com', phone: '+91 98200 11023', status: 'away', joined: '2024-06-03' },
  { id: 4, name: 'Sneha Kulkarni', role: 'Project Manager', dept: 'Delivery', access: 'Project Manager', color: 'bg-brand-600', email: 'sneha@medviber.com', phone: '+91 98200 11024', status: 'online', joined: '2022-08-16' },
  { id: 5, name: 'Vikram Iyer', role: 'Project Manager', dept: 'Delivery', access: 'Project Manager', color: 'bg-sky-600', email: 'vikram@medviber.com', phone: '+91 98200 11025', status: 'online', joined: '2023-02-01' },
  { id: 6, name: 'Ananya Desai', role: 'Medical Script Writer', dept: 'Editorial', access: 'Creative', color: 'bg-violet-500', email: 'ananya@medviber.com', phone: '+91 98200 11026', status: 'online', joined: '2023-05-22' },
  { id: 7, name: 'Karan Joshi', role: 'Video Editor', dept: 'Digital', access: 'Creative', color: 'bg-amber-500', email: 'karan@medviber.com', phone: '+91 98200 11027', status: 'busy', joined: '2022-11-07' },
  { id: 8, name: 'Meera Pillai', role: '3D Medical Animator', dept: 'Digital', access: 'Creative', color: 'bg-emerald-600', email: 'meera@medviber.com', phone: '+91 98200 11028', status: 'busy', joined: '2023-09-11' },
  { id: 9, name: 'Rohan Gupta', role: 'Motion Designer', dept: 'Digital', access: 'Creative', color: 'bg-indigo-500', email: 'rohan@medviber.com', phone: '+91 98200 11029', status: 'online', joined: '2024-02-19' },
  { id: 10, name: 'Divya Rao', role: 'Medical Illustrator', dept: 'Editorial', access: 'Creative', color: 'bg-pink-500', email: 'divya@medviber.com', phone: '+91 98200 11030', status: 'offline', joined: '2025-01-06' },
];

MV.currentUser = 1;

/* ---------------- Sales stages ---------------- */
MV.salesStages = [
  { id: 'inquiry', label: 'Inquiry received', short: 'Inquiry', icon: 'inbox', tone: 'blue' },
  { id: 'demo', label: 'Solution / Demo shared', short: 'Demo shared', icon: 'clapperboard', tone: 'violet' },
  { id: 'proposal', label: 'Proposal shared', short: 'Proposal', icon: 'file-text', tone: 'amber' },
  { id: 'confirmed', label: 'Order confirmed', short: 'Confirmed', icon: 'badge-check', tone: 'green' },
];

/* ---------------- Project (delivery) stages ---------------- */
MV.projectStages = [
  { id: 'kickoff', label: 'Project started', short: 'Kickoff', icon: 'rocket' },
  { id: 'editorial', label: 'Editorial work', short: 'Editorial', icon: 'pen-line' },
  { id: 'editorial-approval', label: 'Client approval (Editorial)', short: 'Editorial approval', icon: 'user-check' },
  { id: 'digital', label: 'Digital work', short: 'Digital', icon: 'clapperboard' },
  { id: 'digital-approval', label: 'Client approval (Digital)', short: 'Digital approval', icon: 'user-check' },
  { id: 'delivered', label: 'Project delivered', short: 'Delivered', icon: 'package-check' },
  { id: 'invoiced', label: 'Invoice raised', short: 'Invoiced', icon: 'receipt-indian-rupee' },
];

/* Visual themes for video thumbnails */
MV.themes = [
  { g: 'from-brand-400 via-teal-600 to-cyan-900', icon: 'heart-pulse' },
  { g: 'from-indigo-400 via-violet-600 to-purple-900', icon: 'dna' },
  { g: 'from-rose-400 via-pink-500 to-fuchsia-800', icon: 'baby' },
  { g: 'from-sky-400 via-blue-600 to-indigo-900', icon: 'syringe' },
  { g: 'from-amber-300 via-orange-500 to-rose-700', icon: 'smile' },
  { g: 'from-emerald-400 via-teal-600 to-slate-900', icon: 'bone' },
  { g: 'from-slate-500 via-slate-700 to-slate-900', icon: 'microscope' },
  { g: 'from-cyan-400 via-sky-600 to-blue-900', icon: 'brain' },
  { g: 'from-lime-400 via-emerald-600 to-teal-900', icon: 'pill' },
];

/* ---------------- Leads ---------------- */
MV.leads = [
  // Inquiry
  { id: 'L-1046', company: 'Sunrise Multispeciality Hospital', type: 'Hospital', contact: 'Dr. Nikhil Bansal', designation: 'Medical Director', city: 'Pune', email: 'nikhil.bansal@sunrisehospital.in', phone: '+91 98220 41567', specialty: 'Cardiology', videoType: 'Patient Education', stage: 'inquiry', value: 180000, owner: 2, source: 'Website', received: '2026-11-23', priority: 'High', theme: 0,
    requirement: 'Series of 5 short explainer videos (60–90 sec) on angioplasty, bypass surgery and post-operative care for patients. Needed in English and Marathi for the OPD waiting area screens and WhatsApp sharing.' },
  { id: 'L-1045', company: 'Dr. Anjali Verma Skin Clinic', type: 'Clinic', contact: 'Dr. Anjali Verma', designation: 'Consultant Dermatologist', city: 'Mumbai', email: 'hello@dranjaliverma.in', phone: '+91 99300 22811', specialty: 'Dermatology', videoType: 'Social Media Reels', stage: 'inquiry', value: 65000, owner: 3, source: 'Instagram', received: '2026-11-22', priority: 'Medium', theme: 4,
    requirement: '8 vertical reels explaining acne scar treatment, chemical peels and laser procedures. Clean 2D style, doctor branding, subtitles.' },
  { id: 'L-1044', company: 'NeuroSpine Institute', type: 'Hospital', contact: 'Mr. Harish Menon', designation: 'Marketing Head', city: 'Bengaluru', email: 'harish.menon@neurospine.in', phone: '+91 98450 77310', specialty: 'Neurosurgery', videoType: 'Surgical Animation', stage: 'inquiry', value: 320000, owner: 2, source: 'Referral', received: '2026-11-21', priority: 'High', theme: 7,
    requirement: '3D animation of minimally invasive spine surgery (MISS) for patient counselling and conference presentations. Accuracy review by their neurosurgery team.' },
  { id: 'L-1043', company: 'Pristine Eye Centre', type: 'Hospital', contact: 'Ms. Kavya Reddy', designation: 'Operations Manager', city: 'Hyderabad', email: 'kavya@pristineeye.in', phone: '+91 90000 55124', specialty: 'Ophthalmology', videoType: 'Procedure Explainer', stage: 'inquiry', value: 95000, owner: 3, source: 'Email', received: '2026-11-20', priority: 'Low', theme: 3,
    requirement: 'One 2-minute video explaining LASIK vs. SMILE procedures, with a comparison chart and FAQ section.' },
  { id: 'L-1041', company: 'MediGen Biotech', type: 'Pharma', contact: 'Dr. Sameer Kapoor', designation: 'VP – Medical Affairs', city: 'Ahmedabad', email: 'sameer.kapoor@medigenbio.com', phone: '+91 98790 33012', specialty: 'Biotechnology', videoType: 'Mechanism of Action', stage: 'inquiry', value: 450000, owner: 2, source: 'LinkedIn', received: '2026-11-19', priority: 'Medium', theme: 1,
    requirement: 'MoA animation for a new biosimilar (monoclonal antibody) for doctor detailing on iPads. Needs a 3-minute full version and a 45-second cut.' },

  // Demo shared
  { id: 'L-1039', company: 'Zenova Pharma', type: 'Pharma', contact: 'Ms. Ritu Agarwal', designation: 'Brand Manager', city: 'Mumbai', email: 'ritu.agarwal@zenovapharma.com', phone: '+91 98670 90213', specialty: 'Diabetology', videoType: 'MoA Animation', stage: 'demo', value: 520000, owner: 2, source: 'Trade show (CPHI)', received: '2026-11-12', priority: 'High', theme: 1, demoId: 'D-221',
    requirement: 'GLP-1 receptor agonist mechanism of action animation for field force detailing. Premium 3D look, 2.5 minutes, English + Hindi voice-over.' },
  { id: 'L-1038', company: 'Vatsalya Women & Child Hospital', type: 'Hospital', contact: 'Dr. Meenakshi Iyer', designation: 'Chief Gynaecologist', city: 'Chennai', email: 'meenakshi@vatsalyahospital.in', phone: '+91 94440 18760', specialty: 'Obstetrics', videoType: 'Patient Education', stage: 'demo', value: 140000, owner: 3, source: 'Website', received: '2026-11-10', priority: 'Medium', theme: 2, demoId: 'D-220',
    requirement: 'Antenatal care video series for expecting mothers – normal delivery, C-section, breastfeeding. Tamil and English.' },
  { id: 'L-1036', company: 'BioAxis Devices', type: 'Medical Devices', contact: 'Mr. Aditya Sen', designation: 'Product Manager', city: 'Gurugram', email: 'aditya.sen@bioaxis.in', phone: '+91 98110 66239', specialty: 'Medical Devices', videoType: 'Product Demo (3D)', stage: 'demo', value: 380000, owner: 2, source: 'Referral', received: '2026-11-06', priority: 'High', theme: 3, demoId: 'D-219',
    requirement: 'Photo-real 3D product video of a smart insulin pen – features, how-to-use and app connectivity. For website, trade shows and distributor training.' },
  { id: 'L-1035', company: 'Dr. Suresh Reddy Dental Studio', type: 'Clinic', contact: 'Dr. Suresh Reddy', designation: 'Prosthodontist', city: 'Hyderabad', email: 'drsureshreddy@dentalstudio.in', phone: '+91 99890 44120', specialty: 'Dentistry', videoType: 'Procedure Explainer', stage: 'demo', value: 75000, owner: 3, source: 'Google Ads', received: '2026-11-04', priority: 'Low', theme: 4, demoId: 'D-218',
    requirement: 'Dental implant procedure explainer (90 sec) for clinic TV and YouTube.' },

  // Proposal shared
  { id: 'L-1033', company: 'Healwell Pharmaceuticals', type: 'Pharma', contact: 'Dr. Neha Joshi', designation: 'Medical Advisor', city: 'Mumbai', email: 'neha.joshi@healwellpharma.com', phone: '+91 98201 55743', specialty: 'Respiratory', videoType: 'CME Video Series', stage: 'proposal', value: 650000, owner: 2, source: 'Existing client', received: '2026-10-28', priority: 'High', theme: 8, demoId: 'D-216', proposalId: 'PR-088',
    requirement: '6-episode CME series on asthma and COPD management with KOL interviews, animated inhaler technique segments and a quiz card at the end of each episode.' },
  { id: 'L-1031', company: 'KidneyCare Foundation', type: 'NGO', contact: 'Mr. Joseph Thomas', designation: 'Program Director', city: 'Kochi', email: 'joseph@kidneycare.org.in', phone: '+91 94470 28816', specialty: 'Nephrology', videoType: 'Awareness Campaign', stage: 'proposal', value: 210000, owner: 3, source: 'Website', received: '2026-10-24', priority: 'Medium', theme: 0, demoId: 'D-215', proposalId: 'PR-087',
    requirement: 'World Kidney Day awareness campaign – one 90-sec hero film plus 4 social cut-downs in Malayalam and English.' },
  { id: 'L-1030', company: 'Lifeline Diagnostics', type: 'Diagnostics', contact: 'Ms. Pooja Malhotra', designation: 'Marketing Manager', city: 'New Delhi', email: 'pooja.m@lifelinediagnostics.in', phone: '+91 98111 70432', specialty: 'Diagnostics', videoType: 'Explainer + Reels', stage: 'proposal', value: 160000, owner: 2, source: 'Existing client', received: '2026-10-21', priority: 'Medium', theme: 6, demoId: 'D-214', proposalId: 'PR-086',
    requirement: 'Full body check-up package explainer (60 sec) plus 5 reels for preventive health month.' },

  // Order confirmed
  { id: 'L-1028', company: 'OrthoPlus Hospital', type: 'Hospital', contact: 'Dr. Rajeev Khanna', designation: 'HOD – Orthopaedics', city: 'New Delhi', email: 'rajeev.khanna@orthoplus.in', phone: '+91 98100 22417', specialty: 'Orthopaedics', videoType: '3D Surgical Animation', stage: 'confirmed', value: 420000, owner: 2, source: 'Referral', received: '2026-10-14', priority: 'High', theme: 5, demoId: 'D-212', proposalId: 'PR-085', projectId: 'PRJ-031',
    requirement: 'Total knee replacement 3D surgical animation for patient counselling, 3 minutes, English + Hindi.' },
  { id: 'L-1027', company: 'CardioCare Clinics', type: 'Clinic chain', contact: 'Dr. Farhan Qureshi', designation: 'Founder & Cardiologist', city: 'Lucknow', email: 'farhan@cardiocare.in', phone: '+91 94150 61209', specialty: 'Cardiology', videoType: 'Patient Education', stage: 'confirmed', value: 235000, owner: 3, source: 'Website', received: '2026-10-09', priority: 'Medium', theme: 0, demoId: 'D-211', proposalId: 'PR-084', projectId: 'PRJ-030',
    requirement: '"Know Your Heart" – 5 patient education videos on hypertension, cholesterol, heart attack warning signs, stents and lifestyle.' },
  { id: 'L-1025', company: 'Medisure Labs', type: 'Diagnostics', contact: 'Ms. Shalini Gupta', designation: 'Brand Lead', city: 'Noida', email: 'shalini.gupta@medisurelabs.in', phone: '+91 98990 31275', specialty: 'Pathology', videoType: 'Corporate Film', stage: 'confirmed', value: 300000, owner: 2, source: 'Email', received: '2026-10-02', priority: 'Medium', theme: 6, demoId: 'D-210', proposalId: 'PR-083', projectId: 'PRJ-029',
    requirement: '3-minute corporate film showcasing NABL-accredited lab, automation and home sample collection.' },
];

/* ---------------- Demo videos (watermarked) ---------------- */
MV.demos = [
  { id: 'D-221', leadId: 'L-1039', company: 'Zenova Pharma', title: 'GLP-1 Mechanism of Action – Teaser', duration: '0:45', assignee: 8, requested: '2026-11-13', due: '2026-11-25', status: 'Viewed', theme: 1, views: 6,
    versions: [
      { v: 2, date: '2026-11-21', status: 'Viewed', note: 'Updated receptor binding sequence and colour palette as per feedback.' },
      { v: 1, date: '2026-11-17', status: 'Changes requested', note: 'First cut – 3D style frames + temp VO.' },
    ] },
  { id: 'D-220', leadId: 'L-1038', company: 'Vatsalya Women & Child Hospital', title: 'Normal Delivery – Patient Explainer', duration: '0:30', assignee: 7, requested: '2026-11-11', due: '2026-11-26', status: 'In production', theme: 2, views: 0,
    versions: [] },
  { id: 'D-219', leadId: 'L-1036', company: 'BioAxis Devices', title: 'Smart Insulin Pen – 3D Product Demo', duration: '0:40', assignee: 8, requested: '2026-11-07', due: '2026-11-24', status: 'Ready', theme: 3, views: 0,
    versions: [ { v: 1, date: '2026-11-23', status: 'Ready', note: 'Rendered hero shots + exploded view. Watermark applied.' } ] },
  { id: 'D-218', leadId: 'L-1035', company: 'Dr. Suresh Reddy Dental Studio', title: 'Dental Implant Procedure – Teaser', duration: '0:35', assignee: 9, requested: '2026-11-05', due: '2026-11-18', status: 'Sent', theme: 4, views: 1,
    versions: [ { v: 1, date: '2026-11-18', status: 'Sent', note: '2D procedure flow with clinic branding.' } ] },
  { id: 'D-216', leadId: 'L-1033', company: 'Healwell Pharmaceuticals', title: 'Inhaler Technique – CME Sample', duration: '0:50', assignee: 7, requested: '2026-10-29', due: '2026-11-05', status: 'Approved', theme: 8, views: 11,
    versions: [ { v: 1, date: '2026-11-04', status: 'Approved', note: 'KOL interview mock + animated MDI technique.' } ] },
  { id: 'D-215', leadId: 'L-1031', company: 'KidneyCare Foundation', title: 'Dialysis Awareness – Mood Film', duration: '0:30', assignee: 9, requested: '2026-10-25', due: '2026-11-01', status: 'Approved', theme: 0, views: 4,
    versions: [ { v: 1, date: '2026-10-31', status: 'Approved', note: 'Emotional mood film with Malayalam captions.' } ] },
  { id: 'D-214', leadId: 'L-1030', company: 'Lifeline Diagnostics', title: 'Full Body Check-up – Reel Sample', duration: '0:20', assignee: 9, requested: '2026-10-22', due: '2026-10-28', status: 'Approved', theme: 6, views: 3,
    versions: [ { v: 1, date: '2026-10-27', status: 'Approved', note: 'Vertical reel, kinetic typography.' } ] },
  { id: 'D-212', leadId: 'L-1028', company: 'OrthoPlus Hospital', title: 'Total Knee Replacement – 3D Sample', duration: '0:45', assignee: 8, requested: '2026-10-15', due: '2026-10-22', status: 'Approved', theme: 5, views: 9,
    versions: [
      { v: 2, date: '2026-10-21', status: 'Approved', note: 'Implant placement shot refined.' },
      { v: 1, date: '2026-10-19', status: 'Changes requested', note: 'Bone cut sequence first pass.' },
    ] },
  { id: 'D-211', leadId: 'L-1027', company: 'CardioCare Clinics', title: 'Know Your Heart – Style Frame Video', duration: '0:30', assignee: 9, requested: '2026-10-10', due: '2026-10-16', status: 'Approved', theme: 0, views: 5,
    versions: [ { v: 1, date: '2026-10-15', status: 'Approved', note: 'Friendly 2D character style.' } ] },
  { id: 'D-210', leadId: 'L-1025', company: 'Medisure Labs', title: 'Lab Walkthrough – Mood Reel', duration: '0:40', assignee: 7, requested: '2026-10-03', due: '2026-10-09', status: 'Approved', theme: 6, views: 7,
    versions: [ { v: 1, date: '2026-10-08', status: 'Approved', note: 'Stock + motion graphics mood reel.' } ] },
  { id: 'D-209', leadId: null, company: 'Glow Aesthetics', title: 'Laser Hair Removal – Teaser', duration: '0:25', assignee: 10, requested: '2026-09-26', due: '2026-10-02', status: 'Rejected', theme: 4, views: 2,
    versions: [ { v: 1, date: '2026-10-01', status: 'Rejected', note: 'Client went with an in-house team.' } ] },
];

/* ---------------- Proposals ---------------- */
MV.proposals = [
  { id: 'PR-088', leadId: 'L-1033', company: 'Healwell Pharmaceuticals', title: 'CME Video Series – Asthma & COPD (6 episodes)', value: 650000, sent: '2026-11-14', validTill: '2026-12-14', status: 'Negotiating', owner: 2, version: 2 },
  { id: 'PR-087', leadId: 'L-1031', company: 'KidneyCare Foundation', title: 'World Kidney Day Campaign – Hero film + 4 cut-downs', value: 210000, sent: '2026-11-12', validTill: '2026-12-12', status: 'Sent', owner: 3, version: 1 },
  { id: 'PR-086', leadId: 'L-1030', company: 'Lifeline Diagnostics', title: 'Preventive Health Month – Explainer + 5 Reels', value: 165000, sent: '2026-11-08', validTill: '2026-12-08', status: 'Sent', owner: 2, version: 1 },
  { id: 'PR-085', leadId: 'L-1028', company: 'OrthoPlus Hospital', title: 'Total Knee Replacement – 3D Surgical Animation', value: 420000, sent: '2026-10-24', validTill: '2026-11-23', status: 'Accepted', owner: 2, version: 1 },
  { id: 'PR-084', leadId: 'L-1027', company: 'CardioCare Clinics', title: 'Know Your Heart – 5 Patient Education Videos', value: 235000, sent: '2026-10-20', validTill: '2026-11-19', status: 'Accepted', owner: 3, version: 2 },
  { id: 'PR-083', leadId: 'L-1025', company: 'Medisure Labs', title: 'Corporate Film – 3 minutes', value: 300000, sent: '2026-10-12', validTill: '2026-11-11', status: 'Accepted', owner: 2, version: 1 },
  { id: 'PR-082', leadId: null, company: 'Glow Aesthetics', title: 'Aesthetic Procedures – 6 Reels', value: 90000, sent: '2026-10-05', validTill: '2026-11-04', status: 'Rejected', owner: 3, version: 1 },
  { id: 'PR-081', leadId: null, company: 'Arogya Wellness Centre', title: 'Clinic Introduction Film', value: 120000, sent: '2026-09-10', validTill: '2026-10-10', status: 'Expired', owner: 3, version: 1 },
];

/* ---------------- Projects ---------------- */
MV.projects = [
  { id: 'PRJ-031', leadId: 'L-1028', client: 'OrthoPlus Hospital', title: 'Total Knee Replacement – 3D Surgical Animation', type: '3D Surgical Animation', pm: 4, team: [6, 8, 10], stage: 1, start: '2026-10-27', due: '2026-12-20', value: 420000, health: 'On track', theme: 5, deliverables: '1 × 3-min 3D animation · English + Hindi VO' },
  { id: 'PRJ-030', leadId: 'L-1027', client: 'CardioCare Clinics', title: 'Know Your Heart – Patient Education Series', type: 'Patient Education', pm: 5, team: [6, 7, 9], stage: 2, start: '2026-10-22', due: '2026-12-10', value: 235000, health: 'At risk', theme: 0, deliverables: '5 × 90-sec 2D videos · English + Hindi' },
  { id: 'PRJ-029', leadId: 'L-1025', client: 'Medisure Labs', title: 'Medisure Labs – Corporate Film', type: 'Corporate Film', pm: 4, team: [6, 7], stage: 3, start: '2026-10-15', due: '2026-12-05', value: 300000, health: 'On track', theme: 6, deliverables: '1 × 3-min film + 30-sec cut-down' },
  { id: 'PRJ-028', leadId: null, client: 'Arka Hospitals', title: 'Robotic Surgery Awareness Film', type: '3D + Live Action', pm: 5, team: [7, 8, 9], stage: 4, start: '2026-09-28', due: '2026-11-28', value: 380000, health: 'On track', theme: 7, deliverables: '1 × 2-min film + 3 social cuts' },
  { id: 'PRJ-027', leadId: null, client: 'Novacure Pharma', title: 'Hypertension MoA – Doctor Detailing Video', type: 'MoA Animation', pm: 4, team: [6, 8], stage: 3, start: '2026-09-20', due: '2026-11-22', value: 275000, health: 'Delayed', theme: 1, deliverables: '1 × 2.5-min MoA · iPad detailing format' },
  { id: 'PRJ-026', leadId: null, client: 'Shree Sai Hospital', title: 'Hospital Walkthrough & Facility Film', type: 'Corporate Film', pm: 5, team: [7, 9], stage: 5, start: '2026-09-01', due: '2026-11-15', value: 190000, health: 'On track', theme: 3, deliverables: '1 × 2-min facility film' },
  { id: 'PRJ-025', leadId: null, client: 'Healwell Pharmaceuticals', title: 'COPD Patient Awareness – 3 Reels', type: 'Social Media Reels', pm: 4, team: [9, 10], stage: 6, start: '2026-08-18', due: '2026-10-30', value: 145000, health: 'On track', theme: 8, deliverables: '3 × 30-sec vertical reels' },
  { id: 'PRJ-024', leadId: null, client: 'Lifeline Diagnostics', title: 'Thyroid Test – Patient Explainer', type: 'Patient Education', pm: 5, team: [6, 7], stage: 6, start: '2026-08-05', due: '2026-10-10', value: 98000, health: 'On track', theme: 6, deliverables: '1 × 75-sec 2D explainer' },
];

/* ---------------- Invoices ---------------- */
MV.invoices = [
  { id: 'INV-2026-061', projectId: 'PRJ-025', client: 'Healwell Pharmaceuticals', kind: 'Final (50%)', amount: 72500, raised: '2026-11-02', due: '2026-12-02', status: 'Pending' },
  { id: 'INV-2026-060', projectId: 'PRJ-024', client: 'Lifeline Diagnostics', kind: 'Final (50%)', amount: 49000, raised: '2026-10-14', due: '2026-11-13', status: 'Overdue' },
  { id: 'INV-2026-059', projectId: 'PRJ-031', client: 'OrthoPlus Hospital', kind: 'Advance (50%)', amount: 210000, raised: '2026-10-27', due: '2026-11-03', status: 'Paid', paidOn: '2026-11-01' },
  { id: 'INV-2026-058', projectId: 'PRJ-030', client: 'CardioCare Clinics', kind: 'Advance (50%)', amount: 117500, raised: '2026-10-22', due: '2026-10-29', status: 'Paid', paidOn: '2026-10-28' },
  { id: 'INV-2026-057', projectId: 'PRJ-029', client: 'Medisure Labs', kind: 'Advance (50%)', amount: 150000, raised: '2026-10-15', due: '2026-10-22', status: 'Paid', paidOn: '2026-10-20' },
  { id: 'INV-2026-056', projectId: 'PRJ-028', client: 'Arka Hospitals', kind: 'Advance (50%)', amount: 190000, raised: '2026-09-28', due: '2026-10-05', status: 'Paid', paidOn: '2026-10-03' },
  { id: 'INV-2026-055', projectId: 'PRJ-027', client: 'Novacure Pharma', kind: 'Advance (50%)', amount: 137500, raised: '2026-09-20', due: '2026-09-27', status: 'Paid', paidOn: '2026-09-26' },
  { id: 'INV-2026-054', projectId: 'PRJ-026', client: 'Shree Sai Hospital', kind: 'Advance (50%)', amount: 95000, raised: '2026-09-01', due: '2026-09-08', status: 'Paid', paidOn: '2026-09-05' },
  { id: 'INV-2026-050', projectId: 'PRJ-025', client: 'Healwell Pharmaceuticals', kind: 'Advance (50%)', amount: 72500, raised: '2026-08-18', due: '2026-08-25', status: 'Paid', paidOn: '2026-08-22' },
  { id: 'INV-2026-049', projectId: 'PRJ-024', client: 'Lifeline Diagnostics', kind: 'Advance (50%)', amount: 49000, raised: '2026-08-05', due: '2026-08-12', status: 'Paid', paidOn: '2026-08-11' },
];

/* Monthly invoiced amount (₹) – for dashboard chart */
MV.revenue = [
  { m: 'Jun', v: 420000 },
  { m: 'Jul', v: 580000 },
  { m: 'Aug', v: 612000 },
  { m: 'Sep', v: 742000 },
  { m: 'Oct', v: 961500 },
  { m: 'Nov', v: 692500 },
];

/* ---------------- Clients (converted customers) ---------------- */
MV.clients = [
  { name: 'OrthoPlus Hospital', type: 'Hospital', city: 'New Delhi', contact: 'Dr. Rajeev Khanna', email: 'rajeev.khanna@orthoplus.in', since: '2026-10-24', projects: 1, ltv: 420000, status: 'Active', color: 'bg-emerald-600' },
  { name: 'CardioCare Clinics', type: 'Clinic chain', city: 'Lucknow', contact: 'Dr. Farhan Qureshi', email: 'farhan@cardiocare.in', since: '2026-10-20', projects: 1, ltv: 235000, status: 'Active', color: 'bg-rose-500' },
  { name: 'Medisure Labs', type: 'Diagnostics', city: 'Noida', contact: 'Ms. Shalini Gupta', email: 'shalini.gupta@medisurelabs.in', since: '2026-10-12', projects: 1, ltv: 300000, status: 'Active', color: 'bg-slate-700' },
  { name: 'Arka Hospitals', type: 'Hospital', city: 'Bengaluru', contact: 'Dr. Prakash Rao', email: 'prakash.rao@arkahospitals.in', since: '2026-03-14', projects: 3, ltv: 905000, status: 'Active', color: 'bg-sky-600' },
  { name: 'Novacure Pharma', type: 'Pharma', city: 'Hyderabad', contact: 'Mr. Ravi Teja', email: 'ravi.teja@novacure.com', since: '2025-11-02', projects: 4, ltv: 1240000, status: 'Active', color: 'bg-violet-600' },
  { name: 'Shree Sai Hospital', type: 'Hospital', city: 'Nashik', contact: 'Dr. Mahesh Patil', email: 'mahesh.patil@shreesaihospital.in', since: '2026-08-25', projects: 1, ltv: 190000, status: 'Active', color: 'bg-amber-500' },
  { name: 'Healwell Pharmaceuticals', type: 'Pharma', city: 'Mumbai', contact: 'Dr. Neha Joshi', email: 'neha.joshi@healwellpharma.com', since: '2025-06-18', projects: 5, ltv: 1385000, status: 'Active', color: 'bg-lime-600' },
  { name: 'Lifeline Diagnostics', type: 'Diagnostics', city: 'New Delhi', contact: 'Ms. Pooja Malhotra', email: 'pooja.m@lifelinediagnostics.in', since: '2026-07-30', projects: 1, ltv: 98000, status: 'Active', color: 'bg-cyan-600' },
  { name: 'Glow Aesthetics', type: 'Clinic', city: 'Pune', contact: 'Dr. Tanya Bhatia', email: 'tanya@glowaesthetics.in', since: '2025-02-11', projects: 2, ltv: 155000, status: 'Inactive', color: 'bg-pink-500' },
];

/* ---------------- Activity feed ---------------- */
MV.activity = [
  { who: 'client', name: 'Ritu Agarwal', org: 'Zenova Pharma', text: 'watched demo <b>GLP-1 MoA Teaser v2</b> (3rd view)', time: '25 min ago', icon: 'eye', tone: 'blue', href: 'lead-detail.html?id=L-1039' },
  { who: 8, text: 'uploaded <b>Smart Insulin Pen – 3D Demo v1</b> for BioAxis Devices', time: '1 hr ago', icon: 'upload', tone: 'violet', href: 'demos.html' },
  { who: 4, text: 'moved <b>PRJ-031 OrthoPlus</b> to <b>Editorial work</b>', time: '3 hrs ago', icon: 'arrow-right-left', tone: 'brand', href: 'project-detail.html?id=PRJ-031' },
  { who: 'client', name: 'Dr. Farhan Qureshi', org: 'CardioCare', text: 'left 3 comments on <b>Script v2 – Episode 1</b>', time: '5 hrs ago', icon: 'message-square', tone: 'amber', href: 'project-detail.html?id=PRJ-030' },
  { who: 2, text: 'sent proposal <b>PR-088 v2</b> to Healwell Pharmaceuticals', time: 'Yesterday', icon: 'send', tone: 'amber', href: 'proposals.html' },
  { who: 'system', text: 'New inquiry from <b>Sunrise Multispeciality Hospital</b> via website form', time: 'Yesterday', icon: 'inbox', tone: 'blue', href: 'lead-detail.html?id=L-1046' },
  { who: 'system', text: 'Invoice <b>INV-2026-060</b> (Lifeline Diagnostics) is 11 days overdue', time: '2 days ago', icon: 'triangle-alert', tone: 'red', href: 'invoices.html' },
  { who: 'client', name: 'Dr. Prakash Rao', org: 'Arka Hospitals', text: 'opened the review link for <b>Robotic Surgery Film – Digital v1</b>', time: '2 days ago', icon: 'link', tone: 'green', href: 'project-detail.html?id=PRJ-028' },
];

/* ---------------- Notifications (topbar) ---------------- */
MV.notifications = [
  { text: '<b>Zenova Pharma</b> viewed GLP-1 demo v2', time: '25m', icon: 'eye', tone: 'blue', unread: true },
  { text: 'Demo <b>D-219</b> is due today', time: '1h', icon: 'clock', tone: 'amber', unread: true },
  { text: '<b>Dr. Farhan Qureshi</b> requested changes on Script v2', time: '5h', icon: 'message-square', tone: 'orange', unread: true },
  { text: '<b>PRJ-027</b> crossed its due date', time: '2d', icon: 'triangle-alert', tone: 'red', unread: false },
  { text: 'Invoice <b>INV-2026-059</b> marked as paid', time: '3w', icon: 'badge-check', tone: 'green', unread: false },
];

/* ---------------- Lookups ---------------- */
MV.lead = (id) => MV.leads.find((l) => l.id === id);
MV.project = (id) => MV.projects.find((p) => p.id === id);
MV.demo = (id) => MV.demos.find((d) => d.id === id);
MV.proposal = (id) => MV.proposals.find((p) => p.id === id);
MV.member = (id) => MV.team.find((t) => t.id === id);
