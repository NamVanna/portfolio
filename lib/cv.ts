import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";

/** Resolved at build/render time on the server: is the CV PDF present in /public? */
export function getCv() {
  const available = existsSync(path.join(process.cwd(), "public", profile.cvPath));
  return { href: profile.cvPath, available };
}
