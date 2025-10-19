export const easeOutExpo = [0.16, 1, 0.3, 1]

export const fadeIn = (delay = 0, duration = 0.6) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay, duration, ease: easeOutExpo } }
})

export const slideUp = (delay = 0, duration = 0.7, distance = 24) => ({
  hidden: { opacity: 0, y: distance },
  visible: { opacity: 1, y: 0, transition: { delay, duration, ease: easeOutExpo } }
})

export const staggerContainer = (stagger = 0.12, delayChildren = 0.2) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } }
})
