"use client";

import { useState } from "react";
import { rounds } from "@/lib/content";

type Choice = "a" | "b";

export default function Review() {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<Choice | null>(null);
  const round = rounds[index];

  function go(next: number) {
    setIndex(next);
    setPick(null);
  }

  return (
    <section className="review" aria-label="Code review exercise">
      <div className="review-top">
        <h2>Which answer would you accept?</h2>
        <div className="tabs" role="group" aria-label="Exercise language">
          {rounds.map((r, i) => (
            <button key={r.language} type="button" aria-pressed={i === index} onClick={() => go(i)}>
              {r.language}
            </button>
          ))}
        </div>
        <p>{round.task}</p>
      </div>

      <div className="answers">
        {(["a", "b"] as const).map((key) => {
          const better = key === round.better;
          const state = pick ? (better ? "better" : "weaker") : "open";
          return (
            <div className="answer" data-state={state} key={key}>
              <div className="answer-head">
                <span>Answer {key.toUpperCase()}</span>
                {pick ? (
                  <strong>{better ? "Accept" : "Reject"}</strong>
                ) : (
                  <button type="button" onClick={() => setPick(key)}>
                    Choose {key.toUpperCase()}
                  </button>
                )}
              </div>
              <pre tabIndex={0} aria-label={`Answer ${key.toUpperCase()} code`}>
                <code>
                  {round[key].split("\n").map((line, i) => (
                    <span key={i} className={pick && !better && i === round.flawLine ? "line flaw" : "line"}>
                      {line + "\n"}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          );
        })}
      </div>

      <div className="verdict" aria-live="polite">
        {pick ? (
          <>
            <p>
              <strong>
                {pick === round.better ? "Agreed." : `I would pick ${round.better.toUpperCase()}.`}
              </strong>{" "}
              {round.reason}
            </p>
            <button type="button" onClick={() => go((index + 1) % rounds.length)}>
              Next exercise
            </button>
          </>
        ) : (
          <p>Choose one to see the review. These are sample exercises written for this site.</p>
        )}
      </div>
    </section>
  );
}
