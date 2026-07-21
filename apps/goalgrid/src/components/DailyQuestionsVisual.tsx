// Product-faithful visual showing the real GoalGrid daily check-in.
// Uses deterministic sample data — no random scores or generic motifs.

const SAMPLE_QUESTIONS = [
  "Did I do my best to stay focused today?",
  "Did I do my best to build toward my goals?",
  "Did I do my best to take care of myself?",
]

const DEMO_SCORES = [7, 8, 6]

const STREAK = 12

interface DailyQuestionsVisualProps {
  /** Optional CSS width override (default matches design) */
  size?: "hero" | "product"
}

export function DailyQuestionsVisual({ size = "product" }: DailyQuestionsVisualProps) {
  return (
    <div
      className={`daily-questions-visual dqv--${size}`}
      role="img"
      aria-label="GoalGrid daily check-in: three questions scored 7, 8, and 6 out of 10, with a 12-day streak"
    >
      <div className="dqv__header">
        <span className="dqv__title">Today's Check-in</span>
        <span className="dqv__date">Sample data</span>
      </div>
      {SAMPLE_QUESTIONS.map((question, qi) => (
        <div key={question} className="dqv__row">
          <span className="dqv__question">{question}</span>
          <div className="dqv__circles">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
              <span
                key={`${question}-circle-${score}`}
                className={`dqv__circle${score <= DEMO_SCORES[qi] ? " dqv__circle--filled" : ""}`}
                aria-hidden="true"
              >
                {score}
              </span>
            ))}
          </div>
        </div>
      ))}
      <div className="dqv__footer">
        <span className="dqv__streak">
          <span className="dqv__streak-icon" aria-hidden="true" />
          {STREAK}-day streak
        </span>
        <span className="dqv__timer">~2 min</span>
      </div>
    </div>
  )
}
