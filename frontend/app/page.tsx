export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-4">
        🚀 Freelance Marketplace
      </h1>

      <p className="text-lg mb-8">
        Find talented freelancers and exciting projects
      </p>

      <div className="flex gap-4">
        <a
          href="/projects"
          className="border rounded-lg px-6 py-3 hover:bg-white hover:text-black"
        >
          Browse Projects
        </a>

        <a
          href="/post-project"
          className="border rounded-lg px-6 py-3 hover:bg-white hover:text-black"
        >
          Post Project
        </a>
      </div>
    </main>
  );
}