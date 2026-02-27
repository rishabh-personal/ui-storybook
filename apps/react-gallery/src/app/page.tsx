import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-foreground">
          Component Storyboard
        </h1>
        <p className="text-muted-foreground mb-8">
          Figma → Next.js components, documented with Storybook.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="http://localhost:6006"
            target="_blank"
            className="block p-6 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
          >
            <h2 className="font-semibold text-lg mb-1">Storybook →</h2>
            <p className="text-sm text-muted-foreground">
              Interactive component docs with all variants and states.
            </p>
          </Link>

          <Link
            href="/components"
            className="block p-6 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
          >
            <h2 className="font-semibold text-lg mb-1">Component Gallery →</h2>
            <p className="text-sm text-muted-foreground">
              Quick visual overview of all components.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
