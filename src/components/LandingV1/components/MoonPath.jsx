import { useRef, useState } from 'react'
import { useTween } from '../../common/hooks/useTween'
import { dayMonth, weekday } from '../../common/utils/formatDate'
import { weekPlace } from '../../common/utils/skyCalendar'
import { TONE } from '../constants/rashifalContent'
import Orb from './Orb'

// Week: seven places from Monday to Sunday along a low arc. The picked day is
// large in its own place and the others make room. Other weeks wait off screen.
function onWeek(place, bigPlace, weeksAway, { W, big, drop, pad, gap }) {
  const wideSlot = big + gap
  const slot = (W - pad * 2 - wideSlot) / 6
  const before = place - (place > bigPlace ? 1 : 0)
  const x = pad + before * slot + (place > bigPlace ? wideSlot : 0) + (place === bigPlace ? wideSlot : slot) / 2
  // The heading (left) and tabs (right) share the top of the sky on wide
  // screens: a large moon under either of them hangs at the full drop.
  const underText = place === bigPlace && (x - big / 2 < pad + 370 || x + big / 2 > W - pad - 230)
  const bend = underText ? 1 : Math.min(1, Math.abs(x / W - 0.5) * 3.2) ** 2
  return { x: x + weeksAway * W, y: big / 2 + drop * bend, px: Math.min(64, slot - 4), opacity: weeksAway || place === bigPlace ? 0 : 1 }
}

// Month, wide screens: a wave that is high at full moon and low at new moon.
function onWave(i, count, phase, { W, H, pad }) {
  const light = (1 - Math.cos((phase * Math.PI) / 180)) / 2
  const top = 74
  return { x: pad + (i * (W - pad * 2)) / (count - 1), y: top + (1 - light) * (H - top - 44), px: 33, opacity: 1 }
}

// Month, phones: the nights stand in a ring.
function onRing(i, count, { W, H }) {
  const r = Math.min(W / 2 - 30, H / 2 - 22)
  const a = (i / count) * Math.PI * 2 - Math.PI / 2
  return { x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r, px: 26, opacity: 1 }
}

function MoonPath({ view, days, today, picked, onPick, onWeekStep, toneOf, size, awake }) {
  const [drag, setDrag] = useState(0)
  const hold = useRef(null)
  const { W, H } = size
  const wide = W >= 768
  const month = view === 'month'
  const small = wide ? 64 : 34
  const big = wide ? H - 52 : Math.min(H * 0.8, W * 0.46)
  const box = { W, H, big, drop: wide ? 50 : 26, pad: wide ? W * 0.075 : 6, gap: wide ? 44 : 10 }

  const current = days.find((d) => d.day === picked)
  const place = weekPlace(picked)
  const monday = picked - place
  const bigSpot = onWeek(place, place, 0, box)
  const phase = useTween(awake ? current.phase : 4, awake ? 900 : 0, { from: 4, wrap: 360 })
  const inMonth = days.filter((d) => d.inMonth)
  const good = toneOf(current) === 'good'

  const bigShown = !month || !wide
  // Phones have height to spare, so the week sits in the middle of it
  const lower = wide ? 0 : (H - big - box.drop - 40) / 2
  const bigAt = month ? { x: W / 2, y: H / 2, scale: 0.7 } : { x: bigSpot.x + drag, y: bigSpot.y + lower, scale: 1 }

  // A sideways swipe moves to the next or previous week.
  const start = (e) => {
    if (!month && !e.button) hold.current = { x: e.clientX, moved: false }
  }
  const move = (e) => {
    if (!hold.current) return
    const dx = e.clientX - hold.current.x
    if (!hold.current.moved && Math.abs(dx) < 6) return
    if (!hold.current.moved) e.currentTarget.setPointerCapture(e.pointerId)
    hold.current.moved = true
    setDrag(dx)
  }
  const end = (e) => {
    const dx = hold.current?.moved ? e.clientX - hold.current.x : 0
    if (Math.abs(dx) > 50) onWeekStep(dx < 0 ? 1 : -1)
    setDrag(0)
    hold.current = null
  }

  return (
    <div
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={() => { setDrag(0); hold.current = null }}
      className={`absolute inset-0 select-none ${month ? '' : 'cursor-grab touch-pan-y active:cursor-grabbing'} ${drag ? 'is-dragging' : ''}`}
    >
      <div
        aria-hidden="true"
        className="fly pointer-events-none absolute left-0 top-0"
        style={{ width: big, height: big, opacity: bigShown ? 1 : 0, transform: `translate(${bigAt.x - big / 2}px, ${bigAt.y - big / 2}px) scale(${bigShown ? bigAt.scale : 0.3})` }}
      >
        <span className="moon-halo absolute -inset-[32%] rounded-full" style={{ opacity: good ? 1 : 0.25 }} />
        <Orb id="chandra" phase={phase} size={Math.round(big)} className="relative" />
      </div>

      {days.map((d) => {
        const m = inMonth.indexOf(d)
        const week = onWeek(weekPlace(d.day), place, Math.floor((d.day - monday) / 7), box)
        const spot = !month
          ? { ...week, x: (awake ? week.x : bigSpot.x) + drag, y: week.y + lower }
          : m < 0
            ? { ...week, opacity: 0 }
            : wide ? onWave(m, inMonth.length, d.phase, box) : onRing(m, inMonth.length, box)
        const tone = toneOf(d)
        const on = d.day === picked
        const hidden = !spot.opacity
        const lift = month && on ? 1.3 : 1
        const name = d.day === today && wide ? 'Today' : weekday(d.date).slice(0, 3)
        return (
          <button
            key={d.day}
            type="button"
            aria-pressed={on}
            aria-label={`${weekday(d.date)} ${dayMonth(d.date)}: ${TONE[tone]}`}
            tabIndex={hidden ? -1 : 0}
            onClick={() => onPick(d.day)}
            style={{
              width: small,
              height: small,
              opacity: awake ? spot.opacity : 0,
              pointerEvents: hidden ? 'none' : undefined,
              transform: `translate(${spot.x - small / 2}px, ${spot.y - small / 2}px)`,
              transitionDelay: month || !awake ? `${Math.max(0, m) * 8}ms` : undefined,
            }}
            className={`fly group absolute left-0 top-0 grid place-items-center rounded-full ${month && on ? 'z-10' : ''}`}
          >
            <span
              className={`rounded-full transition-[transform,box-shadow] duration-300 group-hover:brightness-125 ${tone === 'good' ? 'shadow-[0_0_0_4px_#e9b957,0_0_34px_6px_rgb(240_190_90/0.55)]' : month ? 'opacity-60' : ''}`}
              style={{ transform: `scale(${(spot.px / small) * lift})` }}
            >
              <Orb id="chandra" phase={d.phase} size={small} />
            </span>
            {(!month || wide) && (
              <span
                key={view}
                className={`moon-label absolute left-1/2 -translate-x-1/2 whitespace-nowrap leading-none ${month ? 'top-[3.55rem] text-[1rem]' : wide ? 'top-[4.7rem] text-[1.1rem]' : 'top-[2.6rem] text-center text-[0.9rem]'} ${on && month ? 'font-bold text-white' : tone === 'good' ? 'font-semibold text-[#f4d58d]' : 'text-mist-200/75'}`}
              >
                {month ? d.number : wide ? `${name} ${d.number}` : <>{name}<br /><span className="mt-1 inline-block">{d.number}</span></>}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default MoonPath
