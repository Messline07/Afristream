import Link from "next/link";
import { Play, TrendingUp, Video, Zap } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-950 to-dark-950"></div>
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                    <div className="text-center animate-fade-in">
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600 bg-clip-text text-transparent">
                            Afristream
                        </h1>
                        <p className="text-2xl md:text-3xl text-dark-300 mb-8">
                            La plateforme de streaming africaine
                        </p>
                        <p className="text-lg text-dark-400 mb-12 max-w-2xl mx-auto">
                            Découvrez du contenu exclusif, regardez des lives en temps réel,
                            et soutenez vos créateurs préférés.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link href="/videos" className="btn-primary inline-flex items-center gap-2">
                                <Play className="w-5 h-5" />
                                Explorer les vidéos
                            </Link>
                            <Link href="/register" className="btn-secondary inline-flex items-center gap-2">
                                <Zap className="w-5 h-5" />
                                Devenir créateur
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-dark-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-16">
                        Pourquoi Afristream ?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="card-hover text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Video className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Vidéos à la demande</h3>
                            <p className="text-dark-400">
                                Accédez à une bibliothèque riche de contenus africains disponibles 24/7.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="card-hover text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Play className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Live Streaming</h3>
                            <p className="text-dark-400">
                                Regardez et diffusez des événements en direct avec une qualité HD.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="card-hover text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <TrendingUp className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Soutenez les créateurs</h3>
                            <p className="text-dark-400">
                                Abonnez-vous et accédez à du contenu premium via Mobile Money.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass-effect rounded-2xl p-12">
                        <h2 className="text-4xl font-bold mb-6">
                            Prêt à commencer ?
                        </h2>
                        <p className="text-xl text-dark-300 mb-8">
                            Rejoignez des milliers de créateurs et spectateurs sur Afristream
                        </p>
                        <Link href="/register" className="btn-primary inline-flex items-center gap-2">
                            Créer un compte gratuitement
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
