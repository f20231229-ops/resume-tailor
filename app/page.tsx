  // app/page.tsx: the home page (the "/" URL)
  // In the App Router, the file's location decides the URL:
  // app/page.tsx -> "/", app/pricing/page.tsx -> "/pricing"

  export default function Home() {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <h1 className="text-3xl font-bold">Resume Tailor</h1>
        <p className="mt-2 text-gray-600">
          Paste your resume and a job description. See which skills are missing
          and get honest suggestions to improve your bullets.
        </p>
      </main>
    );
  }
