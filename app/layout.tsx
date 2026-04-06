import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Yenigist Specialty | Premium Dental Care',
  description: 'Cinematic, high-end dental care at Yenigist Specialty in Addis Ababa.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-[#ECF1F5] text-[#121313] font-sans antialiased selection:bg-[#00B050] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
