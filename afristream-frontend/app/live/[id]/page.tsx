"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/axios";
import Hls from "hls.js";
import { ArrowLeft, Eye, Radio as RadioIcon, User as UserIcon } from "lucide-react";
import Link from "next/link";

interface Live {
    id: string;
    title: string;
    description: string;
    status: "OFFLINE" | "LIVE" | "ENDED";
    hlsUrl: string;
    viewers: number;
    startedAt: string;
    creator: {
        id: string;
        channelName: string;
    };
}

export default function LivePlayerPage() {
    const params = useParams();
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<Hls | null>(null);
    const [live, setLive] = useState<Live | null>(null);
    const [loading, setLoading] = useState(true);
    const [viewers, setViewers] = useState(0);

    useEffect(() => {
        if (params.id) {
            fetchLive(params.id as string);
        }

        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }
        };
    }, [params.id]);

    useEffect(() => {
        if (live && live.status === "LIVE") {
            // Poll for viewer count every 5 seconds
            const interval = setInterval(() => {
                updateViewers();
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [live]);

    const fetchLive = async (id: string) => {
        try {
            const response = await api.get(`/lives/${id}`);
            const liveData = response.data;
            setLive(liveData);
            setViewers(liveData.viewers);

            if (liveData.status === "ENDED") {
                // Redirect to replay if available
                router.push("/videos");
            }
        } catch (error) {
            console.error("Error fetching live:", error);
            router.push("/lives");
        } finally {
            setLoading(false);
        }
    };

    const updateViewers = async () => {
        try {
            const response = await api.get(`/lives/${params.id}`);
            setViewers(response.data.viewers);
        } catch (error) {
            console.error("Error updating viewers:", error);
        }
    };

    useEffect(() => {
        if (live && live.status === "LIVE" && videoRef.current) {
            const video = videoRef.current;
            const baseHlsUrl = process.env.NEXT_PUBLIC_HLS_URL || 'http://localhost:8080/hls';
            const hlsUrl = live.hlsUrl.startsWith('http') ? live.hlsUrl : `${baseHlsUrl}${live.hlsUrl}`;

            if (Hls.isSupported()) {
                const hls = new Hls({
                    enableWorker: true,
                    lowLatencyMode: true,
                });

                hls.loadSource(hlsUrl);
                hls.attachMedia(video);

                hls.on(Hls.Events.MANIFEST_PARSED, () => {
                    video.play();
                });

                hls.on(Hls.Events.ERROR, (event, data) => {
                    console.error("HLS error:", data);
                });

                hlsRef.current = hls;
            } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
                // Native HLS support (Safari)
                video.src = hlsUrl;
                video.addEventListener("loadedmetadata", () => {
                    video.play();
                });
            }
        }
    }, [live]);

    if (loading) {
        return (
            <div className="min-h-screen py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="aspect-video bg-dark-800 rounded-lg mb-6 skeleton"></div>
                    <div className="h-8 bg-dark-800 rounded w-3/4 mb-4 skeleton"></div>
                </div>
            </div>
        );
    }

    if (!live || live.status !== "LIVE") {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <RadioIcon className="w-16 h-16 text-dark-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Ce live n'est plus disponible</h2>
                    <p className="text-dark-400 mb-6">
                        La diffusion est terminée ou n'a pas encore commencé
                    </p>
                    <Link href="/lives" className="btn-primary">
                        Voir les lives en cours
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link
                    href="/lives"
                    className="inline-flex items-center gap-2 text-dark-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Retour aux lives
                </Link>

                {/* Live Player */}
                <div className="mb-6 rounded-xl overflow-hidden bg-dark-900 relative">
                    <video
                        ref={videoRef}
                        className="w-full aspect-video"
                        controls
                        playsInline
                        muted={false}
                    />

                    {/* Live Indicator */}
                    <div className="absolute top-4 left-4 badge-live">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        EN DIRECT
                    </div>

                    {/* Viewers Count */}
                    <div className="absolute top-4 right-4 bg-dark-950/90 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                        <Eye className="w-5 h-5 text-red-500" />
                        <span className="font-bold text-lg">{viewers}</span>
                        <span className="text-dark-400 text-sm">spectateurs</span>
                    </div>
                </div>

                {/* Live Info */}
                <div className="card">
                    <div className="flex items-start justify-between mb-4">
                        <h1 className="text-3xl font-bold">{live.title}</h1>
                    </div>

                    {/* Creator Info */}
                    <Link
                        href={`/creator/${live.creator.id}`}
                        className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors mb-6"
                    >
                        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                            <UserIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="font-semibold">{live.creator.channelName}</p>
                            <p className="text-sm text-dark-400">En direct</p>
                        </div>
                    </Link>

                    {/* Description */}
                    {live.description && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3">À propos</h2>
                            <p className="text-dark-300 whitespace-pre-wrap">
                                {live.description}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
