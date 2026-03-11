import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const heading = Outfit({ subsets: ['latin'], variable: '--font-heading' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: "Oba's Fruity Parfait & More | Great Refreshing Taste",
  description: "Crafting the most delicious and wholesome natural health drinks and parfaits with 100% natural ingredients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}