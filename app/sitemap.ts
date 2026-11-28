import type { MetadataRoute } from "next";
import { readPublicBlogs } from "./api/admin/blogs/store";
import { employerCountries } from "./_lib/data/employerCountries";
import { readPublicDemands } from "./api/admin/demands/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://shivatravelconsultant.in";

  // lastModified is only set where we know the real edit date (blog posts,
  // demands). Stamping every page with "today" on each build teaches Google
  // to ignore the field.
  const img = (path: string) => `${baseUrl}/${encodeURIComponent(path)}`;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        img("shiva-manpower-overseas-jobs-hero.webp"),
        img("founder.webp"),
        img("licensed-overseas-recruitment-punjab.webp"),
        img("award-trophy-shiva-manpower.png"),
      ],
    },
    {
      url: `${baseUrl}/about-us`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("founder.webp"), img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("carousel 4.webp"), img("shiva-manpower-support-team.webp")],
    },
    {
      url: `${baseUrl}/success-stories`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("success.webp")],
    },
    {
      url: `${baseUrl}/contactus`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/jalandhar`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/kapurthala`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/hoshiarpur`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/phagwara`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/nawanshahr`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/current-demands`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/jobs/uae`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("UAE.jpg")],
    },
    {
      url: `${baseUrl}/jobs/saudi-arabia`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("saudi-arabia-jobs-shiva-manpower.webp")],
    },
    {
      url: `${baseUrl}/jobs/qatar`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("saudi-arabia-jobs-indian-workers.jpg")],
    },
    {
      url: `${baseUrl}/jobs/poland`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("poland-jobs-shiva-manpower.webp")],
    },
    {
      url: `${baseUrl}/jobs/romania`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("romania-jobs-shiva-manpower.webp")],
    },
    {
      url: `${baseUrl}/jobs/europe`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("factory-worker-jobs-dubai-uae.jpg")],
    },
    {
      url: `${baseUrl}/jobs/usa`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img("usa-h2b-jobs-indian-workers.webp"), img("usa-h2b-visa-services-nakodar.webp")],
    },
    {
      url: `${baseUrl}/nakodar`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/punjab`,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [img("shiva-manpower-nakodar-office-punjab.webp"), img("founder.webp")],
    },
    {
      url: `${baseUrl}/visa/schengen`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/romania`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("romania-jobs-shiva-manpower.webp")],
    },
    {
      url: `${baseUrl}/visa/poland`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/uae`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/croatia`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/saudi-arabia`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/qatar`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/kuwait`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/bahrain`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/visa/usa-h2b`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img("usa-h2b-jobs-indian-workers.webp"), img("usa-h2b-visa-services-nakodar.webp")],
    },
    {
      url: `${baseUrl}/employers`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [img("factory-worker-jobs-dubai-uae.jpg"), img("shiva-manpower-nakodar-office-punjab.webp")],
    },
    {
      url: `${baseUrl}/job-seekers`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img("shiva-manpower-overseas-jobs-hero.webp")],
    },
    {
      url: `${baseUrl}/salary-calculator`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/e-migrate`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("passport-documents-nakodar-office.webp")],
    },
    {
      url: `${baseUrl}/services/document-attestation`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("passport-documents-nakodar-office.webp")],
    },
    {
      url: `${baseUrl}/services/gamca-medical`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/passport-assistance`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("passport-documents-nakodar-office.webp")],
    },
    {
      url: `${baseUrl}/services/embassy-coordination`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/pre-departure-briefing`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [img("carousel 2.webp")],
    },
    {
      url: `${baseUrl}/services/h2b-visa-processing`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img("usa-h2b-jobs-indian-workers.webp"), img("usa-h2b-visa-services-nakodar.webp")],
    },
    {
      url: `${baseUrl}/guides`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/guides/how-to-verify-licensed-ra-agency`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/guides/work-visa-comparison`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/guides/gamca-medical-test`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const blogs = await readPublicBlogs();
  const blogPages: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    ...(blog.image ? { images: [blog.image.startsWith("http") ? blog.image : `${baseUrl}${blog.image.startsWith("/") ? "" : "/"}${blog.image}`] } : {}),
  }));

  const employerPages: MetadataRoute.Sitemap = employerCountries.map((c) => ({
    url: `${baseUrl}/employers/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const demands = await readPublicDemands();
  const demandPages: MetadataRoute.Sitemap = demands.map((d) => ({
    url: `${baseUrl}/current-demands/${d.id}`,
    lastModified: new Date(d.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
    ...(d.poster ? { images: [d.poster.startsWith("http") ? d.poster : `${baseUrl}${d.poster.startsWith("/") ? "" : "/"}${d.poster}`] } : {}),
  }));

  return [...staticPages, ...employerPages, ...blogPages, ...demandPages];
}
