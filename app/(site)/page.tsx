import { INDEX_CONST } from "./const";

export default function Home() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-medium">{INDEX_CONST.TITLE}</h1>

        <ul>
          {INDEX_CONST.LINKS.map((link) => (
            <li key={link.url}>
              <a href={link.url}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
