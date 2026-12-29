// Every visual on the site comes from these real files in /public/assets.
export const IMG = {
  alterscope: "/assets/alterscope.png",
  divote: "/assets/divote.jpg",
  exat: "/assets/exat.png",
  hotType: "/assets/HotType.jpg",
} as const;

export const VID = {
  cleanConcept: "/assets/clean-concept.mp4",
  pageShowcase: "/assets/page1.mp4",
  hotTypeMotion: "/assets/vid1.mp4",
  showreel: "/assets/video.mp4",
} as const;

export function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}
