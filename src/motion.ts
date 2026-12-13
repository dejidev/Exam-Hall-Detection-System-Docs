import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// Text reflows once the web font arrives, which moves every trigger below it.
void document.fonts.ready.then(() => ScrollTrigger.refresh())

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger }
