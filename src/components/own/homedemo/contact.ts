// Single source for the contact details used across the /homedemo page.
// Values match MobileVisitUs.tsx and the LocalBusiness JSON-LD in app/layout.tsx.

export const FOUNDED_YEAR = 2002;
export const LICENCE_SHORT = "RA B-1794";
export const LICENCE_FULL = "B-1794/PUN/PER/100/5/10094/2022";
export const LICENCE_VALID_TO = "June 2027";
export const VERIFY_GUIDE_URL = "/guides/how-to-verify-licensed-ra-agency";

// Same figures the About, Employers and Current Demands pages use.
export const WORKERS_PLACED = "5,000";
export const COUNTRIES_COUNT = "12";

export const SERVED_TOWNS = [
  { label: "Jalandhar", href: "/jalandhar" },
  { label: "Kapurthala", href: "/kapurthala" },
  { label: "Phagwara", href: "/phagwara" },
  { label: "Hoshiarpur", href: "/hoshiarpur" },
  { label: "Nawanshahr", href: "/nawanshahr" },
];

export const ADDRESS_LINE1 = "Golden Avenue, Near Sukhjeet Hospital";
export const ADDRESS_LINE2 = "Jalandhar Road, Nakodar, Punjab 144040";
export const ADDRESS_FULL = `${ADDRESS_LINE1}, ${ADDRESS_LINE2}`;
export const HOURS = "Mon – Sat · 9:00 AM – 6:30 PM";

export const PHONE_CALL = "+91 98148-20432";
export const PHONE_CALL_TEL = "+919814820432";
export const EMAIL = "info@shivatravelconsultant.in";

export const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  ADDRESS_FULL + ", India"
)}`;

// One WhatsApp number, one button label, everywhere on the page.
const WA_NUMBER = "919815358832";
export const WA_LABEL = "WhatsApp us";
export function waLink(message = "Hi, I want to work abroad. My trade is: ") {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Google Business Profile — keep in step with the real listing (and app/layout.tsx JSON-LD).
export const RATING = "4.7";
export const REVIEW_COUNT = 43;
export const GOOGLE_REVIEWS_URL = "https://search.google.com/local/reviews?placeid=ChIJIa69vfppGjkRSnLUI6whCvM";
export const GOOGLE_WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJIa69vfppGjkRSnLUI6whCvM";

export const INSTAGRAM_URL = "https://www.instagram.com/shiva.travels.consultants/";
export const YOUTUBE_URL = "https://www.youtube.com/@ShivaTravelNakodar";

export function yearsInBusiness() {
  return new Date().getFullYear() - FOUNDED_YEAR;
}
