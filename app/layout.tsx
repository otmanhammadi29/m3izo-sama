import type {Metadata} from 'next';
import { Bebas_Neue, Amiri, Noto_Sans_JP, JetBrains_Mono, Geist } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/ui/LenisProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { GrainOverlay } from '@/components/ui/GrainOverlay';
import { NavBar } from '@/components/ui/NavBar';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
});

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic', 'latin'],
  variable: '--font-amiri',
});

const notoSansJp = Noto_Sans_JP({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

export const metadata: Metadata = {
  title: 'M3IZO SAMA | معيزو ساما · メイゾ様',
  description: 'Where the Souk Meets the Dojo. A premium Moroccan-Japanese fusion café in Fes.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${amiri.variable} ${notoSansJp.variable} ${jetBrainsMono.variable} ${geistSans.variable}`}>
      <body suppressHydrationWarning className="font-body overflow-x-hidden antialiased bg-bone text-ink">
        <LenisProvider>
          <CustomCursor />
          <GrainOverlay />
          <NavBar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
