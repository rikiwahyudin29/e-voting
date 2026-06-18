import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useMemo, useEffect } from 'react';

export default function Dashboard({ auth, stats, candidates }) {
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ only: ['stats', 'candidates'] });
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const totalVotesCast = stats.hasVoted;

    // Calculate percentage for each candidate
    const candidatesWithPercentage = useMemo(() => {
        return candidates.map(candidate => {
            const percentage = totalVotesCast > 0 ? ((candidate.votes_count / totalVotesCast) * 100).toFixed(1) : 0;
            return { ...candidate, percentage };
        });
    }, [candidates, totalVotesCast]);

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-bold leading-tight text-indigo-900">Dashboard Quick Count</h2>}
        >
            <Head title="Dashboard" />

            {/* Statistics Cards */}
            {/* Welcome & Stats Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Total DPT Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-500 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </div>
                        <span className="text-xs font-bold text-gray-400">Total Daftar</span>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-3xl font-black text-gray-800">{stats.totalVoters}</h3>
                        <p className="text-sm font-semibold text-gray-500 mt-1">Total Pemilih Tetap</p>
                    </div>
                </div>

                {/* Suara Masuk Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <span className="text-xs font-bold text-gray-400">Suara Masuk</span>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-3xl font-black text-gray-800">{stats.hasVoted}</h3>
                        <p className="text-sm font-semibold text-gray-500 mt-1">Sudah Mencoblos</p>
                    </div>
                </div>

                {/* Belum Memilih Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div className="flex justify-between items-start">
                        <div className="w-12 h-12 rounded-xl bg-green-100 text-green-500 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <span className="text-xs font-bold text-gray-400">Belum Vote</span>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-3xl font-black text-gray-800">{stats.notVoted}</h3>
                        <p className="text-sm font-semibold text-gray-500 mt-1">Belum Mencoblos</p>
                    </div>
                </div>
            </div>

            {/* Laporan & Cetak Section */}
            <div className="mb-8 bg-white overflow-hidden shadow-sm sm:rounded-2xl border border-gray-100">
                <div className="p-6 md:p-8 bg-indigo-50 border-b border-indigo-100 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-indigo-900">Laporan & Dokumen Pemilihan</h3>
                </div>
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <a href={route('reports.berita_acara')} target="_blank" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all shadow-sm hover:shadow-md hover:-translate-y-1 group">
                        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                        </div>
                        <span className="font-bold text-gray-800">Cetak Berita Acara (PDF)</span>
                        <span className="text-xs text-gray-500 mt-1">Laporan resmi hasil pemilihan</span>
                    </a>
                    
                    <a href={route('reports.hasil_pemilihan')} target="_blank" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all shadow-sm hover:shadow-md hover:-translate-y-1 group">
                        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        </div>
                        <span className="font-bold text-gray-800">Hasil Pemilihan (PDF)</span>
                        <span className="text-xs text-gray-500 mt-1">Grafik & persentase</span>
                    </a>

                    <a href={route('reports.kartu_pemilih')} target="_blank" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all shadow-sm hover:shadow-md hover:-translate-y-1 group">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path></svg>
                        </div>
                        <span className="font-bold text-gray-800">Cetak Kartu Pemilih</span>
                        <span className="text-xs text-gray-500 mt-1">Berisi PIN/Kode Login</span>
                    </a>

                    <a href={route('reports.daftar_hadir')} target="_blank" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all shadow-sm hover:shadow-md hover:-translate-y-1 group">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                        </div>
                        <span className="font-bold text-gray-800">Cetak Daftar Hadir</span>
                        <span className="text-xs text-gray-500 mt-1">Formulir tanda tangan (Per Kelas)</span>
                    </a>
                </div>
            </div>

            {/* Quick Count Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">Hasil Perolehan Suara (Live)</h3>
                    <div className="flex items-center space-x-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-semibold animate-pulse">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span>Real-time</span>
                    </div>
                </div>

                {candidatesWithPercentage.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        <p>Belum ada kandidat yang terdaftar.</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {candidatesWithPercentage.map((candidate, index) => (
                            <div key={candidate.id} className="relative">
                                <div className="flex justify-between items-end mb-2">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-800 font-bold flex items-center justify-center mr-4 text-lg border-2 border-indigo-200">
                                            {candidate.candidate_number}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">{candidate.name}</h4>
                                            <p className="text-sm text-gray-500">Total Suara: <span className="font-semibold text-gray-800">{candidate.votes_count}</span></p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-black text-indigo-700">{candidate.percentage}%</span>
                                    </div>
                                </div>
                                
                                {/* Progress Bar */}
                                <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden shadow-inner">
                                    <div 
                                        className="bg-indigo-600 h-4 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                                        style={{ width: `${candidate.percentage}%` }}
                                    >
                                        <div className="absolute top-0 left-0 right-0 bottom-0 bg-white opacity-20 transform -skew-x-12 animate-[shimmer_2s_infinite]"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%) skewX(-12deg); }
                    100% { transform: translateX(200%) skewX(-12deg); }
                }
            `}</style>

        </AuthenticatedLayout>
    );
}
