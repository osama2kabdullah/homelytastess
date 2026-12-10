import "../style.css";
import "swiper/css";
import "yet-another-react-lightbox/styles.css";

export const metadata = {
  title: "ঘরোয়া স্বাদ — খাঁটি ও স্বাস্থ্যসম্মত কুমড়াবড়ি",
  description: "খাঁটি চাল কুমড়া ও ডাল দিয়ে তৈরি কুমড়াবড়ি। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}