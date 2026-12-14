import './globals.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import UserLayoutWrapper from './components/UserLayoutWrapper';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'SubHub BD — Trusted Digital Subscriptions in Bangladesh',
  description:
    'Bangladesh’s trusted source for genuine digital subscriptions, streaming, AI tools, design software, and instant top-ups.',
  keywords:
    'SubHub BD, Product Hub BD, Digital Subscriptions Bangladesh, Netflix 4K BD, ChatGPT Plus BD, Canva Pro, YouTube Premium, bKash Nagad',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..800;1,9..40,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
          backgroundColor: '#FAFAFA',
          color: '#0F172A',
        }}
      >
        <AuthProvider>
          <CartProvider>
            <UserLayoutWrapper>
              <main className="min-h-screen">{children}</main>
            </UserLayoutWrapper>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
