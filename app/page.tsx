import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <div>
        <h1>Welcome to Sion’s little universe.</h1>
        <p>A personal space for creativity, stories, projects, and everything I love to share.</p>
        <div className="actions">
          <Link className="btn solid" href="/portfolio">Explore portfolio</Link>
          <Link className="btn" href="/support">Support Sion</Link>
        </div>
        <Link href="/connect">Find Sion on social media</Link>
      </div>
      <div className="window">
        <Image src="/images/sion-full.png" alt="Sion, chibi, rompi cokelat" width={1230} height={1300} priority sizes="(max-width: 768px) 90vw, 480px" />
      </div>
    </section>
  );
}
