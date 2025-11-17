import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Parrot Roast Lounge",
  description: "Hyper-realistic sarcastic parrot experience in 4K."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
