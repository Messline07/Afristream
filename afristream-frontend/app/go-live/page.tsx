"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/axios";
import { Radio, Copy, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";

export default function GoLivePage() {
    const router = useRouter();
    const { isCreator } = useAuth();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [streamKey, setStreamKey] = useState("");
    const [liveId, setLiveId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    if (!isCreator) {
        router.push("/");
        return null;
    }

    const handleCreateLive = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/lives/create", {
                title,
                description,
            });

            setStreamKey(response.data.streamKey);
            setLiveId(response.data.id);
        } catch (err: any) {
            setError(err.response?.data?.message || "Échec de la création du live");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const rtmpUrl = process.env.NEXT_PUBLIC_RTMP_URL || "rtmp://localhost:1935/live";

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                            <Radio className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold">Lancer un Live</h1>
                    </div>
                    <p className="text-dark-400">
                        Diffusez en direct à votre audience
                    </p>
                </div>

                {!streamKey ? (
                    <div className="card">
                        <form onSubmit={handleCreateLive} className="space-y-6">
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-red-500 text-sm">{error}</p>
                                </div>
                            )}

                            <div>
                                <label htmlFor="title" className="block text-sm font-medium mb-2">
                                    Titre du live *
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="input-field"
                                    placeholder="Ex: Session de gaming en direct"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="description" className="block text-sm font-medium mb-2">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="input-field min-h-[100px] resize-none"
                                    placeholder="Décrivez votre live..."
                                    disabled={loading}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Création..." : "Créer le live"}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Success Message */}
                        <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-6 flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-green-500 mb-1">Live créé avec succès !</h3>
                                <p className="text-sm text-dark-300">
                                    Utilisez les informations ci-dessous pour configurer OBS Studio
                                </p>
                            </div>
                        </div>

                        {/* Stream Configuration */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6">Configuration OBS Studio</h2>

                            <div className="space-y-4">
                                {/* RTMP URL */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        URL du serveur (RTMP)
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={rtmpUrl}
                                            readOnly
                                            className="input-field flex-1 font-mono text-sm"
                                        />
                                        <button
                                            onClick={() => copyToClipboard(rtmpUrl)}
                                            className="btn-secondary px-4"
                                        >
                                            {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Stream Key */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Clé de stream (Stream Key)
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={streamKey}
                                            readOnly
                                            className="input-field flex-1 font-mono text-sm"
                                        />
                                        <button
                                            onClick={() => copyToClipboard(streamKey)}
                                            className="btn-secondary px-4"
                                        >
                                            {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    <p className="text-xs text-dark-400 mt-2">
                                        ⚠️ Ne partagez jamais cette clé publiquement
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Instructions */}
                        <div className="card">
                            <h2 className="text-xl font-bold mb-4">Instructions</h2>
                            <ol className="space-y-3 text-dark-300">
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                                    <span>Ouvrez OBS Studio sur votre ordinateur</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                                    <span>Allez dans Paramètres → Stream</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                                    <span>Sélectionnez "Custom" comme service</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">4</span>
                                    <span>Collez l'URL du serveur et la clé de stream</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">5</span>
                                    <span>Cliquez sur "Démarrer le streaming"</span>
                                </li>
                            </ol>

                            <div className="mt-6 pt-6 border-t border-dark-800">
                                <a
                                    href="https://obsproject.com/download"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Télécharger OBS Studio
                                </a>
                            </div>
                        </div>

                        {/* View Live Button */}
                        <button
                            onClick={() => router.push(`/live/${liveId}`)}
                            className="btn-primary w-full"
                        >
                            Voir la page du live
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
