import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Eraser, PenTool, RotateCcw, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'

const INK_COLORS = [
  { id: 'black', hex: '#0E0E0E', label: 'Ink black' },
  { id: 'blue', hex: '#2F55FF', label: 'Studio blue' },
  { id: 'green', hex: '#22C55E', label: 'Emerald ink' },
]

const STROKE_WIDTHS = [2, 3.5, 5.5]

const PRESETS = [
  { id: 'lock-flow', label: 'TX Lock Flow' },
  { id: 'binary-tree', label: 'Binary Tree' },
  { id: 'freehand', label: 'Blank Paper' },
]

function drawPresetOnCanvas(ctx, w, h, presetId) {
  if (presetId === 'freehand') return

  const scale = Math.min(w / 680, h / 390)
  const ox = (w - 680 * scale) / 2
  const oy = (h - 390 * scale) / 2

  ctx.save()
  ctx.translate(ox, oy)
  ctx.scale(scale, scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (presetId === 'lock-flow') {
    const roundRect = (x, y, rw, rh, r) => {
      ctx.beginPath()
      ctx.roundRect(x, y, rw, rh, r)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()
      ctx.lineWidth = 2.5
      ctx.strokeStyle = '#0E0E0E'
      ctx.stroke()
    }

    // Blue top curve
    ctx.beginPath()
    ctx.moveTo(220, 167)
    ctx.quadraticCurveTo(275, 167, 308, 118)
    ctx.lineWidth = 2.6
    ctx.strokeStyle = '#2F55FF'
    ctx.stroke()

    // Black bottom curve
    ctx.beginPath()
    ctx.moveTo(220, 167)
    ctx.quadraticCurveTo(275, 167, 308, 232)
    ctx.strokeStyle = '#0E0E0E'
    ctx.stroke()

    // Dashed TX Lock -> 200 OK curve
    ctx.save()
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    ctx.moveTo(376, 112)
    ctx.quadraticCurveTo(455, 112, 496, 156)
    ctx.strokeStyle = '#2F55FF'
    ctx.stroke()
    ctx.restore()

    // Verify -> 200 OK curve
    ctx.beginPath()
    ctx.moveTo(432, 232)
    ctx.quadraticCurveTo(475, 232, 496, 184)
    ctx.strokeStyle = '#0E0E0E'
    ctx.stroke()

    // Request() box
    roundRect(92, 138, 128, 58, 14)

    // TX Lock circle
    ctx.beginPath()
    ctx.arc(342, 112, 34, 0, Math.PI * 2)
    ctx.fillStyle = '#EEF2FF'
    ctx.fill()
    ctx.lineWidth = 2.5
    ctx.strokeStyle = '#2F55FF'
    ctx.stroke()

    // Verify() box
    roundRect(308, 204, 124, 56, 14)

    // 200 OK dark circle
    ctx.beginPath()
    ctx.arc(536, 170, 40, 0, Math.PI * 2)
    ctx.fillStyle = '#0E0E0E'
    ctx.fill()

    // Labels
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 13px "JetBrains Mono", monospace'
    ctx.fillStyle = '#0E0E0E'
    ctx.fillText('Request()', 156, 167)

    ctx.fillStyle = '#2F55FF'
    ctx.font = '600 12px "JetBrains Mono", monospace'
    ctx.fillText('TX Lock', 342, 112)

    ctx.fillStyle = '#0E0E0E'
    ctx.font = '500 12px "JetBrains Mono", monospace'
    ctx.fillText('Verify()', 370, 232)

    ctx.fillStyle = '#FFFFFF'
    ctx.font = '600 13px "JetBrains Mono", monospace'
    ctx.fillText('200 OK', 536, 170)

    // Subtle hand-drawn accent wave underneath
    ctx.beginPath()
    ctx.moveTo(118, 314)
    ctx.bezierCurveTo(190, 290, 265, 336, 350, 306)
    ctx.bezierCurveTo(430, 280, 505, 296, 572, 318)
    ctx.strokeStyle = 'rgba(47, 85, 255, 0.45)'
    ctx.lineWidth = 2.2
    ctx.stroke()
  } else if (presetId === 'binary-tree') {
    const edges = [
      [340, 96, 220, 186, '#0E0E0E'],
      [340, 96, 460, 186, '#2F55FF'],
      [220, 186, 150, 286, '#0E0E0E'],
      [220, 186, 285, 286, '#0E0E0E'],
      [460, 186, 395, 286, '#2F55FF'],
      [460, 186, 530, 286, '#2F55FF'],
    ]
    edges.forEach(([x1, y1, x2, y2, col]) => {
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = col
      ctx.lineWidth = 2.4
      ctx.stroke()
    })

    const nodes = [
      [340, 96, '10', '#0E0E0E', '#FFFFFF', '#0E0E0E'],
      [220, 186, '05', '#FFFFFF', '#0E0E0E', '#0E0E0E'],
      [460, 186, '18', '#EEF2FF', '#2F55FF', '#2F55FF'],
      [150, 286, '02', '#FFFFFF', '#0E0E0E', '#0E0E0E'],
      [285, 286, '08', '#FFFFFF', '#0E0E0E', '#0E0E0E'],
      [395, 286, '14', '#FFFFFF', '#2F55FF', '#2F55FF'],
      [530, 286, '24', '#FFFFFF', '#2F55FF', '#2F55FF'],
    ]
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 13px "JetBrains Mono", monospace'
    nodes.forEach(([x, y, label, bg, fg, stroke]) => {
      ctx.beginPath()
      ctx.arc(x, y, 24, 0, Math.PI * 2)
      ctx.fillStyle = bg
      ctx.fill()
      ctx.lineWidth = 2.4
      ctx.strokeStyle = stroke
      ctx.stroke()
      ctx.fillStyle = fg
      ctx.fillText(label, x, y)
    })
  }

  ctx.restore()
}

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)
  const isDrawingRef = useRef(false)
  const strokesRef = useRef([])

  const [activePreset, setActivePreset] = useState('lock-flow')
  const [inkColor, setInkColor] = useState(INK_COLORS[0].hex)
  const [strokeWidthIdx, setStrokeWidthIdx] = useState(1)
  const [hasUserDrawn, setHasUserDrawn] = useState(false)

  const redrawCanvas = useCallback(
    (presetOverride) => {
      const canvas = canvasRef.current
      const wrapper = wrapperRef.current
      if (!canvas || !wrapper) return

      const rect = wrapper.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)

      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, rect.width, rect.height)

      const preset = presetOverride ?? activePreset
      drawPresetOnCanvas(ctx, rect.width, rect.height, preset)

      // Replay freehand normalized strokes
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      for (const stroke of strokesRef.current) {
        if (stroke.points.length < 2) continue
        ctx.beginPath()
        ctx.strokeStyle = stroke.color
        ctx.lineWidth = stroke.width
        ctx.moveTo(stroke.points[0].x * rect.width, stroke.points[0].y * rect.height)
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x * rect.width, stroke.points[i].y * rect.height)
        }
        ctx.stroke()
      }
    },
    [activePreset]
  )

  useEffect(() => {
    redrawCanvas()
    const wrapper = wrapperRef.current
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => redrawCanvas()) : null
    if (ro && wrapper) ro.observe(wrapper)
    window.addEventListener('resize', redrawCanvas)
    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', redrawCanvas)
    }
  }, [redrawCanvas])

  const getNormalizedPoint = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    }
  }

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    setHasUserDrawn(true)
    const pt = getNormalizedPoint(e)
    strokesRef.current.push({
      color: inkColor,
      width: STROKE_WIDTHS[strokeWidthIdx],
      points: [pt, { x: pt.x + 0.0005, y: pt.y + 0.0005 }],
    })
    redrawCanvas()
  }

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return
    const pt = getNormalizedPoint(e)
    const currentStroke = strokesRef.current[strokesRef.current.length - 1]
    if (!currentStroke) return
    currentStroke.points.push(pt)
    redrawCanvas()
  }

  const handlePointerUp = () => {
    isDrawingRef.current = false
  }

  const handlePresetClick = (presetId) => {
    strokesRef.current = []
    setActivePreset(presetId)
    setHasUserDrawn(false)
    redrawCanvas(presetId)
  }

  const handleUndo = () => {
    if (strokesRef.current.length > 0) {
      strokesRef.current.pop()
      setHasUserDrawn(strokesRef.current.length > 0)
      redrawCanvas()
    } else if (activePreset !== 'freehand') {
      setActivePreset('freehand')
      redrawCanvas('freehand')
    }
  }

  const handleClear = () => {
    strokesRef.current = []
    setActivePreset('freehand')
    setHasUserDrawn(false)
    redrawCanvas('freehand')
  }

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F6F5F1] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="Think before code —"
          title="Draw a quick idea right here."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Philosophy & Presets Panel */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 rounded-3xl bg-white border border-[#E3E1DB] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.14)]"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F55FF]">
                <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pen &amp; Paper First</span>
              </span>

              <h3 className="mt-3 font-display font-semibold text-2xl sm:text-[1.7rem] tracking-tight leading-[1.15] text-[#0E0E0E]">
                Every clean backend starts as a messy sketch.
              </h3>

              <p className="mt-3.5 text-sm leading-relaxed text-[#555555]">
                Before writing code, I map edge cases, data flow, and concurrency rules on dot-grid paper. Sketch directly on the pad or inspect a quick preset.
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8A8A8A] mb-2.5">
                Quick Presets
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => {
                  const active = activePreset === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePresetClick(preset.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0E0E0E] text-white shadow-xs'
                          : 'bg-[#F6F5F1] text-[#555555] border border-[#E3E1DB] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Interactive HTML5 Dot-Grid Canvas */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            ref={wrapperRef}
            className="lg:col-span-8 relative h-[340px] sm:h-[420px] lg:h-[440px] rounded-3xl bg-white border border-[#E3E1DB] shadow-[0_22px_50px_-26px_rgba(0,0,0,0.16)] overflow-hidden select-none"
            style={{
              backgroundImage: 'radial-gradient(#D5D2CA 1.2px, transparent 1.2px)',
              backgroundSize: '22px 22px',
            }}
          >
            {/* Floating Studio Toolbar */}
            <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#E3E1DB] rounded-full px-3 py-1.5 shadow-xs">
                <div className="flex items-center gap-1.5" role="group" aria-label="Ink color">
                  {INK_COLORS.map((c) => {
                    const selected = inkColor === c.hex
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={c.label}
                        onClick={() => setInkColor(c.hex)}
                        style={{ backgroundColor: c.hex }}
                        className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                          selected ? 'scale-125 ring-2 ring-offset-2 ring-[#0E0E0E]' : 'opacity-80 hover:opacity-100'
                        }`}
                      />
                    )
                  })}
                </div>

                <span className="w-px h-3.5 bg-[#E3E1DB]" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setStrokeWidthIdx((i) => (i + 1) % STROKE_WIDTHS.length)}
                  className="font-mono text-[11px] text-[#555555] hover:text-[#0E0E0E] cursor-pointer whitespace-nowrap"
                >
                  Pen · {STROKE_WIDTHS[strokeWidthIdx]}px
                </button>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E3E1DB] text-xs font-medium text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors shadow-xs cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Undo</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E3E1DB] text-xs font-medium text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors shadow-xs cursor-pointer"
                >
                  <Eraser className="w-3 h-3" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              aria-label="Interactive pen and paper sketchpad"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-full touch-none cursor-crosshair block relative z-10"
            />

            <div
              className={`pointer-events-none absolute bottom-3.5 right-4 z-20 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9A9A9A] transition-opacity duration-300 ${
                hasUserDrawn ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#2F55FF]" aria-hidden="true" />
              <span>drag anywhere to sketch</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
