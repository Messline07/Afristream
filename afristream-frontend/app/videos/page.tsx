"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { Play, Clock, Eye, Radio } from "lucide-react";

interface Video {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    videoUrl: string;
    views: number;
    duration: number;
    type: "VOD" | "LIVE_REPLAY";
    createdAt: string;
    creator: {
        id: string;
        channelName: string;
    };
}

export default function VideosPage() {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<"ALL" | "VOD" | "REPLAY">("ALL");

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            const response = await api.get("/videos");
            setVideos(response.data);
        } catch (error) {
            console.error("Error fetching videos:", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredVideos = videos.filter((video) => {
        if (filter === "ALL") return true;
        if (filter === "VOD") return video.type === "VOD";
        if (filter === "REPLAY") return video.type === "LIVE_REPLAY";
        return true;
    });

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const formatViews = (views: number) => {
        if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
        if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
        return views.toString();
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">Vidéos</h1>

                    {/* Filters */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => setFilter("ALL")}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === "ALL"
                                    ? "bg-primary-600 text-white"
                                    : "bg-dark-800 text-dark-300 hover:bg-dark-700"
                                }`}
                        >
                            Tout
                        </button>
                        <button
                            onClick={() => setFilter("VOD")}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === "VOD"
                                    ? "bg-primary-600 text-white"
                                    : "bg-dark-800 text-dark-300 hover:bg-dark-700"
                                }`}
                        >
                            Vidéos
                        </button>
                        <button
                            onClick={() => setFilter("REPLAY")}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === "REPLAY"
                                    ? "bg-primary-600 text-white"
                                    : "bg-dark-800 text-dark-300 hover:bg-dark-700"
                                }`}
                        >
                            Replays
                        </button>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-video bg-dark-800 rounded-lg mb-3 skeleton"></div>
                                <div className="h-4 bg-dark-800 rounded w-3/4 mb-2 skeleton"></div>
                                <div className="h-3 bg-dark-800 rounded w-1/2 skeleton"></div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Videos Grid */}
                {!loading && filteredVideos.length === 0 && (
                    <div className="text-center py-20">
                        <Play className="w-16 h-16 text-dark-600 mx-auto mb-4" />
                        <p className="text-xl text-dark-400">Aucune vidéo disponible</p>
                    </div>
                )}

                {!loading && filteredVideos.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredVideos.map((video) => (
                            <Link
                                key={video.id}
                                href={`/videos/${video.id}`}
                                className="group animate-fade-in"
                            >
                                <div className="card-hover p-0 overflow-hidden">
                                    {/* Thumbnail */}
                                    <div className="relative aspect-video bg-dark-800">
                                        {video.thumbnailUrl ? (
                                            <img
                                                src={video.thumbnailUrl}
                                                alt={video.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Play className="w-12 h-12 text-dark-600" />
                                            </div>
                                        )}

                                        {/* Duration Badge */}
                                        {video.duration > 0 && (
                                            <div className="absolute bottom-2 right-2 bg-dark-950/90 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {formatDuration(video.duration)}
                                            </div>
                                        )}

                                        {/* Type Badge */}
                                        {video.type === "LIVE_REPLAY" && (
                                            <div className="absolute top-2 left-2 bg-primary-600/90 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                                                <Radio className="w-3 h-3" />
                                                REPLAY
                                            </div>
                                        )}

                                        {/* Play Overlay */}
                                        <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all flex items-center justify-center">
                                            <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all">
                                                <Play className="w-6 h-6 text-white ml-1" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-4">
                                        <h3 className="font-semibold mb-1 line-clamp-2 group-hover:text-primary-400 transition-colors">
                                            {video.title}
                                        </h3>
                                        <p className="text-sm text-dark-400 mb-2">
                                            {video.creator.channelName}
                                        </p>
                                        <div className="flex items-center gap-3 text-xs text-dark-500">
                                            <span className="flex items-center gap-1">
                                                <Eye className="w-3 h-3" />
                                                {formatViews(video.views)} vues
                                            </span>
                                            <span>•</span>
                                            <span>
                                                {new Date(video.createdAt).toLocaleDateString("fr-FR")}
                                            </span>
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
