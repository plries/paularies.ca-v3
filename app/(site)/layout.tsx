import { Footer, Nav } from "../components";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 md:grid md:grid-cols-4">
      <Nav />

      <main className="flex flex-col gap-10 pt-6 pb-24 transition-[filter] duration-400 ease-in-out md:col-span-3 md:pt-10">
        {children}

        <Footer />
      </main>
    </div>
  );
}
