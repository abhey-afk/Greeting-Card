import Spark, { type SparkMood } from './Spark';

/** Spark with an in-flow speech bubble, so it can never cover content. */
export default function SparkSays({ mood, text, size = 92, className = '' }: { mood: SparkMood; text?: string; size?: number; className?: string }) {
  return <div className={'spark-says ' + className}>
    <Spark mood={mood} size={size} />
    <p className={'speech-bubble ' + (text ? '' : 'is-empty')} role="status" aria-live="polite">{text && <span key={text}>{text}</span>}</p>
  </div>;
}
