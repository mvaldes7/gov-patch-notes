import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">404</p>
          <h1>Page not found</h1>
          <p className="lede">That page does not exist. Try the list of series.</p>
          <div className="btn-row">
            <Link className="btn" href="/">
              Back to all series
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
