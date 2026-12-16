export const prefersReduced = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isCoarse = (): boolean => window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
