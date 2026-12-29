import { notFound, redirect } from "next/navigation";
import { sections } from "@/lib/content";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  redirect(`/#${section}`);
}
