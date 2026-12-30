"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { order, sections } from "@/lib/content";
import { convertImageToWebp } from "@/lib/convertToWebp";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = url && key ? createClient(url, key) : null;

type Row = Record<string, any>;
type TabConfig = { table: string; fields: string[]; status?: string[]; isSettings?: boolean };

const TABS: Record<string, TabConfig> = {
  Overview: { table: "", fields: [] },
  "Hero & Settings": {
    table: "site_settings",
    isSettings: true,
    fields: ["tagline", "headline", "bio", "button", "hero_bg", "hero_character", "contact_email", "footer_statement"],
  },
  Character: {
    table: "profiles",
    fields: ["display_name", "title_role", "personality", "short_bio", "biography", "character_image_url"],
  },
  Gallery: {
    table: "gallery_items",
    fields: ["title", "category", "description", "image_url", "alt_text", "display_order", "status"],
    status: ["published", "draft"],
  },
  Portfolio: {
    table: "portfolio_projects",
    fields: ["title", "category", "description", "cover_image", "external_url", "display_order", "status"],
    status: ["draft", "published"],
  },
  Activities: {
    table: "activities",
    fields: ["title", "description", "activity_date", "cover_image", "external_url", "display_order", "status"],
    status: ["draft", "published"],
  },
  Merchandise: {
    table: "products",
    fields: ["name", "category", "description", "price", "cover_image", "purchase_url", "display_order", "status"],
    status: ["coming_soon", "preorder", "available", "sold_out", "archived"],
  },
  Support: {
    table: "donation_platforms",
    fields: ["name", "description", "icon", "external_url", "display_order", "is_active"],
  },
  "Social Links": {
    table: "social_links",
    fields: ["platform", "username", "external_url", "display_order", "is_active"],
  },
  "Section Order": { table: "site_settings", isSettings: true, fields: [] },
};

const LABELS: Record<string, string> = {
  tagline: "Eyebrow Tagline",
  headline: "Hero Headline (wrap word in *asterisks* for italic accent)",
  bio: "Hero Supporting Description",
  button: "Primary CTA Text",
  hero_bg: "Hero Background Image URL",
  hero_character: "Hero Character Image URL",
  contact_email: "Contact Email",
  footer_statement: "Footer Statement",
  display_name: "Character Name",
  title_role: "Title / Role",
  personality: "Personality Traits",
  short_bio: "Short Tagline",
  biography: "Full Biography",
  character_image_url: "Portrait Image",
  title: "Title",
  name: "Name",
  category: "Category",
  description: "Description",
  image_url: "Artwork Image",
  alt_text: "Image Alt Text",
  cover_image: "Cover Image",
  icon: "Platform Icon",
  external_url: "External URL (https://)",
  purchase_url: "Purchase URL (https://)",
  price: "Price (IDR)",
  activity_date: "Event Date",
  display_order: "Display Order",
  status: "Status",
  is_active: "Active / Visible",
  platform: "Platform Name",
  username: "Handle / Username",
};

