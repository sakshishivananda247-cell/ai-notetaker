import "./globals.css";
import { NotesProvider } from "@/context/NotesContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "StudyBuddy AI: AI notetaker",
  description: "Write notes, then let AI summarize them, pull out action items and quiz you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NotesProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        </NotesProvider>
      </body>
    </html>
  );
}
