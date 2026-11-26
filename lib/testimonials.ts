/**
 * Client testimonials shown in the Testimonials app (the Safari icon on iOS).
 *
 * Keep quotes short — 1 to 3 sentences reads best on a phone.
 * `link` is optional: their YouTube channel / Instagram / site, so visitors
 * can see the review is from a real person.
 */
export type Testimonial = {
  name: string
  role: string
  quote: string
  /** 1–5 */
  rating?: number
  link?: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rohan Malhotra",
    role: "Tech & Finance YouTuber (180K+ subs)",
    quote:
      "Sent over a messy 25-minute raw dump and got back a cut that held 62% retention, our best in six months. He spots exactly when a viewer might click off and fixes it before it happens.",
    rating: 5,
  },
  {
    name: "Ananya Nair",
    role: "Co-founder, Kora Botanics (Bengaluru)",
    quote:
      "An editor who doesn't need a 40-minute Loom explaining every Reel is a miracle. He turned our rough product shoots into scroll-stopping hooks. Three of our top ad creatives this quarter were his. Zero drama, always on time.",
    rating: 5,
  },
  {
    name: "Siddharth Verma",
    role: "Documentary & Essay Creator",
    quote:
      "Most editors panic when you ask for custom motion graphics instead of templates. Watching my script come alive with clean 3D explainers and sharp sound design leveled up my channel. Half the comments just asked who edited it.",
    rating: 5,
  },
  {
    name: "Kabir Deshmukh",
    role: "Founder, ScaleFrame Media (Mumbai)",
    quote:
      "After ten freelancers who ghosted or messed up basic audio sync, he was a breath of fresh air. Clean timelines, zero excuses, and no ego on feedback. Easily our go-to for high-stakes client retainers.",
    rating: 5,
  },
  {
    name: "Mohit Chawla",
    role: "Fitness & Lifestyle Creator (95K on Instagram)",
    quote:
      "I ramble constantly on camera, yet he turns my chaotic 10-minute rants into crisp, effortless 45-second Reels. My average views jumped from 4K to 35K+ in a month. Not letting him go anytime soon.",
    rating: 5,
  },
]
