"use client"

import { Network, PanelsTopLeft, Workflow, type LucideIcon } from "lucide-react"
import { Warp } from "@paper-design/shaders-react"
import { useEffect, useState } from "react"

interface Feature {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

const features: Feature[] = [
  {
    number: "01 / secure foundations",
    title: "Network environments",
    description: "Hard-engineered routing, firewall, and branch infrastructure that replaces fragile defaults with deliberate control.",
    icon: Network,
  },
  {
    number: "02 / repeatable operations",
    title: "Automation pipelines",
    description: "Versioned workflows that reduce manual drift, create audit trails, and make reliable changes easier to repeat.",
    icon: Workflow,
  },
  {
    number: "03 / useful interfaces",
    title: "Full-stack applications",
    description: "Focused web systems that connect complex infrastructure to the people who operate and depend on it.",
    icon: PanelsTopLeft,
  },
]

const shaders = [
  { proportion: 0.32, softness: 0.9, distortion: 0.14, swirl: 0.52, swirlIterations: 8, shape: "checks" as const, shapeScale: 0.09 },
  { proportion: 0.38, softness: 1.05, distortion: 0.18, swirl: 0.68, swirlIterations: 11, shape: "stripes" as const, shapeScale: 0.11 },
  { proportion: 0.35, softness: 0.95, distortion: 0.16, swirl: 0.6, swirlIterations: 9, shape: "checks" as const, shapeScale: 0.1 },
]

const colors = ["hsl(214 92% 12%)", "hsl(199 89% 48%)", "hsl(190 95% 69%)", "hsl(214 62% 21%)"]

export default function FeatureShaderCards() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches)

    updateMotionPreference()
    mediaQuery.addEventListener("change", updateMotionPreference)
    return () => mediaQuery.removeEventListener("change", updateMotionPreference)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3" role="list">
      {features.map((feature, index) => {
        const shader = shaders[index]
        const Icon = feature.icon

        return (
          <article className="relative min-h-72 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]" key={feature.title} role="listitem">
            <div aria-hidden="true" className="absolute inset-0 opacity-70">
              {!reducedMotion && (
                <Warp
                  colors={colors}
                  distortion={shader.distortion}
                  proportion={shader.proportion}
                  rotation={0}
                  scale={1}
                  shape={shader.shape}
                  shapeScale={shader.shapeScale}
                  softness={shader.softness}
                  speed={0.45}
                  style={{ height: "100%", width: "100%" }}
                  swirl={shader.swirl}
                  swirlIterations={shader.swirlIterations}
                />
              )}
            </div>
            <div className="relative flex h-full min-h-72 flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-lab text-xs uppercase tracking-[0.12em] text-[var(--cyan-bright)]">{feature.number}</span>
                <Icon aria-hidden="true" className="size-6 text-[var(--cyan-bright)]" strokeWidth={1.5} />
              </div>
              <div className="mt-auto border-t border-white/15 pt-6">
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{feature.title}</h3>
                <p className="mt-3 max-w-prose text-sm leading-7 text-[var(--text)]">{feature.description}</p>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
