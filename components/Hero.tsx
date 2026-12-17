"use client";
import { useEffect, useRef, useState } from "react";
import { mountJourney } from "./journey-canvas";
import { useModal } from "./ModalContext";

const steps = [
  [
    "Business, simplified.",
    "From quote to",
    "money in.",
    "Follow one trip through Reveyro. See what was agreed, what was invoiced and what the customer still owes.",
    "Follow the trip",
    "Project value",
    "R15 000",
  ],
  [
    "01 / Harbour Studio",
    "One trip.",
    "Three services.",
    "Flights R8 000, hotel R5 000 and car hire R2 000. The customer accepts one quote for the whole trip.",
    "See the invoice",
    "Quote accepted",
    "R15 000",
  ],
  [
    "02 / Invoice issued",
    "One reference.",
    "Every detail.",
    "The invoice carries the same project reference. The customer can trace all three services back to the quote they accepted.",
    "See the payment",
    "Invoice issued",
    "R15 000",
  ],
  [
    "03 / Payment received",
    "R8 000 paid.",
    "R7 000 to go.",
    "Eight of the fifteen points glow green. Each represents R1 000 received. Try another payment to see how the balance changes.",
    "Try a payment",
    "Outstanding",
    "R7 000",
  ],
];
function rand(value: number) {
  return "R" + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [payment, setPayment] = useState(0);
  const { open } = useModal();
  const sphere = useRef<HTMLCanvasElement>(null),
    chart = useRef<HTMLCanvasElement>(null);
  const motion = useRef<ReturnType<typeof mountJourney> | null>(null);
  const demo = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!sphere.current || !chart.current) return;
    const instance = mountJourney(sphere.current, chart.current, setPaused);
    motion.current = instance;
    return () => {
      instance.destroy();
      motion.current = null;
    };
  }, []);
  const step = steps[index];
  function stage(i: number) {
    setIndex(i);
    motion.current?.stage(i);
  }
  function pay(v: number) {
    setPayment(v);
    motion.current?.payment(v);
  }
  function showExample() {
    demo.current?.focus({ preventScroll: true });
    demo.current?.scrollIntoView({ block: "start" });
  }
  const toggle = (
    <button className="motion-toggle" onClick={() => motion.current?.toggle()}>
      {paused ? "▷ Play motion" : "Ⅱ Pause motion"}
    </button>
  );
  return (
    <main className="journey">
      <section className="trip" aria-label="Follow a sample project">
        <div className="trip-layout">
          <div className="trip-story">
            <div aria-live="polite" aria-atomic="true">
              <div className="trip-label">{step[0]}</div>
              <h1>
                {step[1]}
                <br />
                <span>{step[2]}</span>
              </h1>
              <p>{step[3]}</p>
            </div>
            <div className="trip-actions">
              <button
                className="site-pill bright"
                onClick={() => (index === 3 ? showExample() : stage(index + 1))}
              >
                {step[4]} →
              </button>
              {index === 3 ? (
                <button className="site-pill" onClick={() => stage(0)}>
                  Start again
                </button>
              ) : (
                <button className="site-pill" onClick={showExample}>
                  Try the demo ↗
                </button>
              )}
            </div>
          </div>
          <div className="orb-space">
            <canvas
              width="800"
              height="800"
              ref={sphere}
              tabIndex={0}
              aria-label="Interactive project sphere. Drag or use arrow keys to spin. Tap or press Enter for a light pulse."
            />
          </div>
        </div>
        <div className="trip-controls">
          <div className="spread">
            <span>Drag to spin &nbsp; · &nbsp; Tap to pulse</span>
            {toggle}
          </div>
          <div className="milestones">
            {steps.map((s, i) => (
              <button key={s[0]} aria-pressed={index === i} onClick={() => stage(i)}>
                <span>0{i}</span>
                {s[5]}
                <strong>{s[6]}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section id="how-it-works" className="sample">
        <div className="trip-label">Interactive example &nbsp; / &nbsp; PRO-K7WM2AS</div>
        <h2 ref={demo} tabIndex={-1}>
          What if the customer pays today?
        </h2>
        <p>
          Harbour Studio has paid R8 000 towards a R15 000 trip. Move the slider to try another
          payment.
        </p>
        <div className="sample-panels">
          <div className="example-panel">
            <div className="spread">
              <h3>Where the money went</h3>
              {toggle}
            </div>
            <div className="money-flow">
              <div>
                Invoiced<strong>R15 000</strong>
              </div>
              <canvas ref={chart} aria-hidden="true" />
              <div className="flow-end">
                <div>
                  {payment ? "Projected" : "Received"}
                  <strong>{rand(8000 + payment)}</strong>
                </div>
                <div>
                  Owing<strong>{rand(7000 - payment)}</strong>
                </div>
              </div>
            </div>
            <div className="spread sample-total">
              <span>{payment ? "After this payment" : "Current balance"}</span>
              <output htmlFor="payment">{rand(7000 - payment)} owing</output>
            </div>
          </div>
          <div className="example-panel">
            <div className="spread">
              <label htmlFor="payment">Example payment</label>
              <button className="reset" onClick={() => pay(0)}>
                Reset ↺
              </button>
            </div>
            <strong className="example-amount">{rand(payment)}</strong>
            <input
              id="payment"
              type="range"
              min="0"
              max="7000"
              step="50"
              value={payment}
              aria-valuetext={rand(payment)}
              onChange={(e) => pay(e.target.valueAsNumber)}
            />
            <div className="spread amounts">
              <button onClick={() => pay(1000)}>R1 000</button>
              <button onClick={() => pay(3500)}>Half</button>
              <button onClick={() => pay(7000)}>Pay in full</button>
            </div>
            <p>Sample figures only. No payment is taken or saved.</p>
          </div>
        </div>
        <button onClick={open} className="site-pill bright">
          Request access ↗
        </button>
      </section>
    </main>
  );
}
