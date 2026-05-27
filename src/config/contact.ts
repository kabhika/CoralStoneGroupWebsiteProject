// CoralStone Contact Configuration
// Update these values and the site will reflect them everywhere

export const CONTACT = {
  companyName: "CoralStone Services Group",
  location: "Sydney, New South Wales, Australia",
  phone: "+61 4XX XXX XXX", // ← Update with your real number
  email: "hello@coralstonegroup.com.au",
  emailForward: "abhishek.sinha@coralstonegroup.com.au",
  hours: "Mon–Fri, 8am–6pm AEST",
  year: "2025",
  
  // Calendar integration - set this to your Microsoft Bookings URL
  // Create one at: https://outlook.office365.com/bookings
  calendarUrl: "#contact", // ← Replace with your Bookings URL, e.g. "https://outlook.office365.com/owa/calendar/CoralStone@coralstonegroup.com.au/bookings/"
  
  // Supabase config (for video uploads)
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
} as const;
