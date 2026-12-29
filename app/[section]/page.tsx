import Image from "next/image";
import { notFound } from "next/navigation";
import { list, sections } from "@/lib/content";

export const revalidate = 60;
type Props = { params: Promise<{ section: string }> };
const find = (s: string) => (Object.hasOwn(sections, s) ? sections[s as keyof typeof sections] : undefined);

export async function generateMetadata({ params }: Props) {
  return { title: find((await params).section)?.title };
}

export default async function Page({ params }: Props) {
  const { section } = await params;
  const s = find(section);
  if (!s) notFound();
  const { items, note } = await list(s.table);
  return (
    <section className="page">
      <h1>{s.title}</h1>
      {section === "about" && (
        <div className="window small"><Image src="/images/sion-portrait.jpg" alt="Potret Sion" width={1000} height={1096} /></div>
      )}
      {items.length === 0 && <p>{note ?? "Belum ada konten yang diterbitkan."}</p>}
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.cover_image?.startsWith("https://") && <img className="thumb" src={i.cover_image} alt="" loading="lazy" />}
            <h2>{i.title ?? i.name ?? i.display_name ?? i.platform}</h2>
            <p>{i.description ?? i.biography}</p>
            {i.price != null && <p>Rp {Number(i.price).toLocaleString("id-ID")}</p>}
            {(i.external_url ?? i.purchase_url)?.startsWith("https://") && (
              <a href={(i.external_url ?? i.purchase_url)!} rel="noopener noreferrer" target="_blank">Buka tautan</a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
