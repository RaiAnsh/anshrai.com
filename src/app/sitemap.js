import { site } from "../data/profile";

export default function sitemap() {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/work/takeorders-risk-assessment`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
