'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useDebounce } from '@/hooks/use-debounce';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
  autoExpand?: boolean;
}

export default function SearchBar({
  onSearch,
  placeholder = 'Search products, shops...',
  className,
  autoExpand = true,
}: SearchBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    onSearch?.(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onSearch?.(query);
      inputRef.current?.blur();
    },
    [query, onSearch]
  );

  const handleClose = useCallback(() => {
    setIsExpanded(false);
    setQuery('');
  }, []);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('relative flex items-center', className)}
    >
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="expanded"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex items-center bg-dark-card/80 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden focus-within:border-rose-gold/40"
          >
            <FiSearch className="ml-3 text-muted-gray shrink-0" size={16} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="flex-1 bg-transparent px-2.5 py-2 text-sm text-warm-white placeholder:text-muted-gray outline-none min-w-0"
            />
            <button
              type="button"
              onClick={handleClose}
              className="p-2 text-muted-gray hover:text-warm-white transition-colors cursor-pointer"
            >
              <FiX size={16} />
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="collapsed"
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => autoExpand && setIsExpanded(true)}
            className="p-2.5 text-muted-gray hover:text-warm-white transition-colors cursor-pointer rounded-xl hover:bg-white/5"
          >
            <FiSearch size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </form>
  );
}
