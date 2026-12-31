import type { ReactNode } from 'react';

export default function CinematicText({ text, characters = false }: { text: string; characters?: boolean }) {
  const content: ReactNode = characters
    ? Array.from(text).map((letter, index) => <span className="kinetic-letter" key={index}>{letter === ' ' ? '\u00a0' : letter}</span>)
    : text.split(' ').map((word, index) => <span className="word-mask" key={index}><span className="kinetic-word">{word}</span>{' '}</span>);
  return <span className={characters ? 'kinetic-title' : 'kinetic-text'} aria-label={text}><span aria-hidden="true">{content}</span></span>;
}
