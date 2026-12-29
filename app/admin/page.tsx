"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { order, sections } from "@/lib/content";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = url && key ? createClient(url, key) : null;

type Row = Record<string, any>;
type Tab = { table: string; fields: string[]; status?: string[] };
const tabs: Record<string, Tab> = {
  "Teks beranda": { table: "site_settings", fields: ["tagline", "headline", "bio", "button"] },
  "Link sosmed": { table: "social_links", fields: ["platform", "external_url", "display_order", "is_active"] },
  Donasi: { table: "donation_platforms", fields: ["name", "description", "icon", "external_url", "display_order", "is_active"] },
  Produk: { table: "products", fields: ["name", "description", "price", "cover_image", "purchase_url", "status"], status: ["coming_soon", "preorder", "available", "sold_out", "archived"] },
  Portfolio: { table: "portfolio_projects", fields: ["title", "category", "description", "cover_image", "external_url", "status"], status: ["draft", "published"] },
  Aktivitas: { table: "activities", fields: ["title", "description", "activity_date", "cover_image", "external_url", "status"], status: ["draft", "published"] },
  "Tata letak": { table: "site_settings", fields: [] },
  About: { table: "profiles", fields: ["display_name", "biography"] },
};
const labels: Row = { tagline: "Label kecil", headline: "Judul utama (apit kata dengan *bintang* agar miring)", title: "Judul", bio: "Deskripsi singkat", button: "Teks tombol", platform: "Platform", external_url: "Link (https://)", purchase_url: "Link beli (https://)", icon: "Ikon platform", display_order: "Urutan", is_active: "Tampilkan", name: "Nama", description: "Deskripsi", price: "Harga (Rp)", cover_image: "Gambar", status: "Status", category: "Kategori", activity_date: "Tanggal", display_name: "Nama", biography: "Biografi" };

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("Teks beranda");
  const [rows, setRows] = useState<Row[]>([]);
  const [edit, setEdit] = useState<Row | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const t = tabs[tab];
  const home = t.table === "site_settings";

  async function check() {
    const { data } = await db!.auth.getUser();
    if (!data.user) return;
    const { data: a } = await db!.from("admin_profiles").select("id").eq("id", data.user.id).maybeSingle();
    if (a) setOk(true);
    else { setMsg("Akun ini bukan admin."); await db!.auth.signOut(); }
  }
  async function load() {
    const { data, error } = await db!.from(t.table).select("*");
    if (error) return setMsg(error.message);
    if (home) setEdit(data.find((r) => r.setting_key === "home")?.setting_value ?? {});
    else { setRows(data); setEdit(null); }
  }
  useEffect(() => { if (db) check(); }, []);
  useEffect(() => { if (ok) { setMsg(""); setEdit(null); setRows([]); load(); } }, [ok, tab]);

  if (!db) return <section className="page"><p>Database belum dikonfigurasi. Isi environment variable di Vercel, lalu redeploy.</p></section>;

  if (!ok) return (
    <section className="page admin">
      <h1>Login admin</h1>
      <form onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const { error } = await db.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
        if (error) setMsg("Email atau password salah."); else check();
      }}>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="btn solid">Masuk</button>
      </form>
      <p role="status">{msg}</p>
    </section>
  );

  async function upload(field: string, file?: File) {
    if (!file) return;
    if (file.size > 5e6) return setMsg("Gambar maksimal 5 MB.");
    setBusy(true);
    const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
    const { error } = await db!.storage.from("media").upload(path, file);
    setBusy(false);
    if (error) return setMsg(error.message);
    setEdit((v) => ({ ...v, [field]: db!.storage.from("media").getPublicUrl(path).data.publicUrl }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const v = edit!;
    const bad = ["external_url", "purchase_url"].some((k) => v[k] && !String(v[k]).startsWith("https://"));
    if (bad) return setMsg("Link harus diawali https://");
    let res;
    if (home) res = await db!.from(t.table).upsert({ setting_key: "home", setting_value: v }, { onConflict: "setting_key" });
    else {
      const data: Row = { id: v.id ?? crypto.randomUUID() };
      for (const f of t.fields) data[f] = v[f] === "" ? null : v[f];
      if (t.status) data.status = v.status ?? t.status[0];
      if (t.fields.includes("is_active")) { data.is_active = v.is_active ?? true; data.display_order = Number(v.display_order) || 0; }
      data.slug = v.slug ?? data.id;
      if (!["products", "portfolio_projects", "activities", "profiles"].includes(t.table)) delete data.slug;
      res = await db!.from(t.table).upsert(data);
    }
    if (res.error) return setMsg(res.error.message);
    await load();
    setMsg("Tersimpan. Website diperbarui dalam sekitar 1 menit.");
  }

  function move(i: number, step: number) {
    const ids = order(edit?.order);
    [ids[i], ids[i + step]] = [ids[i + step], ids[i]];
    setEdit({ ...edit, order: ids });
    setMsg("Ketuk Simpan untuk menerapkan urutan.");
  }

  async function remove(id: string) {
    if (!window.confirm("Hapus data ini?")) return;
    const { error } = await db!.from(t.table).delete().eq("id", id);
    if (error) setMsg(error.message); else load();
  }

  return (
    <section className="page admin">
      <h1>Dashboard</h1>
      <div className="tabs">
        {Object.keys(tabs).map((n) => <button key={n} aria-pressed={n === tab} onClick={() => setTab(n)}>{n}</button>)}
        <button onClick={async () => { await db.auth.signOut(); setOk(false); }}>Keluar</button>
      </div>
      <p role="status">{msg}</p>
      {!home && !edit && <button className="btn solid" onClick={() => setEdit({})}>Tambah {tab.toLowerCase()}</button>}
      {!home && !edit && <ul>{rows.map((r) => (
        <li key={r.id}>
          <h2>{r.name ?? r.title ?? r.platform ?? r.display_name}</h2>
          <div className="tabs"><button onClick={() => setEdit(r)}>Ubah</button><button onClick={() => remove(r.id)}>Hapus</button></div>
        </li>
      ))}</ul>}
      {edit && (
        <form onSubmit={save}>
          {tab === "Tata letak" && order(edit.order).map((id, i, all) => (
            <div key={id} className="order">
              <span>{sections[id].title}</span>
              <button type="button" aria-label={`Naikkan ${sections[id].title}`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" aria-label={`Turunkan ${sections[id].title}`} disabled={i === all.length - 1} onClick={() => move(i, 1)}>↓</button>
            </div>
          ))}
          {t.fields.map((f) => (
            <label key={f}>{labels[f]}
              {f === "status" ? (
                <select value={edit[f] ?? t.status![0]} onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}>{t.status!.map((s) => <option key={s}>{s}</option>)}</select>
              ) : f === "is_active" ? (
                <input type="checkbox" checked={edit[f] ?? true} onChange={(e) => setEdit({ ...edit, [f]: e.target.checked })} />
              ) : f === "cover_image" || f === "icon" ? (
                <>
                  {edit[f] && <img src={edit[f]} alt="Pratinjau" />}
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => upload(f, e.target.files?.[0])} />
                </>
              ) : ["description", "bio", "biography"].includes(f) ? (
                <textarea rows={4} value={edit[f] ?? ""} onChange={(e) => setEdit({ ...edit, [f]: e.target.value })} />
              ) : (
                <input type={f === "price" || f === "display_order" ? "number" : f === "activity_date" ? "date" : "text"} min={0}
                  required={["name", "title", "platform", "display_name"].includes(f) && !home || (f === "external_url" && "is_active" in Object.fromEntries(t.fields.map((x) => [x, 1])))}
                  value={edit[f] ?? ""} onChange={(e) => setEdit({ ...edit, [f]: e.target.value })} />
              )}
            </label>
          ))}
          <button className="btn solid" disabled={busy}>{busy ? "Mengunggah…" : "Simpan"}</button>
          {!home && <button type="button" className="btn" onClick={() => setEdit(null)}>Batal</button>}
        </form>
      )}
    </section>
  );
}
