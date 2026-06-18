import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

export default function QuickCount({ stats, candidates }) {
    const { appSettings } = usePage().props;

    // Auto refresh every 5 seconds to make it real-time
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ only: ['stats', 'candidates'], preserveScroll: true });
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const totalVotesCast = stats.hasVoted;

    const candidatesWithPercentage = useMemo(() => {
        return candidates.map(candidate => {
            const percentage = totalVotesCast > 0 ? ((candidate.votes_count / totalVotesCast) * 100).toFixed(1) : 0;
            return { ...candidate, percentage: parseFloat(percentage) };
        });
    }, [candidates, totalVotesCast]);

    // Find highest percentage for chart scaling
    const maxPercentage = candidatesWithPercentage.length > 0 
        ? Math.max(...candidatesWithPercentage.map(c => c.percentage), 10) // minimum scale of 10%
        : 100;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-slate-900 text-white font-sans flex flex-col relative overflow-x-hidden">
            <Head title="Live Quick Count" />

            {/* Glowing background decorations */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 opacity-20 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600 opacity-20 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Navbar */}
            <nav className="bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex items-center gap-4">
                            {appSettings?.school_logo ? (
                                <img src={`/storage/${appSettings.school_logo}`} alt="Logo" className="w-12 h-12 object-contain bg-white rounded-xl p-1 shadow-lg shadow-white/10" />
                            ) : (
                                <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                </div>
                            )}
                            <div className="flex flex-col">
                                <h1 className="text-xl md:text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100 uppercase leading-none">
                                    LIVE QUICK COUNT
                                </h1>
                                <p className="text-xs md:text-sm text-indigo-300 font-medium tracking-wide">
                                    {appSettings?.school_name}
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center gap-2 bg-indigo-900/50 border border-indigo-500/30 px-4 py-2 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.3)]">
                            <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></span>
                            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">Live Data</span>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-12 relative z-10">
                {/* Stats Summary Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 p-6 md:p-8 flex items-center justify-between shadow-2xl hover:bg-white/15 transition-all">
                        <div>
                            <p className="text-xs md:text-sm font-bold text-indigo-200 uppercase tracking-widest mb-2">Total Suara Masuk</p>
                            <p className="text-5xl md:text-6xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                                {stats.hasVoted}
                            </p>
                        </div>
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-indigo-500/30 to-blue-500/30 rounded-2xl flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(79,70,229,0.2)]">
                            <svg className="w-8 h-8 md:w-10 md:h-10 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 p-6 md:p-8 flex items-center justify-between shadow-2xl hover:bg-white/15 transition-all">
                        <div>
                            <p className="text-xs md:text-sm font-bold text-blue-200 uppercase tracking-widest mb-2">Partisipasi Pemilih (DPT)</p>
                            <div className="flex items-baseline gap-2">
                                <p className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                                    {stats.totalVoters > 0 ? ((stats.hasVoted / stats.totalVoters) * 100).toFixed(1) : 0}%
                                </p>
                            </div>
                        </div>
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(52,211,153,0.2)]">
                            <svg className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Candidate Results Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    
                    {/* Visual Bar Chart Section */}
                    <div className="lg:col-span-1 bg-white/5 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.3)] border border-white/10 overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-white/10 bg-white/5">
                            <h2 className="text-xl font-black tracking-tight flex items-center gap-3">
                                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                Grafik Perolehan
                            </h2>
                        </div>
                        <div className="flex-1 p-6 md:p-8 flex items-end justify-center gap-4 sm:gap-8 min-h-[350px]">
                            {candidatesWithPercentage.length === 0 ? (
                                <p className="text-indigo-300 self-center">Belum ada data</p>
                            ) : (
                                candidatesWithPercentage.map((candidate, index) => {
                                    const isTop = index === 0 && candidate.percentage > 0;
                                    // Scale height relative to the max percentage (add 10% buffer for visual appeal)
                                    const heightScale = candidate.percentage > 0 ? (candidate.percentage / maxPercentage) * 85 : 0;
                                    
                                    return (
                                        <div key={`chart-${candidate.id}`} className="flex flex-col items-center justify-end h-full w-full max-w-[80px]">
                                            {/* Value Tooltip above bar */}
                                            <div className="mb-3 opacity-100 transition-all text-center">
                                                <span className={`text-lg sm:text-2xl font-black ${isTop ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-indigo-200'}`}>
                                                    {candidate.percentage}%
                                                </span>
                                            </div>
                                            
                                            {/* The Bar */}
                                            <div 
                                                className={`w-full rounded-t-xl transition-all duration-1000 ease-out relative overflow-hidden flex items-end justify-center pb-2 ${
                                                    isTop 
                                                    ? 'bg-gradient-to-t from-yellow-600 via-amber-500 to-yellow-300 shadow-[0_0_20px_rgba(245,158,11,0.5)]' 
                                                    : 'bg-gradient-to-t from-indigo-600 via-blue-500 to-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.3)]'
                                                }`}
                                                style={{ height: `${Math.max(heightScale, 2)}%` }} // Minimum 2% height so it's always a tiny bump
                                            >
                                                <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20 transform -skew-x-12 animate-[shimmer_2s_infinite]"></div>
                                            </div>
                                            
                                            {/* Candidate Number Below Bar */}
                                            <div className="mt-4 text-center w-full">
                                                <div className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full flex items-center justify-center font-black text-lg border-2 ${
                                                    isTop ? 'bg-amber-100 text-amber-600 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)]' : 'bg-white/10 text-white border-white/20'
                                                }`}>
                                                    {candidate.candidate_number}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>

                    {/* Detailed List Section */}
                    <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.3)] border border-white/10 overflow-hidden">
                        <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
                            <h2 className="text-xl font-black tracking-tight flex items-center gap-3">
                                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                                Detail Suara Kandidat
                            </h2>
                            <span className="text-[10px] sm:text-xs text-indigo-300/70 font-medium px-3 py-1 bg-white/5 rounded-full border border-white/10 hidden sm:inline-block">
                                Otomatis diperbarui setiap 5 detik
                            </span>
                        </div>

                        <div className="p-6">
                            {candidatesWithPercentage.length === 0 ? (
                                <div className="text-center py-16 text-indigo-300">
                                    <p className="font-medium text-lg">Belum ada data kandidat.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {candidatesWithPercentage.map((candidate, index) => {
                                        const isTop = index === 0 && candidate.percentage > 0;
                                        
                                        return (
                                            <div key={candidate.id} className="relative group bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 hover:bg-white/10 transition-colors">
                                                
                                                {/* Candidate Photo */}
                                                {candidate.photo_path ? (
                                                    <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-1 flex-shrink-0 ${isTop ? 'bg-gradient-to-br from-yellow-400 to-amber-600 shadow-[0_0_15px_rgba(251,191,36,0.3)]' : 'bg-white/10'}`}>
                                                        <img src={`/storage/${candidate.photo_path}`} alt={candidate.name} className="w-full h-full rounded-xl object-cover" />
                                                        {isTop && (
                                                            <div className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-300 to-amber-500 w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900">
                                                                <svg className="w-3 h-3 text-slate-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-2xl font-black text-white/30">{candidate.candidate_number}</span>
                                                    </div>
                                                )}

                                                {/* Candidate Info */}
                                                <div className="flex-1 text-center sm:text-left min-w-0">
                                                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-md mb-1 inline-block tracking-widest uppercase ${isTop ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'}`}>
                                                        PASLON {candidate.candidate_number}
                                                    </span>
                                                    <h3 className="text-lg sm:text-xl font-bold text-white truncate">{candidate.name}</h3>
                                                </div>

                                                {/* Votes Info */}
                                                <div className="text-center sm:text-right flex-shrink-0 w-full sm:w-auto">
                                                    <div className={`text-3xl sm:text-4xl font-black ${isTop ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]' : 'text-white'}`}>
                                                        {candidate.percentage}%
                                                    </div>
                                                    <div className="text-indigo-300 font-medium text-xs sm:text-sm mt-0.5">
                                                        <span className="font-bold text-white">{candidate.votes_count}</span> suara sah
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center pb-12">
                    <Link href={route('voter.login')} className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl backdrop-blur-md transition-all shadow-lg shadow-black/20 hover:scale-105 gap-3">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        KEMBALI KE HALAMAN UTAMA
                    </Link>
                </div>
            </main>
            
            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%) skewX(-12deg); }
                    100% { transform: translateX(200%) skewX(-12deg); }
                }
            `}</style>
        </div>
    );
}
