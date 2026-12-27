import Link from "next/link";
import Header from "../components/site/Header";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap lost">
        <h1>This page is not on file.</h1>
        <p className="lead">The link may be old, or the page may have moved.</p>
        <div className="actions">
          <Link className="btn" href="/">Go to the homepage</Link>
        </div>
      </main>
    </>
  );
}
