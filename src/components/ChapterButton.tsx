import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

export default function ChapterButton({ children, onClick, disabled = false, icon }: {
  children: ReactNode; onClick: () => void; disabled?: boolean; icon?: ReactNode;
}) {
  return <motion.button className="primary-button" whileTap={{ scale: .96 }} onClick={onClick} disabled={disabled}>
    <span>{children}</span>{icon ?? <ArrowRight size={17} />}
  </motion.button>;
}
