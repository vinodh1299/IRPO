// PROTOTYPE DATA. Everything marked `sample` is placeholder content to be
// replaced with IRPO's real records. No figures here are real claims.

export const org = {
  short: "IRPO",
  name: "International Rights Protection Organization",
  regd: "381/2025",
  headline: ["Protecting Human Rights.", "Promoting Justice.", "Empowering Society."],
  founder: "Dr. K. Maregowda",
  address: "Head office address to be confirmed",
  phone: "+91 00000 00000",
  email: "contact@irpo.example",
  hours: "Monday to Saturday, 10:00 to 17:00",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/structure", label: "Structure" },
  { href: "/activities", label: "Activities" },
  { href: "/news", label: "News & Events" },
  { href: "/legal-support", label: "Legal Support" },
  { href: "/contact", label: "Contact" },
];

export type Level = "National" | "Zone" | "State" | "District" | "Constituency";

export const leaders: {
  id: string;
  name: string;
  designation: string;
  level: Level | "Founder" | "Other";
  place?: string;
  sample: boolean;
  bio: string;
}[] = [
  { id: "f1", name: "Dr. K. Maregowda", designation: "Founder", level: "Founder", sample: false, bio: "Founder of IRPO. Biography to be supplied by IRPO." },
  { id: "ch", name: "Sample Name", designation: "Chairman", level: "National", sample: true, bio: "Placeholder profile. Replace with the Chairman's approved biography." },
  { id: "n1", name: "Sample Name", designation: "National President", level: "National", sample: true, bio: "Placeholder profile. Replace with the office bearer's approved biography." },
  { id: "n2", name: "Sample Name", designation: "National Vice President", level: "National", sample: true, bio: "Placeholder profile." },
  { id: "n3", name: "Sample Name", designation: "National General Secretary", level: "National", sample: true, bio: "Placeholder profile." },
  { id: "o1", name: "Sample Name", designation: "National Treasurer", level: "Other", sample: true, bio: "Placeholder profile." },
  { id: "o2", name: "Sample Name", designation: "Legal Advisor", level: "Other", sample: true, bio: "Placeholder profile." },
  { id: "o3", name: "Sample Name", designation: "Media & Communications Secretary", level: "Other", sample: true, bio: "Placeholder profile." },
  { id: "z1", name: "Sample Name", designation: "Zonal President", level: "Zone", place: "South Zone", sample: true, bio: "Placeholder profile." },
  { id: "z2", name: "Sample Name", designation: "Zonal President", level: "Zone", place: "North Zone", sample: true, bio: "Placeholder profile." },
  { id: "s1", name: "Sample Name", designation: "State President", level: "State", place: "Karnataka", sample: true, bio: "Placeholder profile." },
  { id: "s2", name: "Sample Name", designation: "State President", level: "State", place: "Tamil Nadu", sample: true, bio: "Placeholder profile." },
  { id: "d1", name: "Sample Name", designation: "District President", level: "District", place: "Mandya", sample: true, bio: "Placeholder profile." },
  { id: "d2", name: "Sample Name", designation: "District President", level: "District", place: "Mysuru", sample: true, bio: "Placeholder profile." },
  { id: "c1", name: "Sample Name", designation: "Constituency President", level: "Constituency", place: "Maddur", sample: true, bio: "Placeholder profile." },
  { id: "c2", name: "Sample Name", designation: "Constituency President", level: "Constituency", place: "Srirangapatna", sample: true, bio: "Placeholder profile." },
];

export type Node = { name: string; level: Level; children?: Node[] };

export const structure: Node = {
  name: "National Committee",
  level: "National",
  children: [
    {
      name: "South Zone",
      level: "Zone",
      children: [
        {
          name: "Karnataka",
          level: "State",
          children: [
            { name: "Mandya", level: "District", children: [
              { name: "Maddur", level: "Constituency" },
              { name: "Malavalli", level: "Constituency" },
              { name: "Srirangapatna", level: "Constituency" },
              { name: "Melukote", level: "Constituency" },
            ] },
            { name: "Mysuru", level: "District", children: [
              { name: "Chamaraja", level: "Constituency" },
              { name: "Narasimharaja", level: "Constituency" },
              { name: "Hunsur", level: "Constituency" },
            ] },
            { name: "Bengaluru Urban", level: "District", children: [
              { name: "Jayanagar", level: "Constituency" },
              { name: "Malleshwaram", level: "Constituency" },
            ] },
            { name: "Hassan", level: "District" },
          ],
        },
        { name: "Tamil Nadu", level: "State", children: [
          { name: "Chennai", level: "District" },
          { name: "Coimbatore", level: "District" },
        ] },
        { name: "Kerala", level: "State", children: [{ name: "Thiruvananthapuram", level: "District" }] },
        { name: "Andhra Pradesh", level: "State" },
        { name: "Telangana", level: "State" },
      ],
    },
    { name: "North Zone", level: "Zone", children: [
      { name: "Delhi", level: "State" },
      { name: "Uttar Pradesh", level: "State" },
      { name: "Punjab", level: "State" },
    ] },
    { name: "East Zone", level: "Zone", children: [
      { name: "West Bengal", level: "State" },
      { name: "Odisha", level: "State" },
    ] },
    { name: "West Zone", level: "Zone", children: [
      { name: "Maharashtra", level: "State" },
      { name: "Gujarat", level: "State" },
      { name: "Goa", level: "State" },
    ] },
  ],
};

