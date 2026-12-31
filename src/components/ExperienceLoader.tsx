import { useEffect, useState } from 'react';

/** Real font readiness, with an escape hatch; never blocks interactions. */
export default function ExperienceLoader() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const finish = () => { if (active) setReady(true); };
    document.fonts.ready.then(finish, finish);
    const timeout = setTimeout(finish, 2200);
    return () => { active = false; clearTimeout(timeout); };
  }, []);
  return <div className={'experience-loader ' + (ready ? 'loaded' : '')} aria-hidden="true"><span className="loader-star">✦</span><span>A LITTLE NEW YEAR MAGIC</span></div>;
}
