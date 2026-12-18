import { Metadata } from 'next';
import { NeveNevischiaClient } from './NeveNevischiaClient';

export const metadata: Metadata = {
  title: 'Neve nevischia - PoeSong',
  description: 'Neve nevischia, una poesong di Natale di PoeSong.',
  alternates: {
    canonical: 'https://poesong.it/neve-nevischia',
  },
  openGraph: {
    title: 'Neve nevischia - PoeSong',
    description: 'Una poesong di Natale di PoeSong.',
    url: 'https://poesong.it/neve-nevischia',
  },
};

export default function NeveNevischiaPage() {
  return <NeveNevischiaClient />;
}
