"use client";

export default function BackToTop() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button type="button" className="back-to-top" onClick={scrollUp} aria-label="Back to top">
      <span aria-hidden="true">↑</span> Back to Top
    </button>
  );
}
