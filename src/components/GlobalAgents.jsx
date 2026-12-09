import React, { useLayoutEffect } from 'react'
import { useReducedMotion } from 'framer-motion'

const agents = [
  '#ff345d',
  '#42baff',
  '#b58aff',
  '#ffb454',
  '#62e6bd',
  '#ff80c8',
  '#f7df5e',
  '#ff765e',
  '#70a7ff',
  '#b5ed72',
  '#e68cff',
  '#45e0d0',
  '#ff9f43',
  '#a0a0ff',
  '#ff5c9d',
]

const TYPING_INTERVAL = 55
const MOBILE_TYPING_INTERVAL = 55
const PAUSE_BETWEEN_TARGETS = 7
const RIGHT_SIDE_DELAY = 4

const getTextNodes = (element) => {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  const nodes = []
  let node

  while ((node = walker.nextNode())) nodes.push(node)

  return nodes
}

const copyStyles = (source, destination) => {
  const computed = window.getComputedStyle(source)

  for (let i = 0; i < computed.length; i++) {
    const property = computed[i]

    destination.style.setProperty(
      property,
      computed.getPropertyValue(property)
    )
  }

  destination.style.visibility = 'visible'
  destination.style.animation = 'none'
  destination.style.transition = 'none'

  const sourceChildren = Array.from(source.children)
  const destinationChildren = Array.from(destination.children)

  sourceChildren.forEach((child, index) => {
    if (destinationChildren[index]) {
      copyStyles(child, destinationChildren[index])
    }
  })
}

