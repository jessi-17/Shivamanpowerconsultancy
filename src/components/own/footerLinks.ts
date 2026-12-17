import { waLink } from "@/lib/whatsapp";

// Link lists shared by Footer and the /homedemo CompactFooter.

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Best in Punjab", href: "/punjab" },
  { label: "Guides", href: "/guides" },
  { label: "Visa Services", href: "/services" },
  { label: "For Employers", href: "/employers" },
  { label: "For Job Seekers", href: "/job-seekers" },
  { label: "Salary Calculator", href: "/salary-calculator" },
  { label: "Current Demands", href: "/current-demands" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contactus" },
];

export const visaServices = [
  { label: "Schengen Visa", href: "/visa/schengen" },
  { label: "Romania Visa", href: "/visa/romania" },
  { label: "Poland Visa", href: "/visa/poland" },
  { label: "UAE / Dubai Visa", href: "/visa/uae" },
  { label: "Croatia Visa", href: "/visa/croatia" },
  { label: "Saudi Arabia Visa", href: "/visa/saudi-arabia" },
  { label: "Qatar Visa", href: "/visa/qatar" },
  { label: "Kuwait Visa", href: "/visa/kuwait" },
  { label: "Bahrain Visa", href: "/visa/bahrain" },
];

export const immigrationServices = [
  { label: "Immigration Office Nakodar", href: "/nakodar" },
  { label: "Verify an RA Licence", href: "/guides/how-to-verify-licensed-ra-agency" },
  { label: "E-Migrate Guidance", href: "/services/e-migrate" },
  { label: "Document Attestation Guide", href: "/services/document-attestation" },
  { label: "GAMCA Medical Guide", href: "/services/gamca-medical" },
  { label: "Passport Guidance", href: "/services/passport-assistance" },
  { label: "Embassy Guidance", href: "/services/embassy-coordination" },
  { label: "Pre-Departure Briefing", href: "/services/pre-departure-briefing" },
];

export const workPermits = [
  { label: "UAE Work Permit", href: "/visa/uae" },
  { label: "Saudi Arabia Work Permit", href: "/visa/saudi-arabia" },
  { label: "Qatar Work Permit", href: "/visa/qatar" },
  { label: "Poland Work Permit", href: "/visa/poland" },
  { label: "Romania Work Permit", href: "/visa/romania" },
  { label: "Croatia Work Permit", href: "/visa/croatia" },
  { label: "Kuwait Work Permit", href: "/visa/kuwait" },
  { label: "Bahrain Work Permit", href: "/visa/bahrain" },
  { label: "Europe Work Permit", href: "/visa/schengen" },
];

export const destinations = [
  { label: "Jobs in UAE", href: "/jobs/uae" },
  { label: "Jobs in Saudi Arabia", href: "/jobs/saudi-arabia" },
  { label: "Jobs in Qatar", href: "/jobs/qatar" },
  { label: "Jobs in Europe", href: "/jobs/europe" },
  { label: "Jobs in Poland", href: "/jobs/poland" },
  { label: "Jobs in Romania", href: "/jobs/romania" },
];

export const serviceAreas = [
  { label: "All of Punjab (State)", href: "/punjab" },
  { label: "Nakodar Office (HQ)", href: "/nakodar" },
  { label: "Jalandhar", href: "/jalandhar" },
  { label: "Kapurthala", href: "/kapurthala" },
  { label: "Phagwara", href: "/phagwara" },
  { label: "Hoshiarpur", href: "/hoshiarpur" },
  { label: "Nawanshahr", href: "/nawanshahr" },
];

export const socials = [
  { icon: "mdi:facebook", href: "https://www.facebook.com/shivatravelnakodar/", label: "Facebook" },
  { icon: "mdi:instagram", href: "https://www.instagram.com/shiva.travels.consultants/", label: "Instagram" },
  { icon: "mdi:youtube", href: "https://www.youtube.com/@ShivaTravelNakodar", label: "YouTube" },
  { icon: "mdi:whatsapp", href: waLink("general"), label: "WhatsApp" },
];
