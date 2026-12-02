/**
 * Joins CSS classes and drops the empty ones.
 *
 * Lets us write conditional classes without ending up with stray spaces:
 *   cn('base', isActive && 'active', props.className)
 *
 * Hand-written on purpose: it does so little that pulling in a dependency
 * for it would not be worth it.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
