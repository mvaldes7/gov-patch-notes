import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page">
      <h1>Page not found</h1>
      <p className="lede">That page does not exist. Try the list of series.</p>
      <p>
        <Link className="btn-link" href="/">
          Back to all series
        </Link>
      </p>
    </main>
  );
}
