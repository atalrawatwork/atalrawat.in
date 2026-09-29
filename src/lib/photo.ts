import { existsSync } from "node:fs";
import path from "node:path";

/** Returns the public URL of the profile photo if one exists in /public (atal.jpg | .jpeg | .png | .webp). */
export function findPhoto(): string | null {
  for (const name of ["atal.jpg", "atal.jpeg", "atal.png", "atal.webp"]) {
    if (existsSync(path.join(process.cwd(), "public", name))) return `/${name}`;
  }
  return null;
}
