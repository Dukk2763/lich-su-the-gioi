import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  hidden?: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  hidden = false,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hidden || !visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Lên đầu trang"
      title="Cuộn lên đầu trang"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg bg-[#191815]/95 hover:bg-[#23211c] text-stone-200 hover:text-amber-300 font-semibold text-xs border border-stone-700/90 hover:border-amber-500/50 shadow-lg backdrop-blur-sm transition-colors cursor-pointer"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <ArrowUp className="w-3.5 h-3.5" />
      <span>Đầu trang</span>
    </button>
  );
};
