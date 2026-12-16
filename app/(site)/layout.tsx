import { Nav } from "../components";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="relative h-full">
        <Nav />
      </div>

      <div className="col-span-full col-start-1 flex flex-col gap-10 pb-24 md:col-span-3">
        {children}
      </div>
    </div>
  );
}
