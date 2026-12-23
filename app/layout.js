import './globals.css';
import { Cairo } from 'next/font/google';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'تمرين أنصاريان',
  description: 'التسجيل الأسبوعي للمباراة، الدفع، وقائمة اللاعبين.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="bg-pitchDeep text-chalk font-body min-h-screen">
        {children}
      </body>
    </html>
  );
}