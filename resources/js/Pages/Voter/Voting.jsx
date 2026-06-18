import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Voting({ voter, candidates, electionMessage, flash }) {
    const { appSettings } = usePage().props;
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleVote = (e) => {
        e.preventDefault();
        if (!selectedCandidate) {
            alert('Silakan pilih salah satu kandidat terlebih dahulu!');
            return;
        }

        if (confirm('APAKAH ANDA YAKIN DENGAN PILIHAN ANDA?\nPilihan tidak dapat diubah setelah disubmit.')) {
            setProcessing(true);
            router.post(route('voting.store'), {
                candidate_id: selectedCandidate
            }, {
                preserveState: true,
                onFinish: () => setProcessing(false)
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-blue-50/50 pb-20 font-sans">
            <Head title="Bilik Suara" />

            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex items-center gap-3">
                            {appSettings?.school_logo ? (
                                <img src={`/storage/${appSettings.school_logo}`} alt="Logo" className="w-10 h-10 object-contain rounded-xl drop-shadow-sm bg-white p-0.5" />
                            ) : (
                                <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                </div>
                            )}
                            <div className="flex flex-col">
                                <span className="font-black text-lg md:text-xl tracking-tight text-gray-900 leading-none">BILIK SUARA</span>
                                <span className="text-xs font-semibold text-indigo-600 truncate max-w-[150px] md:max-w-xs">{appSettings?.school_name}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col text-right">
                                <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Pemilih Aktif</span>
                                <span className="text-sm font-bold text-gray-900">{voter.name}</span>
                            </div>
                            <div className="h-8 w-px bg-gray-200 hidden md:block"></div>
                            <Link href={route('voter.logout')} method="post" as="button" className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors border border-red-100">
                                Keluar
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                {/* Voter Info Card */}
                <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl shadow-2xl shadow-indigo-900/20 p-6 md:p-8 mb-10 flex flex-col md:flex-row justify-between items-center relative overflow-hidden border border-indigo-700">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-400 opacity-10 rounded-full blur-2xl pointer-events-none"></div>
                    
                    <div className="relative z-10 text-center md:text-left mb-6 md:mb-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white font-medium text-xs mb-3">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Sesi Pemilihan Aktif
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Pemilihan Ketua OSIS</h2>
                        <p className="text-indigo-200 mt-1 font-medium">{appSettings?.school_name} - {appSettings?.election_year}</p>
                    </div>
                    
                    <div className="relative z-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-center md:text-right min-w-[250px]">
                        <p className="text-xs text-indigo-200 uppercase tracking-widest font-bold mb-1">Identitas Pemilih</p>
                        <p className="text-xl font-black text-white">{voter.name}</p>
                        <p className="text-sm text-indigo-300 font-medium mt-0.5">Kelas: <span className="text-white">{voter.class}</span></p>
                    </div>
                </div>

                {/* Error/Status Messages */}
                {electionMessage && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-5 mb-8 rounded-2xl shadow-sm flex items-center">
                        <svg className="h-6 w-6 text-yellow-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <p className="text-yellow-800 font-bold">{electionMessage}</p>
                    </div>
                )}
                
                {flash?.error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-5 mb-8 rounded-2xl shadow-sm">
                        <p className="text-red-800 font-bold">{flash.error}</p>
                    </div>
                )}

                {/* Candidates Grid */}
                {!electionMessage && !voter.has_voted && (
                    <>
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Kandidat Pasangan Calon</h3>
                            <p className="text-gray-500 text-sm mt-1">Pilih salah satu kandidat terbaik menurut Anda</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 pb-24">
                            {candidates.length === 0 ? (
                                <div className="col-span-full text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
                                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                                    <p className="text-gray-500 font-medium">Belum ada kandidat yang terdaftar.</p>
                                </div>
                            ) : (
                                candidates.map((candidate) => (
                                    <div 
                                        key={candidate.id} 
                                        className={`group relative bg-white rounded-[2rem] overflow-hidden shadow-lg transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-4 ${
                                            selectedCandidate === candidate.id 
                                            ? 'border-indigo-500 ring-8 ring-indigo-50 shadow-2xl shadow-indigo-200 scale-[1.02]' 
                                            : 'border-transparent hover:border-gray-200 hover:shadow-xl'
                                        }`}
                                        onClick={() => setSelectedCandidate(candidate.id)}
                                    >
                                        {/* Selection Badge */}
                                        {selectedCandidate === candidate.id && (
                                            <div className="absolute top-4 right-4 bg-gradient-to-br from-indigo-500 to-blue-600 text-white p-2.5 rounded-full shadow-xl shadow-indigo-500/30 z-20 animate-bounce">
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            </div>
                                        )}

                                        {/* Candidate Number */}
                                        <div className={`absolute top-4 left-4 font-black text-2xl w-14 h-14 flex items-center justify-center rounded-2xl shadow-lg z-20 transition-colors ${
                                            selectedCandidate === candidate.id ? 'bg-indigo-600 text-white' : 'bg-white text-gray-900'
                                        }`}>
                                            {candidate.candidate_number}
                                        </div>

                                        {/* Candidate Photo */}
                                        <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                                            {candidate.photo_path ? (
                                                <img src={`/storage/${candidate.photo_path}`} alt={candidate.name} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 bg-gray-50">
                                                    <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                                </div>
                                            )}
                                            {/* Gradient overlay */}
                                            <div className={`absolute inset-0 transition-opacity duration-300 ${
                                                selectedCandidate === candidate.id 
                                                ? 'bg-gradient-to-t from-indigo-900/90 via-indigo-900/20 to-transparent' 
                                                : 'bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent'
                                            }`}></div>
                                            
                                            {/* Name overlay */}
                                            <div className="absolute bottom-5 left-5 right-5 text-white">
                                                <h3 className="text-2xl font-black leading-tight drop-shadow-md">{candidate.name}</h3>
                                            </div>
                                        </div>

                                        {/* Vision & Mission */}
                                        <div className="p-6 md:p-8">
                                            <div className="mb-6">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                                                        <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
                                                    </div>
                                                    <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest">Visi</h4>
                                                </div>
                                                <p className="text-gray-600 text-sm italic leading-relaxed border-l-2 border-indigo-100 pl-3">"{candidate.vision}"</p>
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center">
                                                        <svg className="w-3.5 h-3.5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm11 1H6v8l4-2 4 2V6z" clipRule="evenodd"/></svg>
                                                    </div>
                                                    <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest">Misi</h4>
                                                </div>
                                                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed pl-3 line-clamp-4">{candidate.mission}</p>
                                            </div>
                                        </div>
                                        
                                        {/* Select Button Hint */}
                                        <div className={`p-5 text-center font-black text-sm uppercase tracking-widest transition-all ${
                                            selectedCandidate === candidate.id 
                                            ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white' 
                                            : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100 group-hover:text-indigo-600'
                                        }`}>
                                            {selectedCandidate === candidate.id ? '✓ KANDIDAT DIPILIH' : 'KLIK UNTUK MEMILIH KANDIDAT INI'}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Submit Action - Fixed at bottom */}
                        {candidates.length > 0 && (
                            <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 bg-white/80 backdrop-blur-xl border-t border-gray-200 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50 transform transition-transform">
                                <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="text-center sm:text-left">
                                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Status Pilihan</p>
                                        <p className={`text-lg font-black ${selectedCandidate ? 'text-indigo-600' : 'text-gray-400'}`}>
                                            {selectedCandidate ? '1 Kandidat Telah Dipilih' : 'Belum Memilih Kandidat'}
                                        </p>
                                    </div>
                                    
                                    <button
                                        onClick={handleVote}
                                        disabled={!selectedCandidate || processing}
                                        className={`w-full sm:w-auto px-10 py-4 md:py-5 rounded-2xl text-base md:text-lg font-black tracking-widest shadow-xl transform transition-all duration-300 flex items-center justify-center gap-3 ${
                                            selectedCandidate 
                                            ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white hover:scale-[1.02] cursor-pointer ring-4 ring-indigo-100' 
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                    >
                                        {processing ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                                MEMPROSES...
                                            </>
                                        ) : (
                                            <>
                                                COBLOS PILIHAN SAYA
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
