import type { Member, MemberGroup } from "./types";

/**
 * Team groupings, in display order.
 */
export const memberGroups: MemberGroup[] = [
  {
    id: "faculty",
    title: "Faculty advisor",
    description: "Guiding the cell and connecting it with the college and IIC.",
  },
  {
    id: "advisory",
    title: "Advisory board",
  },
  {
    id: "core",
    title: "Core team",
    description: "2026–27",
  },
];

/**
 * Core team for 2026–27. Faculty and advisory board titles are as printed on
 * raghuenggcollege.com (/iic and /our-leaders).
 *
 * To add a real member:
 *  1. Put their photo in `apps/web/public/images/members/`. Keep the set
 *     consistent: portrait 4:5, at least 800×1000px, head and shoulders,
 *     face roughly centred, plain or uncluttered background. The site tints
 *     portraits violet (full colour on hover), so lighting needn't match.
 *  2. Replace an entry below with their name, role and
 *     `image: { src: "/images/members/name.jpg", alt: "Portrait of Name" }`.
 *  3. Optionally add `socials`, e.g.
 *     `[{ platform: "linkedin", label: "LinkedIn", url: "https://..." }]`.
 *     LinkedIn shows as a button on the photo.
 *  4. Remove `placeholder: true`.
 */
export const members: Member[] = [
  {
    id: "kiran-kumar",
    name: "Dr. G. Kiran Kumar",
    role: "Faculty Advisor",
    group: "faculty",
    bio: "HOD, Physics, and Convener of the college's Institution's Innovation Council.",
    image: { src: "/images/members/kiran-kumar.jpg", alt: "Portrait of Dr. G. Kiran Kumar" },
  },

  {
    id: "raghu-kalidindi",
    name: "Raghu Kalidindi",
    role: "Chairman, Raghu Educational Society",
    group: "advisory",
    image: { src: "/images/members/raghu-kalidindi.jpg", alt: "Portrait of Raghu Kalidindi" },
  },
  {
    id: "rama-devi-kalidindi",
    name: "Rama Devi Kalidindi",
    role: "Secretary, Raghu Educational Society",
    group: "advisory",
    image: { src: "/images/members/rama-devi-kalidindi.jpg", alt: "Portrait of Rama Devi Kalidindi" },
  },
  {
    id: "rahul-kalidindi",
    name: "Rahul Kalidindi",
    role: "Vice-Chairman, Raghu Educational Society",
    group: "advisory",
    image: { src: "/images/members/rahul-kalidindi.jpg", alt: "Portrait of Rahul Kalidindi" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/rahulkalidindi/" }],
  },

  {
    id: "sai-pawan",
    name: "Sai Pawan",
    role: "President",
    group: "core",
    bio: "Leading the ecosystem, enabling ideas and creating opportunities for every aspiring entrepreneur at REC.",
    image: { src: "/images/members/sai-pawan.jpg", alt: "Portrait of Sai Pawan" },
  },
  {
    id: "shazia-sadaf",
    name: "Shazia Sadaf",
    role: "Vice President",
    group: "core",
    bio: "Turning ideas into initiatives so every student finds the right platform to grow.",
    image: { src: "/images/members/shazia-sadaf.jpg", alt: "Portrait of Shazia Sadaf" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/shazia-sadaf-83837933a/" }],
  },

  {
    id: "uthara-jampana",
    name: "Uthara Jampana",
    role: "Events & Public Relations Lead",
    group: "core",
    bio: "Creating experiences and connections that bring the REC entrepreneurial community together.",
    image: { src: "/images/members/uthara-jampana.jpg", alt: "Portrait of Uthara Jampana" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/uthara-jampana-80932838b/" }],
  },
  {
    id: "manohar",
    name: "Manohar",
    role: "Growth & Initiatives Lead",
    group: "core",
    bio: "Connecting people, ideas and initiatives, and driving the reach of our programs.",
    image: { src: "/images/members/manohar.jpg", alt: "Portrait of Manohar" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/sai-manohar-pulavarthi-230061325/" }],
  },
  {
    id: "samuel",
    name: "Samuel",
    role: "Research & Insights Lead",
    group: "core",
    bio: "Helping students understand startups, schemes and the entrepreneurial ecosystem.",
    image: { src: "/images/members/samuel.jpg", alt: "Portrait of Samuel" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/thota-samuel-19a59538a/" }],
  },
  {
    id: "rahul-patnaik",
    name: "Rahul Patnaik",
    role: "Technology & Web Lead",
    group: "core",
    bio: "Building the digital infrastructure that keeps E-Cell REC connected and accessible.",
    image: { src: "/images/members/rahul-patnaik.jpg", alt: "Portrait of Rahul Patnaik" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/rahul-patnaik-potnuru-02974b31b/" }],
  },
  {
    id: "bavana-sruthi",
    name: "Bavana Sruthi",
    role: "Web Experience & Design Lead",
    group: "core",
    bio: "Shaping how students experience E-Cell online through thoughtful, usable design.",
    image: { src: "/images/members/bavana-sruthi.jpg", alt: "Portrait of Bavana Sruthi" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/bavana-sruthi/" }],
  },
  {
    id: "sashank-rambarki",
    name: "Sashank Rambarki",
    role: "Creative Design Lead",
    group: "core",
    bio: "Turning ideas and stories into visuals that make the E-Cell REC brand stand out.",
    image: { src: "/images/members/sashank-rambarki.jpg", alt: "Portrait of Sashank Rambarki" },
  },
  {
    id: "abishai",
    name: "Abishai",
    role: "Motion & Visual Media Lead",
    group: "core",
    bio: "Bringing our biggest moments to life through motion, animation and storytelling.",
    image: { src: "/images/members/abishai.jpg", alt: "Portrait of Abishai" },
    socials: [{ platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/abishai-yelleti/" }],
  },
];
