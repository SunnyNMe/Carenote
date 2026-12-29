import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Shadow } from '@/constants/theme';
import { cn } from '@/lib/cn';

interface PanelProps {
  children: ReactNode;
  tone?: 'sage' | 'paper' | 'dashed';
  className?: string;
}

/** The app's card: a sage panel for the hero and grouped settings, paper for people and sheets. */
export function Panel({ children, tone = 'paper', className }: PanelProps) {
  return (
    <View
      className={cn(
        'rounded-3xl p-4 gap-3',
        tone === 'sage' ? 'bg-sage' : null,
        tone === 'paper' ? 'bg-paper border border-hairline' : null,
        tone === 'dashed' ? 'border-2 border-dashed border-moss' : null,
        className,
      )}
      style={tone === 'paper' ? { boxShadow: Shadow.card } : undefined}>
      {children}
    </View>
  );
}
