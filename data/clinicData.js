export const clinicInfo = {
  name: "PhysioCare Rehab",
  tagline: "Restore Movement. Relieve Pain. Reclaim Your Life.",
  description:
    "A modern physiotherapy and rehabilitation center dedicated to evidence-based pain relief, post-surgery recovery, and personalized physical therapy.",
  phone: "+91 XXXXX XXXXX",
  email: "care@physiocareclinic.in",
  address: "2nd Floor, Wellness Plaza, Gomti Nagar, Lucknow, UP 226010",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 2:00 PM (By Appointment)" },
  ],
  stats: [
    { label: "Years of Excellence", value: "12+" },
    { label: "Patients Recovered", value: "5,000+" },
    { label: "Certified Specialists", value: "8" },
    { label: "Recovery Success Rate", value: "96%" },
  ],
};

export const services = [
  {
    id: "orthopedic-rehab",
    title: "Orthopedic Physiotherapy",
    shortDesc:
      "Targeted treatment for joint pain, arthritis, fractures, and musculoskeletal stiffness.",
    fullDesc:
      "Our orthopedic rehabilitation program focuses on restoring joint mobility, reducing inflammation, and rebuilding muscular support after fractures, ligament tears, or chronic joint degeneration.",
    methods: [
      "Joint Mobilization",
      "Strengthening Protocols",
      "Posture Correction",
    ],
  },
  {
    id: "sports-injury",
    title: "Sports Injury Rehabilitation",
    shortDesc:
      "Fast, safe return-to-sport recovery programs for sprains, ACL tears, and muscle strains.",
    fullDesc:
      "Designed for athletes and active individuals, this program combines biomechanical assessment, agility drills, and progressive load training to prevent re-injury and boost performance.",
    methods: [
      "Kinesio Taping",
      "Eccentric Loading",
      "Agility & Balance Training",
    ],
  },
  {
    id: "spine-pain",
    title: "Back & Neck Pain Therapy",
    shortDesc:
      "Non-surgical relief for sciatica, slip disc, cervical spondylosis, and posture-related pain.",
    fullDesc:
      "We address the root cause of spinal discomfort through decompression techniques, core stabilization, and ergonomic guidance so you can work and move pain-free.",
    methods: ["McKenzie Method", "Core Stabilization", "Ergonomic Counseling"],
  },
  {
    id: "neuro-rehab",
    title: "Neurological Rehabilitation",
    shortDesc:
      "Specialized motor recovery for stroke, Parkinson's disease, and nerve injuries.",
    fullDesc:
      "Evidence-based neuro-rehabilitation aimed at improving balance, coordination, gait patterns, and daily functional independence through repetitive task-specific training.",
    methods: [
      "Gait Training",
      "Balance & Vestibular Therapy",
      "Motor Re-learning",
    ],
  },
  {
    id: "post-surgery",
    title: "Post-Surgical Rehabilitation",
    shortDesc:
      "Structured recovery following knee replacement, hip surgery, or spinal procedures.",
    fullDesc:
      "Step-by-step post-operative care that controls swelling, prevents scar tissue stiffness, and safely restores full range of motion and muscle strength.",
    methods: [
      "Range of Motion Drills",
      "Cryotherapy & Electrotherapy",
      "Progressive Gait Rehab",
    ],
  },
  {
    id: "manual-therapy",
    title: "Manual & Electrotherapy",
    shortDesc:
      "Hands-on myofascial release combined with modern ultrasound and TENS modalities.",
    fullDesc:
      "Precision hands-on soft tissue manipulation paired with clinical electrotherapy modalities to accelerate tissue healing and provide rapid pain relief.",
    methods: ["Myofascial Release", "Dry Needling", "Ultrasound & IFT Therapy"],
  },
];

export const treatmentApproaches = [
  {
    title: "1-on-1 Assessment",
    description:
      "Detailed biomechanical and posture evaluation before starting any therapy.",
  },
  {
    title: "Manual Therapy",
    description:
      "Hands-on joint mobilization and soft-tissue release to restore movement.",
  },
  {
    title: "Advanced Electrotherapy",
    description:
      "Modern IFT, Ultrasound, and TENS equipment for targeted pain management.",
  },
  {
    title: "Personalized Exercise Plan",
    description:
      "Custom home and clinic exercise routines to prevent pain from returning.",
  },
];

export const experts = [
  {
    id: "dr-arjun-mehta",
    name: "Dr. Arjun Mehta",
    qualification: "MPT (Orthopedics), BPT",
    specialty: "Spine & Joint Rehabilitation",
    experience: "12+ Years Experience",
    bio: "Specializes in non-surgical spine care, post-joint replacement rehab, and chronic musculoskeletal pain management.",
    image: "/imgs/doctor-1.jpg",
  },
  {
    id: "dr-priya-sharma",
    name: "Dr. Priya Sharma",
    qualification: "MPT (Sports Medicine), Certified Dry Needling",
    specialty: "Sports Injury & Biomechanics",
    experience: "9+ Years Experience",
    bio: "Former sports team physiotherapist helping athletes recover from ACL injuries, rotator cuff tears, and muscle strains.",
    image: "/imgs/doctor-2.jpg",
  },
  {
    id: "dr-rohan-verma",
    name: "Dr. Rohan Verma",
    qualification: "MPT (Neurology), BPT",
    specialty: "Neuro & Geriatric Mobility Rehab",
    experience: "8+ Years Experience",
    bio: "Dedicated to stroke recovery, balance disorders, and improving mobility and independence in senior patients.",
    image: "/imgs/doctor-3.jpg",
  },
];

export const facilities = [
  {
    title: "Modern Electrotherapy Suite",
    description:
      "Equipped with clinical-grade Ultrasound, IFT, TENS, and laser therapy units.",
  },
  {
    title: "Functional Rehab Gym",
    description:
      "Dedicated space with resistance stations, balance boards, and mobility tracks.",
  },
  {
    title: "Private Consultation Rooms",
    description:
      "Comfortable, hygienic, and private treatment cubicles for 1-on-1 patient care.",
  },
  {
    title: "Gait & Posture Analysis Zone",
    description:
      "Specialized assessment area to evaluate walking patterns and spinal alignment.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Vikram Singh",
    condition: "Lower Back & Sciatica Recovery",
    rating: 5,
    review:
      "I struggled with severe sciatica pain for months. Within 4 weeks of targeted therapy with Dr. Arjun, I am completely pain-free and back to my daily routine.",
  },
  {
    id: 2,
    name: "Ananya Gupta",
    condition: "ACL Post-Surgery Rehab",
    rating: 5,
    review:
      "The structured recovery plan and personal attention here are unmatched. Dr. Priya guided every milestone of my knee rehab with patience and clarity.",
  },
  {
    id: 3,
    name: "Rajesh Khanna",
    condition: "Frozen Shoulder Treatment",
    rating: 5,
    review:
      "Clean facility, punctual appointments, and doctors who actually listen. My shoulder mobility improved dramatically in just a few sessions.",
  },
];

export const whyChooseUs = [
  "100% Personalized 1-on-1 treatment sessions with certified physiotherapists",
  "Root-cause diagnosis instead of temporary pain-masking shortcuts",
  "Modern, hygienic rehabilitation equipment and private treatment rooms",
  "Transparent recovery timelines and guided home-exercise support",
];
