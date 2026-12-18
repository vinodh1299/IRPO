import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "IRPO news and events";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard("News & events");
}
