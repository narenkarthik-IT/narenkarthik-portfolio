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

// Animation speed
const TYPING_INTERVAL = 25
const MOBILE_TYPING_INTERVAL = 20

const PAUSE_BETWEEN_TARGETS = 5
const RIGHT_SIDE_DELAY = 4

// Get all text nodes inside an element
const getTextNodes = (element) => {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT
  )

  const nodes = []
  let node

  while ((node = walker.nextNode())) {
    nodes.push(node)
  }

  return nodes
}

// Copy original element styles to the typing clone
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

// Create the temporary typing clone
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
    visibleLength: 0,
  })).filter((item) => item.clone)

  textNodes.forEach((item) => {
    item.clone.textContent = ''
  })

  document.body.appendChild(clone)

  return {
    clone,
    textNodes,
    nodeIndex: 0,
    totalCharacters: textNodes.reduce(
      (total, item) => total + item.original.length,
      0
    ),
  }
}

// Reveal characters progressively
const revealCharacters = (typing, count) => {
  let remaining = count

  while (remaining > 0) {
    const item = typing.textNodes[typing.nodeIndex]

    if (!item) break

    if (item.visibleLength >= item.original.length) {
      typing.nodeIndex++
      continue
    }

    item.visibleLength++

    item.clone.textContent = item.original.slice(
      0,
      item.visibleLength
    )

    remaining--
  }
}

// Get the current character position for the arrow
const getCharacterPosition = (typing, characterIndex) => {
  let remaining = characterIndex

  for (const item of typing.textNodes) {
    const length = item.original.length

    if (remaining < length) {
      if (remaining >= item.visibleLength) return null

      const range = document.createRange()

      range.setStart(item.clone, remaining)
      range.setEnd(item.clone, remaining + 1)

      return range.getBoundingClientRect()
    }

    remaining -= length
  }

  return null
}

// Detect the currently visible section
const getActiveSection = (sections) => {
  const center = window.innerHeight / 2

  let active = null
  let closestDistance = Infinity

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect()

    if (
      rect.bottom <= 0 ||
      rect.top >= window.innerHeight
    ) {
      return
    }

    const distance = Math.abs(
      center - Math.max(
        rect.top,
        Math.min(center, rect.bottom)
      )
    )

    if (distance < closestDistance) {
      closestDistance = distance
      active = section
    }
  })

  return active
}

// Create arrow cursor and character highlight
const createCursorElement = (color, isMobile) => {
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
    filter: `drop-shadow(0 0 3px ${color})`,
  })

  wrapper.appendChild(arrow)

  document.body.appendChild(highlight)
  document.body.appendChild(wrapper)

  return { wrapper, highlight }
}

// Create a typing track
const createTrack = (
  targets,
  cursorAgents,
  startDelay = 0,
  isMobile = false
) => {
  const usableAgents = cursorAgents.slice(
    0,
    Math.min(cursorAgents.length, targets.length)
  )

  const cursors = usableAgents.map((color) =>
    createCursorElement(color, isMobile)
  )

  const states = usableAgents.map((_, index) => ({
    targets: targets.filter(
      (_, targetIndex) =>
        targetIndex % usableAgents.length === index
    ),

    targetIndex: 0,
    characterIndex: 0,
    pause: startDelay + index * 2,
    typing: null,
    completed: false,
  }))

  return { states, cursors }
}

