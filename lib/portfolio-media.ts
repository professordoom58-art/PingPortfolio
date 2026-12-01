/**
 * Everything shown in the Videos and Designs apps.
 *
 * These lists were gathered from the (currently hidden) Adobe apps:
 *   - Videos:  Premiere Pro + After Effects YouTube embeds, plus the Instagram reels
 *   - Designs: Illustrator images
 * The Adobe apps keep their own copies, so bringing them back needs no changes here.
 *
 * To add a YouTube video, convert its share link to an embed link first:
 *   https://youtu.be/VIDEO_ID  ->  https://www.youtube.com/embed/VIDEO_ID?rel=0
 */

export type VideoCategory = "long" | "motion" | "short"

export type VideoItem =
  | { title: string; category: VideoCategory; embed: string }
  | { title: string; category: VideoCategory; reel: { id: string; username: string } }

export const VIDEO_CATEGORIES: { value: VideoCategory; label: string }[] = [
  { value: "long", label: "YouTube Edits" },
  { value: "motion", label: "Motion Graphics" },
  { value: "short", label: "Reels" },
]

export const VIDEOS: VideoItem[] = [
  // From Premiere Pro
  { title: "Motion Graphics B-Roll", category: "long", embed: "https://www.youtube.com/embed/DLnQ8GkaMhA?rel=0" },
  { title: "GTA 6 Compilation #1", category: "long", embed: "https://www.youtube.com/embed/m7vVYCK8CEs?rel=0" },
  {
    title: "Why GTA VI took 13 years and costs $2 BILLION",
    category: "long",
    embed: "https://www.youtube.com/embed/rFEznf7PKvU?rel=0",
  },
  // From After Effects
  { title: "Apple Music UI", category: "motion", embed: "https://www.youtube.com/embed/xCuF4gisbJc?rel=0" },
  { title: "Newspaper Cutout - B roll", category: "motion", embed: "https://www.youtube.com/embed/VdNYaZsVRTg?rel=0" },
  { title: "Retro TV - News", category: "motion", embed: "https://www.youtube.com/embed/Rhef5voXc1I?rel=0" },
  { title: "Article on Blue Mat - B roll", category: "motion", embed: "https://www.youtube.com/embed/HlOH_RqeifU?rel=0" },
  // Instagram reels (from Premiere Pro's Short-form tab)
  { title: "Instagram Reel #1", category: "short", reel: { id: "DgZUibKh6jr", username: "antiqlo" } },
  { title: "Instagram Reel #2", category: "short", reel: { id: "DY4h0pBRxjW", username: "mht.chawla" } },
  { title: "Instagram Reel #3", category: "short", reel: { id: "DYw-y-kg4QY", username: "mht.chawla" } },
]

export type DesignItem = { title: string; src: string }

export const DESIGNS: DesignItem[] = [
  // From Illustrator
  { title: "Thumbnail Design", src: "/thumb1.jpg" },
  { title: "Media Graphic", src: "/thumb4.jpg" },
]
