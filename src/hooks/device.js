// Préférences de l'appareil, lues une seule fois au chargement.
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
export const hasMouse = matchMedia('(hover: hover) and (pointer: fine)').matches

// Gestionnaires à étaler sur un bouton pour qu'il suive légèrement la souris.
export const magnetic =
  hasMouse && !prefersReducedMotion
    ? {
        onPointerMove({ currentTarget: button, clientX, clientY }) {
          const box = button.getBoundingClientRect()
          const x = (clientX - box.left - box.width / 2) * 0.18
          const y = (clientY - box.top - box.height / 2) * 0.28
          button.style.translate = `${x}px ${y}px`
        },
        onPointerLeave({ currentTarget: button }) {
          button.style.translate = ''
        },
      }
    : {}
