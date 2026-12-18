import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Report a human rights violation to IRPO";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard("Report a human rights violation");
}
