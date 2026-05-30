import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useReducedMotion, useTransform } from 'framer-motion'

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.9,
  direction = 'up',
  distance = 28,
  blur = false,
  once = true,
  threshold = 0.16,
  parallax = false,
  parallaxSpeed = 0.2,
  staggerChildren = false,
  staggerDelay = 0.1,
  scrollTriggered = false,
  scrollEffect = 'fade',
  childrenDelay = 0,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: threshold, margin: '0px 0px -8% 0px' })
  const prefersReducedMotion = useReducedMotion()
  const [scrollProgress, setScrollProgress] = useState(0)

  // Handle scroll progress for scroll-triggered effects
  useEffect(() => {
    if (!scrollTriggered) return

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight > 0 ? Math.min(1, scrollTop / scrollHeight) : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call

    return () => window.removeEventListener('scroll', handleScroll)
  }, [scrollTriggered])

  if (prefersReducedMotion) {
    return <div ref={ref} className={className}>{children}</div>
  }

  // Base directions
  const baseDirections = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }

  // Parallax effect
  const parallaxStyle = parallax
    ? {
        transform: `translate3d(0, ${scrollProgress * parallaxSpeed * 100}px, 0)`,
        willChange: 'transform'
      }
    : {}

  // Initial state
  const initial = {
    opacity: 0,
    ...(baseDirections[direction] || baseDirections.up),
    ...(blur ? { filter: 'blur(8px)' } : {}),
    ...parallaxStyle,
  }

  // Animate state
  const animate = isInView
    ? {
        opacity: 1,
        x: 0,
        y: 0,
        ...(blur ? { filter: 'blur(0px)' } : {}),
        ...parallaxStyle,
      }
    : initial

  // Scroll-triggered effects
  let scrollEffectStyle = {}
  if (scrollTriggered && scrollEffect !== 'none') {
    switch (scrollEffect) {
      case 'fade':
        scrollEffectStyle = { opacity: scrollProgress }
        break
      case 'scale':
        scrollEffectStyle = { scale: 0.8 + (scrollProgress * 0.2) }
        break
      case 'rotate':
        scrollEffectStyle = { rotate: scrollProgress * 360 }
        break
      case 'blur':
        scrollEffectStyle = { filter: `blur(${Math.max(0, 8 - (scrollProgress * 8))}px)` }
        break
      case 'slide-up':
        scrollEffectStyle = { y: (1 - scrollProgress) * -distance }
        break
      default:
        scrollEffectStyle = {}
    }
  }

  // Combine styles for scroll-triggered effects
  const finalInitial = {
    ...initial,
    ...scrollEffectStyle,
  }

  const finalAnimate = {
    ...animate,
    ...(scrollTriggered && scrollEffect !== 'none'
      ? {
          ...(scrollEffect === 'fade' && { opacity: 1 }),
          ...(scrollEffect === 'scale' && { scale: 1 }),
          ...(scrollEffect === 'rotate' && { rotate: 0 }),
          ...(scrollEffect === 'blur' && { filter: 'blur(0px)' }),
          ...(scrollEffect === 'slide-up' && { y: 0 }),
        }
      : {})
  }

  // Stagger children if enabled
  let finalChildren = children
  if (staggerChildren && React.isValidElement(children) && children.props && typeof children.props.children !== 'undefined') {
    // This is a simplified approach - in practice, you'd want to map over children array
    finalChildren = React.Children.map(children.props.children || [], (child, index) => {
      if (!React.isValidElement(child)) return child

      return React.cloneElement(child, {
        style: {
          ...(child.props.style || {}),
          animationDelay: `${index * staggerDelay}s`,
        }
      })
    })
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={finalInitial}
      animate={finalAnimate}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {finalChildren}
    </motion.div>
  )
}
