// The old multi-page site is now one page. Keep its links working.
const moved = {
  "/about": "/#about",
  "/contact": "/#contact",
  "/experience": "/#experience",
  "/skills": "/#skills",
  "/technical": "/#work",
  "/projects": "/#work",
  "/projects/ecommerce-dbms": "/#work",
  "/projects/sales-warehouse": "/#work",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
