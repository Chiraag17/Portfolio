import fs from "node:fs";
import path from "node:path";

const CANDIDATES = ["portrait.webp", "portrait.jpg", "portrait.jpeg", "portrait.png"] as const;

export type PortraitStatus =
  | { available: true; src: `/${string}` }
  | { available: false; src: null };

export function getPortraitStatus(): PortraitStatus {
  const publicDir = path.join(process.cwd(), "public");
  for (const filename of CANDIDATES) {
    try {
      if (fs.existsSync(path.join(publicDir, filename))) {
        return { available: true, src: `/${filename}` };
      }
    } catch {
      return { available: false, src: null };
    }
  }
  return { available: false, src: null };
}
