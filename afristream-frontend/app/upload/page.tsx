"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/axios";
import { Upload as UploadIcon, Video, FileVideo, AlertCircle } from "lucide-react";

export default function UploadPage() {
    const router = useRouter();
    const { isCreator } = useAuth();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState("");

    if (!isCreator) {
        router.push("/");
        return null;
    }

    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 500 * 1024 * 1024) {
                setError("La vidéo ne doit pas dépasser 500 MB");
                return;
            }
            setVideoFile(file);
            setError("");
        }
    };

    const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setThumbnailFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!videoFile) {
            setError("Veuillez sélectionner une vidéo");
            return;
        }

        setUploading(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("video", videoFile);
            if (thumbnailFile) {
                formData.append("thumbnail", thumbnailFile);
            }

            const response = await api.post("/videos/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / (progressEvent.total || 1)
                    );
                    setProgress(percentCompleted);
                },
            });

            router.push(`/videos/${response.data.id}`);
        } catch (err: any) {
            setError(err.response?.data?.message || "Échec de l'upload");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                            <UploadIcon className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold">Uploader une vidéo</h1>
                    </div>
                    <p className="text-dark-400">
                        Partagez votre contenu avec votre audience
                    </p>
                </div>

                <div className="card">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                <p className="text-red-500 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Title */}
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium mb-2">
                                Titre de la vidéo *
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="input-field"
                                placeholder="Donnez un titre accrocheur à votre vidéo"
                                required
                                disabled={uploading}
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="input-field min-h-[120px] resize-none"
                                placeholder="Décrivez votre vidéo..."
                                disabled={uploading}
                            />
                        </div>

                        {/* Video File */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Fichier vidéo * (max 500 MB)
                            </label>
                            <div className="relative">
                                <input
                                    type="file"
                                    accept="video/mp4,video/webm"
                                    onChange={handleVideoChange}
                                    className="hidden"
                                    id="video-upload"
                                    disabled={uploading}
                                />
                                <label
                                    htmlFor="video-upload"
                                    className="flex items-center justify-center gap-3 p-8 border-2 border-dashed border-dark-700 rounded-lg hover:border-primary-500 transition-colors cursor-pointer"
                                >
                                    {videoFile ? (
                                        <div className="text-center">
                                            <FileVideo className="w-12 h-12 text-primary-500 mx-auto mb-2" />
                                            <p className="font-semibold">{videoFile.name}</p>
                                            <p className="text-sm text-dark-400">
                                                {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <Video className="w-12 h-12 text-dark-600 mx-auto mb-2" />
                                            <p className="font-semibold">Cliquez pour sélectionner une vidéo</p>
                                            <p className="text-sm text-dark-400">MP4 ou WebM</p>
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>

                        {/* Thumbnail */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Miniature (optionnel)
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleThumbnailChange}
                                className="input-field"
                                disabled={uploading}
                            />
                            {thumbnailFile && (
                                <p className="text-sm text-dark-400 mt-2">
                                    {thumbnailFile.name}
                                </p>
                            )}
                        </div>

                        {/* Progress Bar */}
                        {uploading && (
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span>Upload en cours...</span>
                                    <span>{progress}%</span>
                                </div>
                                <div className="w-full bg-dark-800 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-primary-600 to-primary-500 h-full transition-all duration-300"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={uploading || !videoFile}
                            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploading ? `Upload en cours... ${progress}%` : "Publier la vidéo"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
