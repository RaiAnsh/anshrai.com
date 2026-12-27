"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: "18vh 24px", background: "#e6ebef", color: "#14202e", fontFamily: "Arial, sans-serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto" }}>
          <h1>This page did not load.</h1>
          <p>Try again. If it keeps happening, email anshr792@gmail.com{error?.digest ? ` and mention code ${error.digest}` : ""}.</p>
          <button
            onClick={reset}
            style={{ padding: "12px 22px", border: 0, borderRadius: 6, background: "#1d3fbb", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
