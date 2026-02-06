"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Video, User, LogOut, Upload, Radio, Crown } from "lucide-react";

export default function Navbar() {
    const { user, logout, isAuthenticated, isCreator, isPremium } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-dark-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Video className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                            Afristream
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/videos"
                            className="text-dark-300 hover:text-white transition-colors flex items-center gap-2"
                        >
                            <Video className="w-4 h-4" />
                            Vidéos
                        </Link>

                        <Link
                            href="/lives"
                            className="text-dark-300 hover:text-white transition-colors flex items-center gap-2"
                        >
                            <Radio className="w-4 h-4" />
                            Lives
                        </Link>

                        {isCreator && (
                            <>
                                <Link
                                    href="/upload"
                                    className="text-dark-300 hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <Upload className="w-4 h-4" />
                                    Upload
                                </Link>
                                <Link
                                    href="/go-live"
                                    className="text-dark-300 hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <Radio className="w-4 h-4" />
                                    Go Live
                                </Link>
                            </>
                        )}
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-4">
                        {!isAuthenticated ? (
                            <>
                                <Link href="/login" className="text-dark-300 hover:text-white transition-colors">
                                    Connexion
                                </Link>
                                <Link href="/register" className="btn-primary">
                                    S&apos;inscrire
                                </Link>
                            </>
                        ) : (
                            <>
                                {isPremium && (
                                    <span className="badge-premium">
                                        <Crown className="w-3 h-3" />
                                        Premium
                                    </span>
                                )}

                                <Link
                                    href="/profile"
                                    className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors"
                                >
                                    <User className="w-5 h-5" />
                                    <span className="hidden sm:inline">{user?.email}</span>
                                </Link>

                                <button
                                    onClick={logout}
                                    className="flex items-center gap-2 text-dark-300 hover:text-primary-500 transition-colors"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span className="hidden sm:inline">Déconnexion</span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
