import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Success({ voter }) {
    const { appSettings } = usePage().props;

    useEffect(() => {
        // Trigger confetti animation on load
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-indigo-900 flex flex-col justify-center items-center px-4 relative overflow-hidden">
            <Head title="Terima Kasih" />

            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center relative z-10 transform hover:scale-105 transition-transform duration-500 border-4 border-indigo-200">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                    <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                
                <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">Terima Kasih!</h1>
                <p className="text-xl text-indigo-600 font-semibold mb-6">Suara Anda Telah Direkam</p>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-100">
                    <p className="text-gray-600 mb-2">Terima kasih <strong>{voter.name}</strong> atas partisipasi Anda dalam Pemilihan Ketua OSIS {appSettings?.school_name}.</p>
                    <p className="text-sm text-gray-500 mt-4">Satu suara sangat berharga untuk masa depan sekolah kita.</p>
                </div>
                
                <div className="flex flex-col space-y-3">
                    <Link 
                        href={route('voting.quickCount')} 
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-md"
                    >
                        Lihat Quick Count
                    </Link>
                    
                    <Link 
                        href={route('voter.logout')} 
                        method="post" 
                        as="button"
                        className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-bold py-4 px-6 rounded-xl transition-colors"
                    >
                        Keluar & Selesai
                    </Link>
                </div>
            </div>
        </div>
    );
}
