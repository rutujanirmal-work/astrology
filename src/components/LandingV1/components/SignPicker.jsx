import { RASHIS } from '../../common/constants/rashis'

// The chosen Moon sign as gold text that opens the list of all 12.
function SignPicker({ rashi, onChoose }) {
  return (
    <span className="relative inline-flex items-center gap-2 border-b-2 border-gold-500 text-gold-300 focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-gold-300">
      {RASHIS[rashi].name}
      <svg aria-hidden="true" viewBox="0 0 12 8" className="w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m1.500 1.500 4.500 4.500 4.500-4.500" /></svg>
      <select data-lenis-prevent aria-label="Choose your Moon sign" value={rashi} onChange={(e) => onChoose(Number(e.target.value))} className="dark-list absolute inset-0 w-full cursor-pointer font-sans text-[1.1rem] opacity-0">
        {RASHIS.map((r, i) => (
          <option key={r.name} value={i}>{`${r.name} (${r.local})`}</option>
        ))}
      </select>
    </span>
  )
}

export default SignPicker
