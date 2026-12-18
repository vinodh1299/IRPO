import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "IRPO, International Rights Protection Organization";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard("Protecting rights. Promoting justice.");
}
