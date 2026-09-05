import Link from "next/link";

export function SkipToContent() {
  return (
    <Link
      href="#main-content"
      className="skip-link focus-visible:outline-none"
    >
      Lewati ke konten utama
    </Link>
  );
}
