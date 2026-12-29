import Link from "next/link";
export default function NotFound() {
  return <section className="page"><h1>Looks like you’ve wandered into the wrong universe.</h1><Link className="btn solid" href="/">Back to home</Link></section>;
}
