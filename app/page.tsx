// This file has intentional issues to test build config overrides
// - Unused variable (TypeScript strict)
// - Apostrophe in text (ESLint next/core-web-vitals)

export default function Home() {
  // Intentional: unused variable to trigger noUnusedLocals
  const unusedVar = "This is unused";

  return (
    <main>
      <h1>Complex Next.js Test</h1>
      {/* Intentional: unescaped apostrophe triggers ESLint */}
      <p>This app's purpose is to test build config overrides.</p>
      <p>It should only build with proper build args set.</p>
    </main>
  );
}
