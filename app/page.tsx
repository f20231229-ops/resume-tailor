
"use client"; // this page reacts to typing, so it runs in the browser

import { useState } from "react";
import { matchResume, type MatchResult } from "@/lib/match";

export default function Home() {
  // useState = a value React remembers and re-draws the page when it changes
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold">Resume Tailor</h1>
      <p className="mt-2 text-gray-600">
        Paste your resume and a job description. See which skills match and which are missing.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="font-semibold">Your resume</span>
          <textarea
            className="mt-1 h-64 w-full rounded border p-2 text-sm"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste your resume text here"
          />
        </label>
        <label className="block">
          <span className="font-semibold">Job description</span>
          <textarea
            className="mt-1 h-64 w-full rounded border p-2 text-sm"
            value={job}
            onChange={(e) => setJob(e.target.value)}
            placeholder="Paste the job description here"
          />
        </label>
      </div>

      <button
        className="mt-4 rounded bg-blue-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
        disabled={!resume.trim() || !job.trim()}
        onClick={() => setResult(matchResume(resume, job))}
      >
        Check match
      </button>

      {result && (
        <section className="mt-6 rounded border p-4" aria-live="polite">
          {result.jobSkills.length === 0 ? (
            <p>No known skills found in the job description.</p>
          ) : (
            <>
              <p className="text-2xl font-bold">Keyword match: {result.score}%</p>
              <p className="text-sm text-gray-600">
                {result.matched.length} of {result.jobSkills.length} skills from the job appear in your resume.
              </p>
              <h2 className="mt-4 font-semibold text-green-700">Matched</h2>
              <p>{result.matched.join(", ") || "None"}</p>
              <h2 className="mt-4 font-semibold text-red-700">Missing</h2>
              <p>{result.missing.join(", ") || "None. Great match!"}</p>
              <p className="mt-4 text-xs text-gray-500">
                Only add a missing skill if you genuinely have it.
              </p>
            </>
          )}
        </section>
      )}
    </main>
  );
}
