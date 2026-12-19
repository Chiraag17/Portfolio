import fs from "node:fs";
import path from "node:path";

export type ResumeStatus =
  | { available: true; href: "/resume.pdf" }
  | { available: false; href: null };

export function getResumeStatus(): ResumeStatus {
  const resumePath = path.join(process.cwd(), "public", "resume.pdf");
  try {
    if (fs.existsSync(resumePath)) {
      return { available: true, href: "/resume.pdf" };
    }
  } catch {
    return { available: false, href: null };
  }
  return { available: false, href: null };
}
