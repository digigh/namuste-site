import { ImageResponse } from "next/og";
import { OgImageContent, ogImageSize } from "@/lib/ogImage";

export const alt = "Namuste — AI Voice & Chat Assistants for Customer Conversations";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(<OgImageContent />, { ...size });
}