export const activities = [
  { slug: "human-rights-awareness", title: "Human Rights Awareness Programmes", line: "Sessions in villages, schools and wards on the rights every citizen holds." },
  { slug: "legal-awareness", title: "Legal Awareness Campaigns", line: "Plain-language guidance on laws, procedures and where to seek remedy." },
  { slug: "womens-rights", title: "Women's Rights Protection", line: "Support and referral for women facing violence, harassment or discrimination." },
  { slug: "child-rights", title: "Child Rights Protection", line: "Awareness on child labour, child marriage and the right to education." },
  { slug: "labour-rights", title: "Labour Rights Protection", line: "Wages, safe work and the dignity of every worker, organised or not." },
  { slug: "against-discrimination", title: "Protection Against Discrimination", line: "Standing against discrimination by caste, religion, gender or disability." },
  { slug: "social-justice", title: "Social Justice Initiatives", line: "Community action for equal access to public services and justice." },
  { slug: "educational-awareness", title: "Educational Awareness Programmes", line: "Rights education with schools, colleges and youth groups." },
  { slug: "community-development", title: "Community Development Activities", line: "Local work alongside committees in districts and constituencies." },
  { slug: "violation-awareness", title: "Human Rights Violation Awareness", line: "How to recognise a violation, document it and report it safely." },
];

export const events = [
  { id: "e1", date: "2026-12-10", type: "Awareness programme", title: "Human Rights Day awareness walk", place: "Mandya", sample: true },
  { id: "e2", date: "2026-11-29", type: "National meeting", title: "National committee meeting", place: "Bengaluru", sample: true },
  { id: "e3", date: "2026-11-14", type: "State meeting", title: "Karnataka state committee: quarterly review", place: "Mysuru", sample: true },
  { id: "e4", date: "2026-11-02", type: "Monthly meeting", title: "District monthly meeting", place: "Hassan", sample: true },
  { id: "e5", date: "2026-10-18", type: "Public event", title: "Legal awareness camp on labour rights", place: "Maddur", sample: true },
];

export const notices = [
  { id: "a1", date: "2026-12-12", title: "Circular: formation of new constituency committees", kind: "Circular", sample: true },
  { id: "a2", date: "2026-12-01", title: "Minutes of the National committee meeting, November", kind: "Minutes", sample: true },
  { id: "a3", date: "2026-11-20", title: "Press release: Human Rights Day programme announced", kind: "Press release", sample: true },
];

export const documents = [
  { id: "d1", type: "Minutes", title: "National committee meeting, November 2026", date: "2026-12-01" },
  { id: "d2", type: "Circular", title: "Formation of constituency committees", date: "2026-12-12" },
  { id: "d3", type: "Annual report", title: "Annual report 2025–26", date: "2026-09-30" },
  { id: "d4", type: "Press release", title: "Human Rights Day programme", date: "2026-11-20" },
  { id: "d5", type: "Fund utilisation", title: "Statement of fund utilisation 2025–26", date: "2026-09-30" },
];

export const membershipCategories = [
  { id: "general", name: "General Member", term: "Annual", note: "For any citizen who supports IRPO's aims.", docs: false },
  { id: "life", name: "Life Member", term: "One-time", note: "Lifelong membership. No renewal.", docs: false },
  { id: "volunteer", name: "Volunteer Member", term: "Annual", note: "For those who give time to programmes and campaigns.", docs: false },
  { id: "student", name: "Student Member", term: "Annual", note: "For students enrolled in a school, college or university.", docs: true },
  { id: "professional", name: "Professional Member", term: "Annual", note: "For lawyers, doctors, teachers, social workers and other professionals.", docs: true },
  { id: "organisation", name: "Organisation / Institutional", term: "Annual", note: "For NGOs, institutions and associations.", docs: true },
];

export const violationTypes = [
  "Police excess or custodial violence",
  "Violence or harassment against women",
  "Child rights (child labour, child marriage, abuse)",
  "Labour rights (wages, bonded labour, unsafe work)",
  "Caste or religious discrimination",
  "Denial of public services or entitlements",
  "Land, housing or eviction",
  "Other",
];

export const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const complaintStages = [
  "Received",
  "Triaged",
  "Assigned",
  "Under review",
  "Action taken / Referred",
  "Closed",
];

export function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
