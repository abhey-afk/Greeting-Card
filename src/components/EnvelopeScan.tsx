import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import Spark from './Spark';
import { greetingConfig as c } from '../config/greeting';
import { play } from '../utils/sound';

export const scanStep = 560;
export const scanLength = c.envelopeScan.length * scanStep + 1250;

/** A playful, purely decorative inspection. No network request is made or implied. */
export default function EnvelopeScan() {
  const [step, setStep] = useState(0);
  const done = step >= c.envelopeScan.length;
  useEffect(() => {
    if (done) { play('chime'); return; }
    const timer = setTimeout(() => setStep(step + 1), scanStep);
    return () => clearTimeout(timer);
  }, [step, done]);
  return <div className="envelope-scan" role="status">
    <Spark mood={done ? 'proud' : 'inspect'} size={78} />
    {done ? <p className="scan-result">{c.envelopeResult}</p>
      : <ul>{c.envelopeScan.slice(0, step + 1).map((line, i) => <li key={line} className={i < step ? 'checked' : ''}><Check size={12} />{line}</li>)}</ul>}
  </div>;
}
