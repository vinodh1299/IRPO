import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Become a member of IRPO";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard("Become a member of IRPO");
}