const createTypingClone = (target) => {
  const rect = target.getBoundingClientRect()
  const clone = target.cloneNode(true)

  copyStyles(target, clone)

  Object.assign(clone.style, {
    position: 'fixed',
    top: `${rect.top}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    minHeight: `${rect.height}px`,
    margin: '0',
    zIndex: '9998',
    pointerEvents: 'none',
    visibility: 'visible',
    opacity: '1',
    transform: 'none',
    boxSizing: 'border-box',
    animation: 'none',
    transition: 'none',
  })

  const originalNodes = getTextNodes(target)
  const clonedNodes = getTextNodes(clone)

  const textNodes = originalNodes.map((node, index) => ({
    original: node.textContent,
    clone: clonedNodes[index],
  })).filter((item) => item.clone)

  document.body.appendChild(clone)

  return {
    clone,
    textNodes,
    totalCharacters: textNodes.reduce(
      (total, item) => total + item.original.length,
      0
    ),
  }
}

const revealCharacters = (typing, count) => {
  let remaining = count

  typing.textNodes.forEach((item) => {
    const visible = Math.min(remaining, item.original.length)
    item.clone.textContent = item.original.slice(0, visible)
    remaining -= visible
  })
}

const getCharacterPosition = (element, characterIndex) => {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  let remaining = characterIndex
  let node

  while ((node = walker.nextNode())) {
    const length = node.textContent.length

    if (remaining < length) {
      const range = document.createRange()
      range.setStart(node, remaining)
      range.setEnd(node, remaining + 1)
      return range.getBoundingClientRect()
    }

    remaining -= length
  }

  return null
}

const getActiveSection = (sections) => {
  const center = window.innerHeight / 2
  let active = null
  let closestDistance = Infinity

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect()

    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return

    const sectionCenter = Math.max(
      rect.top,
      Math.min(center, rect.bottom)
    )

    const distance = Math.abs(center - sectionCenter)

    if (distance < closestDistance) {
      closestDistance = distance
      active = section
    }
  })

  return active
}

const createCursorElement = (color, isMobile = false) => {
  const wrapper = document.createElement('div')

  Object.assign(wrapper.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    zIndex: '10000',
    pointerEvents: 'none',
    display: 'none',
    willChange: 'transform',
  })

  const highlight = document.createElement('div')

  Object.assign(highlight.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    zIndex: '9997',
    pointerEvents: 'none',
    background: color,
    opacity: '0.17',
    borderRadius: '2px',
    display: 'none',
    willChange: 'transform',
  })

  const arrow = document.createElement('div')

  Object.assign(arrow.style, {
    width: isMobile ? '15px' : '17px',
    height: isMobile ? '19px' : '21px',
    background: color,
    clipPath: 'polygon(0 0, 0 100%, 35% 73%, 58% 100%, 73% 91%, 50% 65%, 100% 65%)',
    filter: `drop-shadow(0 0 ${isMobile ? '2px' : '5px'} ${color})`,
  })

  wrapper.appendChild(arrow)
  document.body.appendChild(highlight)
  document.body.appendChild(wrapper)

  return { wrapper, highlight }
}

const createTrack = (
  targets,
  startDelay = 0,
  cursorAgents = agents,
  isMobile = false
) => {
  const cursors = cursorAgents.map((color) =>
    createCursorElement(color, isMobile)
  )

  const states = cursorAgents.map((_, index) => ({
    targets: targets.filter(
      (_, targetIndex) => targetIndex % cursorAgents.length === index
    ),
    targetIndex: 0,
    characterIndex: 0,
    pause: startDelay + index * 2,
    typing: null,
    position: null,
    completed: false,
  }))

  return { states, cursors }
}

function GlobalAgents() {
  const shouldReduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches

    if (shouldReduceMotion) return

    const activeAgents = isMobile ? agents.slice(0, 3) : agents

    const sections = Array.from(
      document.querySelectorAll('section[id]')
    )

    if (!sections.length) return

    const targets = Array.from(
      document.querySelectorAll('[data-agent-target]')
    ).filter((element) => (
      element.textContent.trim().length > 0 &&
      !element.querySelector('[data-agent-target]') &&
      element.getClientRects().length > 0
    ))

    console.log(
      `[GlobalAgents] ${targets.length} typing targets detected.`
    )

    const originalVisibility = new Map()

    targets.forEach((target) => {
      originalVisibility.set(target, target.style.visibility)
      target.style.visibility = 'hidden'
    })

    const sectionGroups = new Map()

    sections.forEach((section) => sectionGroups.set(section, []))

    targets.forEach((target) => {
      const section = target.closest('section') || sections[0]

      if (sectionGroups.has(section)) {
        sectionGroups.get(section).push(target)
      }
    })

    const sectionTracks = new Map()

    sectionGroups.forEach((sectionTargets, section) => {
      if (section.id === 'home') {
        const leftTargets = sectionTargets.filter((target) =>
          target.closest('.hero-content')
        )

        const rightTargets = sectionTargets.filter((target) =>
          target.closest('.hero-visual')
        )

        const otherTargets = sectionTargets.filter((target) =>
          !target.closest('.hero-content') &&
          !target.closest('.hero-visual')
        )

        sectionTracks.set(section, [
          createTrack(leftTargets, 0, activeAgents, isMobile),
          createTrack(
            rightTargets,
            RIGHT_SIDE_DELAY,
            activeAgents,
            isMobile
          ),
          createTrack(
            otherTargets,
            RIGHT_SIDE_DELAY,
            activeAgents,
            isMobile
          ),
        ])
      } else {
        sectionTracks.set(section, [
          createTrack(sectionTargets, 0, activeAgents, isMobile),
        ])
      }
    })

    let activeSection = null
    let previousSection = null
    let typingTimer = null
    let animationFrame = null
    let lastFrameTime = 0

    const typeCharacters = () => {
      if (!activeSection) return

      const tracks = sectionTracks.get(activeSection)

      if (!tracks) return

      tracks.forEach((track) => {
        track.states.forEach((state) => {
          if (state.completed) return

          if (state.pause > 0) {
            state.pause--
            return
          }

          const target = state.targets[state.targetIndex]

          if (!target) {
            state.completed = true
            return
          }

          if (!state.typing) {
            state.typing = createTypingClone(target)

            // Restore previously typed characters.
            if (state.characterIndex > 0) {
              revealCharacters(state.typing, state.characterIndex)
            }
          }

          const typing = state.typing

          if (state.characterIndex < typing.totalCharacters) {
            state.characterIndex++
            revealCharacters(typing, state.characterIndex)
          } else {
            typing.clone.remove()
            target.style.visibility = originalVisibility.get(target)

            state.targetIndex++
            state.characterIndex = 0
            state.typing = null
            state.position = null
            state.pause = PAUSE_BETWEEN_TARGETS
          }
        })
      })
    }

    // Hide unfinished clones without resetting typing progress.
    const hideSectionCursors = (section) => {
      if (!section) return

      const tracks = sectionTracks.get(section)

      if (!tracks) return

      tracks.forEach((track) => {
        track.states.forEach((state) => {
          if (state.typing) {
            state.typing.clone.remove()

            const target = state.targets[state.targetIndex]

            // Keep unfinished original text hidden.
            if (target) {
              target.style.visibility = 'hidden'
            }

            // Preserve characterIndex and targetIndex.
            state.typing = null
            state.position = null
          }
        })

        track.cursors.forEach(({ wrapper, highlight }) => {
          wrapper.style.display = 'none'
          highlight.style.display = 'none'
        })
      })
    }

    const trackPositions = (timestamp) => {
      animationFrame = window.requestAnimationFrame(trackPositions)

      if (isMobile && timestamp - lastFrameTime < 50) {
        return
      }

      lastFrameTime = timestamp

      const currentSection = getActiveSection(sections)

      if (currentSection !== previousSection) {
        hideSectionCursors(previousSection)
        previousSection = currentSection
      }

      activeSection = currentSection

      if (!activeSection) return

      const tracks = sectionTracks.get(activeSection)

      if (!tracks) return

      tracks.forEach((track) => {
        track.cursors.forEach(({ wrapper, highlight }) => {
          wrapper.style.display = 'none'
          highlight.style.display = 'none'
        })

        track.states.forEach((state, index) => {
          if (!state.typing || !state.characterIndex) return

          const target = state.targets[state.targetIndex]

          if (!target) return

          const rect = target.getBoundingClientRect()

          Object.assign(state.typing.clone.style, {
            top: `${rect.top}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
          })

          const characterRect = getCharacterPosition(
            state.typing.clone,
            state.characterIndex - 1
          )

          if (!characterRect || !characterRect.height) return

          state.position = {
            x: characterRect.right,
            y: characterRect.top,
            width: Math.max(characterRect.width, 2),
            height: characterRect.height,
          }

          const cursor = track.cursors[index]

          cursor.wrapper.style.display = 'block'
          cursor.highlight.style.display = 'block'

          cursor.wrapper.style.transform =
            `translate3d(${state.position.x}px, ${state.position.y}px, 0)`

          cursor.highlight.style.transform =
            `translate3d(${state.position.x - state.position.width}px, ${state.position.y}px, 0)`

          cursor.highlight.style.width =
            `${state.position.width}px`

          cursor.highlight.style.height =
            `${state.position.height}px`
        })
      })
    }

    typingTimer = window.setInterval(
      typeCharacters,
      isMobile ? MOBILE_TYPING_INTERVAL : TYPING_INTERVAL
    )

    animationFrame = window.requestAnimationFrame(trackPositions)

    return () => {
      window.clearInterval(typingTimer)
      window.cancelAnimationFrame(animationFrame)

      sectionTracks.forEach((tracks) => {
        tracks.forEach((track) => {
          track.states.forEach((state) => {
            if (state.typing) state.typing.clone.remove()
          })

          track.cursors.forEach(({ wrapper, highlight }) => {
            wrapper.remove()
            highlight.remove()
          })
        })
      })

      targets.forEach((target) => {
        target.style.visibility = originalVisibility.get(target)
      })
    }
  }, [shouldReduceMotion])

  return null
}

export default GlobalAgents