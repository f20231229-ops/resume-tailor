import { SKILLS } from "./skills";

// Make text safe to put inside a regular expression ("c++" has special characters)
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");

// A skill must stand alone: not part of a longer word.
// (?<!...) = "not preceded by", (?!...) = "not followed by".
// So "java" does not match inside "javascript", and "c" does not match "c++".
const BEFORE = "(?<![A-Za-z0-9+#.])";
const AFTER = "(?![A-Za-z0-9+#])";

/** findSkills: which known skills appear in this text? Returns skill names. */
export function findSkills(text: string): string[] {
  const found: string[] = [];
  for (const skill of SKILLS) {
    const anyCase = skill.aliases.some((a) =>
      new RegExp(BEFORE + escape(a) + AFTER, "i").test(text)    // "i" = ignore case
    );
    const exactCase = (skill.caseSensitive ?? []).some((a) =>
      new RegExp(BEFORE + escape(a) + AFTER).test(text)         // no "i" = exact capitals
    );
    if (anyCase || exactCase) found.push(skill.name);
  }
  return found;
}

export type MatchResult = {
  score: number;       // 0-100: % of the job's skills found in the resume
  matched: string[];   // job wants it, resume has it
  missing: string[];   // job wants it, resume does not show it
  jobSkills: string[];
};

/** matchResume: compare the job's skills with the resume's skills. */
export function matchResume(resume: string, job: string): MatchResult {
  const jobSkills = findSkills(job);
  const resumeSkills = new Set(findSkills(resume));
  const matched = jobSkills.filter((s) => resumeSkills.has(s));
  const missing = jobSkills.filter((s) => !resumeSkills.has(s));
  const score = jobSkills.length === 0 ? 0 : Math.round((matched.length / jobSkills.length) * 100);
  return { score, matched, missing, jobSkills };
}
