import { Metadata } from 'next';
import { NeveNevischiaClient } from './NeveNevischiaClient';

export const metadata: Metadata = {
  title: 'Canto di Natale - PoeSong',
  description: 'Canto di Natale, una poesong di Natale di PoeSong.',
  alternates: {
    canonical: 'https://poesong.it/canto-di-natale',
  },
  openGraph: {
    title: 'Canto di Natale - PoeSong',
    description: 'Una poesong di Natale di PoeSong.',
    url: 'https://poesong.it/canto-di-natale',
  },
};

export default function NeveNevischiaPage() {
  return <NeveNevischiaClient />;
}