const IMAGE_FIELDS = new Set(["cover_image", "icon", "image_url", "character_image_url", "hero_bg", "hero_character"]);

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("Overview");
  const [rows, setRows] = useState<Row[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [edit, setEdit] = useState<Row | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const cfg = TABS[tab];
  const isSettings = Boolean(cfg.isSettings);

  async function checkAuth() {
    if (!db) return;
    const { data } = await db.auth.getUser();
    if (!data.user) return;
    const { data: admin } = await db.from("admin_profiles").select("id").eq("id", data.user.id).maybeSingle();
    if (admin) setOk(true);
    else {
      setMsg("This account does not have admin privileges.");
      await db.auth.signOut();
    }
  }

  async function loadOverview() {
    if (!db) return;
    const tables = ["portfolio_projects", "gallery_items", "products", "activities", "social_links", "donation_platforms"];
    const results = await Promise.all(tables.map((t) => db.from(t).select("id", { count: "exact", head: true })));
    const nextCounts: Record<string, number> = {};
    tables.forEach((t, i) => {
      nextCounts[t] = results[i].count ?? 0;
    });
    setCounts(nextCounts);
  }

  async function loadTab() {
    if (!db) return;
    if (tab === "Overview") return loadOverview();
    const { data, error } = await db.from(cfg.table).select("*");
    if (error) return setMsg(error.message);
    if (isSettings) {
      setEdit(data.find((r) => r.setting_key === "home")?.setting_value ?? {});
    } else {
      const sorted = [...data].sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));
      setRows(sorted);
      setEdit(null);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (ok) {
      setMsg("");
      setEdit(null);
      setRows([]);
      loadTab();
    }
  }, [ok, tab]);

  if (!db) {
    return (
      <section className="admin-shell">
        <div className="ornamental-card admin-box">
          <h1>Admin Archive</h1>
          <p>
            Database is not configured in this environment. Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in Vercel environment variables, then redeploy.
          </p>
        </div>
      </section>
    );
  }

  if (!ok) {
    return (
      <section className="admin-shell">
        <div className="ornamental-card admin-box">
          <span className="meta">◆ Restricted Archive ◆</span>
          <h1>Admin Login</h1>
          <form
            className="admin-form"
            onSubmit={async (e) => {
              e.preventDefault();
              setMsg("");
              const f = new FormData(e.currentTarget);
              const { error } = await db.auth.signInWithPassword({
                email: String(f.get("email")),
                password: String(f.get("password")),
              });
              if (error) setMsg("Invalid email or password.");
              else checkAuth();
            }}
          >
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Password
              <input name="password" type="password" required autoComplete="current-password" />
            </label>
            <button type="submit" className="btn-rpg solid">
              Sign In
            </button>
          </form>
          {msg && <p role="status" className="admin-status">{msg}</p>}
        </div>
      </section>
    );
  }

  async function uploadFile(field: string, file?: File) {
    if (!file || !db) return;
    const allowed = ["image/png", "image/jpeg", "image/webp"];
    if (!allowed.includes(file.type)) return setMsg("Only PNG, JPEG, or WebP images are allowed.");
    if (file.size > 5 * 1024 * 1024) return setMsg("Maximum image size is 5 MB.");
    setBusy(true);
    setMsg("Optimizing to WebP & uploading…");
    let webpFile: File;
    try {
      webpFile = await convertImageToWebp(file, { quality: 0.84, maxDimension: 1920 });
    } catch (err) {
      setBusy(false);
      return setMsg(err instanceof Error ? err.message : "Failed to convert image to WebP.");
    }
    const path = `${crypto.randomUUID()}.webp`;
    const { error } = await db.storage.from("media").upload(path, webpFile, {
      contentType: "image/webp",
    });
    setBusy(false);
    if (error) return setMsg(error.message);
    const publicUrl = db.storage.from("media").getPublicUrl(path).data.publicUrl;
    setEdit((prev) => ({ ...prev, [field]: publicUrl }));
    const savedKb = (webpFile.size / 1024).toFixed(1);
    setMsg(`Image uploaded as WebP (${savedKb} KB). Click Save to apply.`);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!db || !edit) return;
    const urlInvalid = ["external_url", "purchase_url"].some(
      (k) => edit[k] && !String(edit[k]).startsWith("https://")
    );
    if (urlInvalid) return setMsg("External URLs must start with https://");

    let res;
    if (isSettings) {
      res = await db
        .from(cfg.table)
        .upsert({ setting_key: "home", setting_value: edit }, { onConflict: "setting_key" });
    } else {
      const payload: Row = { id: edit.id ?? crypto.randomUUID() };
      for (const f of cfg.fields) payload[f] = edit[f] === "" ? null : edit[f];
      if (cfg.status) payload.status = edit.status ?? cfg.status[0];
      if (cfg.fields.includes("is_active")) payload.is_active = edit.is_active ?? true;
      if (cfg.fields.includes("display_order")) payload.display_order = Number(edit.display_order) || 0;
      if (["products", "portfolio_projects", "activities", "profiles"].includes(cfg.table)) {
        payload.slug = edit.slug ?? payload.id;
      }
      res = await db.from(cfg.table).upsert(payload);
    }

    if (res.error) return setMsg(res.error.message);
    await loadTab();
    setMsg("Saved successfully. Live website refreshes automatically within ~1 minute.");
  }

  function moveSection(idx: number, delta: number) {
    const ids = order(edit?.order);
    const target = idx + delta;
    if (target < 0 || target >= ids.length) return;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    setEdit({ ...edit, order: ids });
    setMsg("Click Save to persist section order.");
  }

  async function remove(id: string) {
    if (!db || !window.confirm("Delete this record permanently?")) return;
    const { error } = await db.from(cfg.table).delete().eq("id", id);
    if (error) setMsg(error.message);
    else {
      setMsg("Record deleted.");
      loadTab();
    }
  }

  return (
    <section className="admin-shell">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <span className="meta">◆ Sion Seoryu V4.0 ◆</span>
            <h1>Admin Archive Dashboard</h1>
          </div>
          <button
            type="button"
            className="btn-rpg ghost sm"
            onClick={async () => {
              await db.auth.signOut();
              setOk(false);
            }}
          >
            Sign Out
          </button>
        </div>

        <nav className="admin-tabs" aria-label="Admin sections">
          {Object.keys(TABS).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === tab}
              className={`filter-pill ${name === tab ? "is-active" : ""}`}
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </nav>

        {msg && <p role="status" className="admin-status">{msg}</p>}

        {tab === "Overview" && (
          <div className="admin-kpi-grid">
            {[
              { label: "Portfolio Projects", value: counts.portfolio_projects ?? 0 },
              { label: "Gallery Artworks", value: counts.gallery_items ?? 0 },
              { label: "Merchandise Items", value: counts.products ?? 0 },
              { label: "Activities", value: counts.activities ?? 0 },
              { label: "Support Platforms", value: counts.donation_platforms ?? 0 },
              { label: "Social Links", value: counts.social_links ?? 0 },
            ].map((kpi) => (
              <div key={kpi.label} className="ornamental-card admin-kpi">
                <span className="meta">{kpi.label}</span>
                <strong>{kpi.value}</strong>
              </div>
            ))}
          </div>
        )}

        {tab !== "Overview" && !isSettings && !edit && (
          <div className="admin-list-wrap">
            <button type="button" className="btn-rpg solid sm" onClick={() => setEdit({})}>
              + Add {tab}
            </button>
            <div className="admin-list">
              {rows.length === 0 && <p className="meta">No records found yet.</p>}
              {rows.map((r) => (
                <div key={r.id} className="ornamental-card admin-row">
                  <div>
                    <h3>{r.name ?? r.title ?? r.platform ?? r.display_name}</h3>
                    <span className="meta">
                      {r.status ? `${r.status} · ` : ""}
                      {r.category ? `${r.category} · ` : ""}
                      Order: {r.display_order ?? 0}
                    </span>
                  </div>
                  <div className="admin-row-actions">
                    <button type="button" className="btn-rpg ghost sm" onClick={() => setEdit(r)}>
                      Edit
                    </button>
                    <button type="button" className="btn-rpg ghost sm" onClick={() => remove(r.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab !== "Overview" && edit && (
          <form onSubmit={save} className="ornamental-card admin-form">
            {tab === "Section Order" &&
              order(edit.order).map((id, i, all) => (
                <div key={id} className="admin-order-row">
                  <span>{sections[id].fullTitle}</span>
                  <div>
                    <button
                      type="button"
                      disabled={i === 0}
                      onClick={() => moveSection(i, -1)}
                      aria-label={`Move ${sections[id].fullTitle} up`}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={i === all.length - 1}
                      onClick={() => moveSection(i, 1)}
                      aria-label={`Move ${sections[id].fullTitle} down`}
                    >
                      ↓
                    </button>
                  </div>
                </div>
              ))}

            {cfg.fields.map((f) => (
              <label key={f}>
                <span>{LABELS[f] ?? f}</span>
                {f === "status" ? (
                  <select
                    value={edit[f] ?? cfg.status![0]}
                    onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}
                  >
                    {cfg.status!.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                ) : f === "is_active" ? (
                  <input
                    type="checkbox"
                    checked={edit[f] ?? true}
                    onChange={(e) => setEdit({ ...edit, [f]: e.target.checked })}
                  />
                ) : IMAGE_FIELDS.has(f) ? (
                  <div className="admin-img-field">
                    {edit[f] && <img src={edit[f]} alt="Preview" />}
                    <input
                      type="text"
                      placeholder="/images/... or https://..."
                      value={edit[f] ?? ""}
                      onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}
                    />
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => uploadFile(f, e.target.files?.[0])}
                    />
                  </div>
                ) : ["description", "bio", "biography", "short_bio"].includes(f) ? (
                  <textarea
                    rows={4}
                    value={edit[f] ?? ""}
                    onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}
                  />
                ) : (
                  <input
                    type={
                      f === "price" || f === "display_order"
                        ? "number"
                        : f === "activity_date"
                        ? "date"
                        : "text"
                    }
                    min={0}
                    value={edit[f] ?? ""}
                    onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}
                  />
                )}
              </label>
            ))}

            <div className="admin-form-actions">
              <button type="submit" className="btn-rpg solid" disabled={busy}>
                {busy ? "Uploading…" : "Save Changes"}
              </button>
              {!isSettings && (
                <button type="button" className="btn-rpg ghost" onClick={() => setEdit(null)}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
