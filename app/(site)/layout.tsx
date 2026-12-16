import { Nav } from "./components";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <Nav />

      <div className="col-span-full col-start-1 md:col-span-3">{children}</div>
    </div>
  );
}
