import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/contexts/AuthContext";

export const metadata: Metadata = {
    title: "Afristream - Streaming Platform",
    description: "Watch and stream African content - Live streaming, VOD, and more",
    keywords: ["streaming", "video", "live", "afristream", "african content"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;

}>) {
    return (
        <html lang="fr">
            <body>
                <AuthProvider>
                    <div className="min-h-screen bg-dark-950">
                        <Navbar />
                        <main className="pt-16">
                            {children}
                        </main>
                    </div>
                </AuthProvider>
            </body>
        </html>
    );
}
