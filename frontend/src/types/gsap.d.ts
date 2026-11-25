/// <reference types="gsap" />
// Existing components use the explicit runtime extension; reuse GSAP's own types.
declare module 'gsap/dist/ScrollTrigger.js' {
  export * from 'gsap/ScrollTrigger';
}
