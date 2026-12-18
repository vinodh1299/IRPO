import {
  Megaphone, Scale, Venus, Baby, HardHat, Equal, Handshake, GraduationCap, Sprout, Eye, type LucideIcon,
} from "lucide-react";

export const activityIcon: Record<string, LucideIcon> = {
  "human-rights-awareness": Megaphone,
  "legal-awareness": Scale,
  "womens-rights": Venus,
  "child-rights": Baby,
  "labour-rights": HardHat,
  "against-discrimination": Equal,
  "social-justice": Handshake,
  "educational-awareness": GraduationCap,
  "community-development": Sprout,
  "violation-awareness": Eye,
};

export const activityImage: Record<string, string> = {
  "womens-rights": "/images/women-gathered.webp",
  "child-rights": "/images/children.webp",
  "educational-awareness": "/images/classroom.webp",
  "human-rights-awareness": "/images/march.webp",
  "community-development": "/images/community.webp",
};
