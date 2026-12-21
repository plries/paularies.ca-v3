import type { Metadata } from "next";
import Link from "next/link";
import { NOT_FOUND_CONST } from "./(site)/const";

export const metadata: Metadata = {
  title: "404",
  description: "this page doesn't exist.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-2rem)] flex-col items-start justify-center gap-2">
      <h1>{NOT_FOUND_CONST.TITLE}</h1>
      <p>{NOT_FOUND_CONST.DESCRIPTION}</p>
      <Link href="/" className="underline opacity-75 hover:opacity-100">
        {NOT_FOUND_CONST.HOME}
      </Link>
    </main>
  );
}