function GlobalAgents() {
  const shouldReduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (shouldReduceMotion) return

    const isMobile = window.matchMedia(
      '(max-width: 768px)'
    ).matches

    const activeAgents = isMobile
      ? agents.slice(0, 3)
      : agents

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

    const originalVisibility = new Map()

    targets.forEach((target) => {
      originalVisibility.set(
        target,
        target.style.visibility
      )

      target.style.visibility = 'hidden'
    })

    const sectionGroups = new Map()

    sections.forEach((section) => {
      sectionGroups.set(section, [])
    })

    targets.forEach((target) => {
      const section = target.closest('section[id]')

      if (sectionGroups.has(section)) {
        sectionGroups.get(section).push(target)
      }
    })

    const sectionTracks = new Map()

    sections.forEach((section) => {
      const sectionTargets = sectionGroups.get(section) || []

      if (section.id === 'home' && isMobile) {
        // MOBILE HOME:
        // One arrow types the complete Home section
        // in its natural DOM order.

        sectionTracks.set(section, [
          createTrack(
            sectionTargets,
            activeAgents.slice(0, 1),
            0,
            true
          ),
        ])

      } else if (section.id === 'home') {
        // DESKTOP HOME:
        // Keep the original left/right animation.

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

        const splitIndex = Math.ceil(
          activeAgents.length / 2
        )

        sectionTracks.set(section, [
          createTrack(
            [...leftTargets, ...otherTargets],
            activeAgents.slice(0, splitIndex),
            0,
            false
          ),

          createTrack(
            rightTargets,
            activeAgents.slice(splitIndex),
            RIGHT_SIDE_DELAY,
            false
          ),
        ])

      } else {
        // OTHER SECTIONS

        sectionTracks.set(section, [
          createTrack(
            sectionTargets,
            activeAgents,
            0,
            isMobile
          ),
        ])
      }
    })

    const sectionStatus = new Map(
      sections.map((section) => [section, 'pending'])
    )

    let activeSection = null
    let typingTimer = null
    let animationFrame = null

    let lastScrollY = window.scrollY
    let scrollDirection = 1
    let firstUpdate = true

    // Hide arrow and highlight
    const hideCursor = (cursor) => {
      cursor.wrapper.style.display = 'none'
      cursor.highlight.style.display = 'none'
    }

    // Update arrow and highlight positions
    const updateCursor = (state, cursor) => {
      if (!state.typing || !state.characterIndex) {
        hideCursor(cursor)
        return
      }

      const rect = getCharacterPosition(
        state.typing,
        state.characterIndex - 1
      )

      if (!rect || !rect.height) {
        hideCursor(cursor)
        return
      }

      cursor.wrapper.style.display = 'block'
      cursor.highlight.style.display = 'block'

      cursor.wrapper.style.transform =
        `translate3d(${rect.right}px, ${rect.top}px, 0)`

      cursor.highlight.style.transform =
        `translate3d(${rect.left}px, ${rect.top}px, 0)`

      cursor.highlight.style.width =
        `${Math.max(rect.width, 2)}px`

      cursor.highlight.style.height =
        `${rect.height}px`
    }

    // Complete a section permanently
    const completeSection = (section) => {
      if (!section) return

      if (sectionStatus.get(section) === 'completed') {
        return
      }

      const tracks = sectionTracks.get(section) || []

      tracks.forEach((track) => {
        track.states.forEach((state) => {
          if (state.typing) {
            state.typing.clone.remove()
            state.typing = null
          }

          state.targets.forEach((target) => {
            target.style.visibility =
              originalVisibility.get(target)
          })

          state.targetIndex = state.targets.length
          state.characterIndex = 0
          state.completed = true
        })

        track.cursors.forEach(hideCursor)
      })

      sectionStatus.set(section, 'completed')
    }

    // Start a section only once
    const startSection = (section) => {
      if (!section) return

      if (sectionStatus.get(section) !== 'pending') {
        return
      }

      sectionStatus.set(section, 'animating')
    }

    // Detect section changes and update clone positions
    const updateActiveSection = () => {
      animationFrame = null

      const currentScrollY = window.scrollY
      const currentSection = getActiveSection(sections)

      if (firstUpdate) {
        firstUpdate = false
        activeSection = currentSection
        startSection(activeSection)

      } else {
        if (
          currentSection &&
          currentSection !== activeSection
        ) {
          completeSection(activeSection)

          activeSection = currentSection

          if (scrollDirection > 0) {
            startSection(currentSection)
          } else {
            completeSection(currentSection)
          }
        }
      }

      // Instantly complete sections skipped while scrolling down
      if (scrollDirection > 0) {
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect()

          if (rect.bottom <= 0) {
            completeSection(section)
          }
        })
      }

      // Keep typing clones and arrows aligned while scrolling
      if (activeSection) {
        const tracks = sectionTracks.get(activeSection) || []

        tracks.forEach((track) => {
          track.states.forEach((state, index) => {
            if (!state.typing) return

            const target = state.targets[state.targetIndex]

            if (!target) return

            const rect = target.getBoundingClientRect()

            Object.assign(state.typing.clone.style, {
              top: `${rect.top}px`,
              left: `${rect.left}px`,
              width: `${rect.width}px`,
              height: `${rect.height}px`,
            })

            const cursor = track.cursors[index]

            if (cursor) {
              updateCursor(state, cursor)
            }
          })
        })
      }

      lastScrollY = currentScrollY
    }

    // Schedule position updates efficiently
    const schedulePositionUpdate = () => {
      if (animationFrame !== null) return

      animationFrame = window.requestAnimationFrame(
        updateActiveSection
      )
    }

    // Track scrolling direction
    const handleScroll = () => {
      const currentY = window.scrollY

      if (currentY > lastScrollY) {
        scrollDirection = 1
      } else if (currentY < lastScrollY) {
        scrollDirection = -1
      }

      schedulePositionUpdate()
    }

    // Main typing animation
    const typeCharacters = () => {
      if (!activeSection) return

      if (sectionStatus.get(activeSection) !== 'animating') {
        return
      }

      const tracks = sectionTracks.get(activeSection)

      if (!tracks) return

      tracks.forEach((track) => {
        track.states.forEach((state, index) => {
          if (state.completed) return

          const cursor = track.cursors[index]

          if (state.pause > 0) {
            state.pause--
            return
          }

          const target = state.targets[state.targetIndex]

          if (!target) {
            state.completed = true

            if (cursor) hideCursor(cursor)

            return
          }

          if (!state.typing) {
            state.typing = createTypingClone(target)
          }

          const typing = state.typing

          if (
            state.characterIndex <
            typing.totalCharacters
          ) {
            // Mobile types 3 characters per tick.
            // Desktop keeps its original one-character speed.

            const charactersPerTick = isMobile ? 3 : 1

            const remainingCharacters =
              typing.totalCharacters - state.characterIndex

            const charactersToType = Math.min(
              charactersPerTick,
              remainingCharacters
            )

            state.characterIndex += charactersToType

            revealCharacters(
              typing,
              charactersToType
            )

            if (cursor) {
              updateCursor(state, cursor)
            }

          } else {
            // Finish the current target

            typing.clone.remove()

            target.style.visibility =
              originalVisibility.get(target)

            state.targetIndex++
            state.characterIndex = 0
            state.typing = null

            state.pause = isMobile
              ? 1
              : PAUSE_BETWEEN_TARGETS

            if (cursor) hideCursor(cursor)

            if (state.targetIndex >= state.targets.length) {
              state.completed = true
            }
          }
        })
      })

      // Check whether all tracks have finished
      const allTracksFinished = tracks.every((track) =>
        track.states.every((state) => state.completed)
      )

      if (allTracksFinished) {
        sectionStatus.set(activeSection, 'completed')
      }
    }

    // Event listeners
    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    )

    window.addEventListener(
      'resize',
      schedulePositionUpdate
    )

    // Start typing timer
    typingTimer = window.setInterval(
      typeCharacters,
      isMobile
        ? MOBILE_TYPING_INTERVAL
        : TYPING_INTERVAL
    )

    schedulePositionUpdate()

    // Cleanup
    return () => {
      window.clearInterval(typingTimer)

      window.removeEventListener(
        'scroll',
        handleScroll
      )

      window.removeEventListener(
        'resize',
        schedulePositionUpdate
      )

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
      }

      sectionTracks.forEach((tracks) => {
        tracks.forEach((track) => {
          track.states.forEach((state) => {
            if (state.typing) {
              state.typing.clone.remove()
            }
          })

          track.cursors.forEach(({ wrapper, highlight }) => {
            wrapper.remove()
            highlight.remove()
          })
        })
      })

      targets.forEach((target) => {
        target.style.visibility =
          originalVisibility.get(target)
      })
    }
  }, [shouldReduceMotion])

  return null
}

export default GlobalAgents