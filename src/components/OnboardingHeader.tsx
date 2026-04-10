import { useNavigate } from 'react-router-dom'

type Props = {
  /** Number of progress segments filled (green) */
  filled: number
  /** Total segments */
  segments: number
  /** e.g. "2/4" */
  label: string
  backTo?: string
}

export function OnboardingHeader({ filled, segments, label, backTo }: Props) {
  const nav = useNavigate()
  return (
    <div className="progress-row" style={{ marginBottom: 8 }}>
      <button
        type="button"
        className="icon-btn"
        aria-label="Back"
        onClick={() => (backTo ? nav(backTo) : nav(-1))}
      >
        ←
      </button>
      <div className="progress-pills">
        {Array.from({ length: segments }, (_, i) => (
          <div key={i} className={`pill ${i < filled ? 'done' : ''}`} />
        ))}
      </div>
      <span className="step-label">{label}</span>
    </div>
  )
}
