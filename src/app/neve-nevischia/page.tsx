import { Metadata } from 'next';
import { NeveNevischiaClient } from './NeveNevischiaClient';

export const metadata: Metadata = {
  title: 'Canto di Natale - PoeSong',
  description: 'Canto di Natale, una poesong di Natale di PoeSong.',
  alternates: {
    canonical: 'https://poesong.it/neve-nevischia',
  },
  openGraph: {
    title: 'Canto di Natale - PoeSong',
    description: 'Una poesong di Natale di PoeSong.',
    url: 'https://poesong.it/neve-nevischia',
  },
};

export default function NeveNevischiaPage() {
  return <NeveNevischiaClient />;
}
