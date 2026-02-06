"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/axios";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import { ArrowLeft, Eye, Calendar, User as UserIcon } from "lucide-react";
import Link from "next/link";

interface Video {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    views: number;
    type: "VOD" | "LIVE_REPLAY";
    createdAt: string;
    creator: {
        id: string;
        channelName: string;
        email: string;
    };
}

export default function VideoPlayerPage() {
    const params = useParams();
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement>(null);
    const playerRef = useRef<any>(null);
    const [video, setVideo] = useState<Video | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchVideo(params.id as string);
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.dispose();
            }
        };
    }, [params.id]);

    const fetchVideo = async (id: string) => {
        try {
            const response = await api.get(`/videos/${id}`);
            setVideo(response.data);

            // Increment view count
            await api.post(`/videos/${id}/view`);
        } catch (error) {
            console.error("Error fetching video:", error);
            router.push("/videos");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (video && videoRef.current && !playerRef.current) {
            playerRef.current = videojs(videoRef.current, {
                controls: true,
                autoplay: false,
                preload: "auto",
                fluid: true,
                responsive: true,
                sources: [
                    {
                        src: video.videoUrl,
                        type: "video/mp4",
                    },
                ],
            });
        }
    }, [video]);

    if (loading) {
        return (
            <div className="min-h-screen py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="aspect-video bg-dark-800 rounded-lg mb-6 skeleton"></div>
                    <div className="h-8 bg-dark-800 rounded w-3/4 mb-4 skeleton"></div>
                    <div className="h-4 bg-dark-800 rounded w-1/2 skeleton"></div>
                </div>
            </div>
        );
    }

    if (!video) {
        return null;
    }

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link
                    href="/videos"
                    className="inline-flex items-center gap-2 text-dark-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Retour aux vidéos
                </Link>

                {/* Video Player */}
                <div className="mb-6 rounded-xl overflow-hidden bg-black">
                    <video
                        src={video.videoUrl}
                        controls
                        className="w-full aspect-video"
                        controlsList="nodownload"
                        playsInline
                        crossOrigin="anonymous"
                    >
                        Votre navigateur ne supporte pas la lecture de vidéos.
                    </video>
                </div>

                {/* Video Info */}
                <div className="card">
                    <h1 className="text-3xl font-bold mb-4">{video.title}</h1>

                    <div className="flex flex-wrap items-center gap-4 mb-6 text-dark-400">
                        <span className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            {video.views.toLocaleString()} vues
                        </span>
                        <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(video.createdAt).toLocaleDateString("fr-FR", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </span>
                        {video.type === "LIVE_REPLAY" && (
                            <span className="badge-live">REPLAY</span>
                        )}
                    </div>

                    {/* Creator Info */}
                    <Link
                        href={`/creator/${video.creator.id}`}
                        className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors mb-6"
                    >
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                            <UserIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="font-semibold">{video.creator.channelName}</p>
                            <p className="text-sm text-dark-400">Créateur</p>
                        </div>
                    </Link>

                    {/* Description */}
                    {video.description && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Description</h2>
                            <p className="text-dark-300 whitespace-pre-wrap">
                                {video.description}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
