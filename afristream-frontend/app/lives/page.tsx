"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { Radio, Eye, User as UserIcon, Play } from "lucide-react";

interface Live {
    id: string;
    title: string;
    description: string;
    status: "OFFLINE" | "LIVE" | "ENDED";
    viewers: number;
    thumbnailUrl: string;
    startedAt: string;
    creator: {
        id: string;
        channelName: string;
    };
}

export default function LivesPage() {
    const [lives, setLives] = useState<Live[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLives();

        // Poll for live updates every 10 seconds
        const interval = setInterval(fetchLives, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchLives = async () => {
        try {
            const response = await api.get("/lives");
            setLives(response.data);
        } catch (error) {
            console.error("Error fetching lives:", error);
        } finally {
            setLoading(false);
        }
    };

    const activeLives = lives.filter((live) => live.status === "LIVE");

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                        <Radio className="w-10 h-10 text-red-500" />
                        Lives en cours
                    </h1>
                    <p className="text-dark-400">
                        Regardez des diffusions en direct de vos créateurs préférés
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-video bg-dark-800 rounded-lg mb-3 skeleton"></div>
                                <div className="h-4 bg-dark-800 rounded w-3/4 mb-2 skeleton"></div>
                                <div className="h-3 bg-dark-800 rounded w-1/2 skeleton"></div>
                            </div>
                        ))}
                    </div>
                )}

                {/* No Lives */}
                {!loading && activeLives.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Radio className="w-10 h-10 text-dark-600" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Aucun live en cours</h2>
                        <p className="text-dark-400 mb-8">
                            Revenez plus tard pour découvrir de nouvelles diffusions
                        </p>
                        <Link href="/videos" className="btn-primary inline-flex items-center gap-2">
                            <Play className="w-5 h-5" />
                            Voir les vidéos
                        </Link>
                    </div>
                )}

                {/* Lives Grid */}
                {!loading && activeLives.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activeLives.map((live) => (
                            <Link
                                key={live.id}
                                href={`/live/${live.id}`}
                                className="group animate-fade-in"
                            >
                                <div className="card-hover p-0 overflow-hidden">
                                    {/* Thumbnail */}
                                    <div className="relative aspect-video bg-dark-800">
                                        {live.thumbnailUrl ? (
                                            <img
                                                src={live.thumbnailUrl}
                                                alt={live.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Radio className="w-12 h-12 text-dark-600" />
                                            </div>
                                        )}

                                        {/* Live Badge */}
                                        <div className="absolute top-3 left-3 badge-live">
                                            <span className="w-2 h-2 bg-white rounded-full"></span>
                                            LIVE
                                        </div>

                                        {/* Viewers Count */}
                                        <div className="absolute bottom-3 right-3 bg-dark-950/90 px-3 py-1.5 rounded-lg flex items-center gap-2">
                                            <Eye className="w-4 h-4 text-red-500" />
                                            <span className="font-semibold">{live.viewers}</span>
                                        </div>

                                        {/* Play Overlay */}
                                        <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all flex items-center justify-center">
                                            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all">
                                                <Play className="w-8 h-8 text-white ml-1" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-4">
                                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
                                            {live.title}
                                        </h3>

                                        <div className="flex items-center gap-2 text-dark-400">
                                            <UserIcon className="w-4 h-4" />
                                            <span className="text-sm">{live.creator.channelName}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
