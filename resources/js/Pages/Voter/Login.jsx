import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Login({ errors }) {
    const { appSettings } = usePage().props;
    const { data, setData, post, processing } = useForm({
        login_code: '',
    });

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [electionState, setElectionState] = useState('active'); // 'countdown', 'active', 'closed'

    useEffect(() => {
        const calculateState = () => {
            const now = new Date();
            const start = appSettings?.start_time ? new Date(appSettings.start_time) : null;
            const end = appSettings?.end_time ? new Date(appSettings.end_time) : null;
            const status = appSettings?.election_status;

            if (status === 'closed') {
                setElectionState('closed');
                return;
            }

            if (status === 'active') {
                setElectionState('active');
                return;
            }

            // Pending (Automatic based on time)
            if (start && now < start) {
                setElectionState('countdown');
                const difference = start - now;
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else if (end && now > end) {
                setElectionState('closed');
            } else {
                setElectionState('active');
            }
        };

        calculateState();
        const timer = setInterval(calculateState, 1000);
        return () => clearInterval(timer);
    }, [appSettings]);

    const submit = (e) => {
        e.preventDefault();
        post(route('voter.login.post'));
    };

    return (
        <div className="min-h-screen w-full bg-gray-50 font-sans text-gray-900 flex flex-col relative overflow-hidden">
            <Head title="Portal Pemilih E-Voting" />

            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all shadow-sm w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="flex justify-between items-center h-16 md:h-20">
                        <div className="flex items-center gap-3 min-w-0">
                            {appSettings?.school_logo ? (
                                <img src={`/storage/${appSettings.school_logo}`} alt="Logo" className="w-8 h-8 md:w-12 md:h-12 object-contain rounded-xl drop-shadow-sm bg-white p-1 flex-shrink-0" />
                            ) : (
                                <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
                                    <svg className="w-5 h-5 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                </div>
                            )}
                            <div className="flex flex-col min-w-0">
                                <span className="font-black text-base md:text-xl tracking-tight text-gray-900 leading-none truncate">E-VOTING OSIS</span>
                                <span className="text-[10px] md:text-sm font-semibold text-indigo-600 truncate">{appSettings?.school_name}</span>
                            </div>
                        </div>

                        <div className="hidden md:flex items-center gap-6 font-medium flex-shrink-0">
                            <Link href={route('voter.login')} className="text-indigo-600 font-bold border-b-2 border-indigo-600 pb-1">Beranda</Link>
                            <Link href={route('voting.quickCount')} className="text-gray-500 hover:text-indigo-600 transition-colors">Quick Count</Link>
                            <Link href={route('login')} className="bg-indigo-50 text-indigo-600 px-5 py-2.5 rounded-full font-bold hover:bg-indigo-100 transition-colors border border-indigo-100">Login Panitia</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Hero Content */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 lg:py-16 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
                
                {/* Left Side: Hero Text & Image */}
                <div className="w-full flex-1 flex flex-col items-center lg:items-start text-center lg:text-left min-w-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-[10px] md:text-sm mb-4 md:mb-6 animate-pulse-slow max-w-full">
                        <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 bg-indigo-500 rounded-full animate-ping flex-shrink-0"></span>
                        <span className="truncate">Periode {appSettings?.election_year}</span>
                    </div>
                    
                    <h1 className="text-2xl sm:text-4xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight md:leading-[1.1] mb-3 md:mb-6 w-full break-words">
                        Tentukan Masa Depan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Sekolah Kita!</span>
                    </h1>
                    
                    <p className="text-sm md:text-lg text-gray-500 max-w-2xl mb-6 md:mb-10 leading-relaxed w-full">
                        Sistem E-Voting resmi Pemilihan Ketua OSIS {appSettings?.school_name}. Gunakan hak suara Anda dengan mudah, aman, dan transparan. Satu suara Anda menentukan perubahan.
                    </p>

                    <div className="relative w-full max-w-xl aspect-video rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white group">
                        <img 
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" 
                            alt="Students" 
                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 to-transparent"></div>
                        <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 text-white font-bold drop-shadow-md text-xs md:text-base">
                            #SuaraSiswa #OsisMaju
                        </div>
                    </div>
                </div>

                {/* Right Side: Action Box */}
                <div className="w-full max-w-md lg:w-1/3 flex-shrink-0 relative">
                    <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative z-10 w-full">
                        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-5 md:p-8 text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                            <h2 className="text-lg md:text-2xl font-black text-white tracking-tight relative z-10">Bilik Suara Digital</h2>
                            <p className="text-indigo-100 text-[10px] md:text-sm mt-1 font-medium relative z-10">Autentikasi Pemilih Rahasia</p>
                        </div>

                        <div className="p-5 md:p-8 w-full box-border">
                            {/* Error Message */}
                            {errors.login_code && (
                                <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3 rounded-xl">
                                    <p className="text-xs md:text-sm font-bold text-red-700 break-words">{errors.login_code}</p>
                                </div>
                            )}

                            {/* State: COUNTDOWN */}
                            {electionState === 'countdown' && (
                                <div className="text-center py-4 animate-fade-in w-full">
                                    <div className="w-10 h-10 md:w-16 md:h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 text-indigo-500">
                                        <svg className="w-5 h-5 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                    <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-1 md:mb-2">Pemilihan Belum Dimulai</h3>
                                    <p className="text-[10px] md:text-sm text-gray-500 mb-4 md:mb-6">Bilik suara dibuka dalam:</p>
                                    
                                    <div className="flex justify-center gap-2 w-full">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 md:w-14 md:h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm md:text-xl font-black shadow-lg shadow-indigo-200">
                                                {timeLeft.days.toString().padStart(2, '0')}
                                            </div>
                                            <span className="text-[8px] md:text-[10px] font-bold text-gray-400 mt-1 uppercase">Hari</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 md:w-14 md:h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm md:text-xl font-black shadow-lg shadow-indigo-200">
                                                {timeLeft.hours.toString().padStart(2, '0')}
                                            </div>
                                            <span className="text-[8px] md:text-[10px] font-bold text-gray-400 mt-1 uppercase">Jam</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 md:w-14 md:h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm md:text-xl font-black shadow-lg shadow-indigo-200">
                                                {timeLeft.minutes.toString().padStart(2, '0')}
                                            </div>
                                            <span className="text-[8px] md:text-[10px] font-bold text-gray-400 mt-1 uppercase">Mnt</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 md:w-14 md:h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm md:text-xl font-black shadow-lg shadow-indigo-200">
                                                {timeLeft.seconds.toString().padStart(2, '0')}
                                            </div>
                                            <span className="text-[8px] md:text-[10px] font-bold text-gray-400 mt-1 uppercase">Dtk</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* State: CLOSED */}
                            {electionState === 'closed' && (
                                <div className="text-center py-4 animate-fade-in w-full">
                                    <div className="w-10 h-10 md:w-16 md:h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 text-red-500">
                                        <svg className="w-5 h-5 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                    </div>
                                    <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">Pemilihan Telah Ditutup</h3>
                                    <p className="text-gray-500 text-[10px] md:text-sm mb-4 md:mb-6 px-2">Waktu pemilihan telah berakhir. Terima kasih atas partisipasi Anda.</p>
                                    
                                    <Link href={route('voting.quickCount')} className="block w-full py-3 md:py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg text-xs md:text-base text-center">
                                        Lihat Hasil Akhir
                                    </Link>
                                </div>
                            )}

                            {/* State: ACTIVE */}
                            {electionState === 'active' && (
                                <form onSubmit={submit} className="space-y-4 md:space-y-6 animate-fade-in w-full">
                                    <p className="text-center text-[11px] md:text-sm text-gray-500 mb-2 font-medium px-1 md:px-2">
                                        Masukkan 7 digit kode token (PIN) dari panitia.
                                    </p>
                                    
                                    <div className="w-full box-border">
                                        <input
                                            id="login_code"
                                            type="text"
                                            className="block w-full text-center text-xl sm:text-2xl md:text-4xl tracking-[0.2em] sm:tracking-[0.3em] font-black uppercase border-2 border-gray-200 rounded-xl md:rounded-2xl shadow-inner focus:border-indigo-500 focus:ring-indigo-500 py-3 md:py-6 bg-gray-50 transition-all focus:bg-white text-indigo-900 placeholder-gray-300 box-border"
                                            value={data.login_code}
                                            onChange={(e) => setData('login_code', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 7))}
                                            placeholder="•••••••"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full flex justify-center items-center py-3 md:py-5 px-4 border border-transparent rounded-xl md:rounded-2xl shadow-xl shadow-indigo-200 text-sm md:text-lg font-black text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group box-border"
                                    >
                                        {processing ? 'MEMVERIFIKASI...' : (
                                            <>
                                                MASUK BILIK SUARA
                                                <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 transform group-hover:translate-x-1 transition-transform hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                    
                    {/* Mobile Menu Links (Visible on small screens) */}
                    <div className="md:hidden mt-6 flex flex-col gap-3 w-full box-border">
                        <Link href={route('voting.quickCount')} className="block w-full text-center bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold shadow-sm text-xs box-border">Lihat Quick Count</Link>
                        <Link href={route('login')} className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold shadow-sm text-xs box-border">Login Panitia</Link>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 py-6 mt-auto w-full">
                <div className="w-full px-4 text-center max-w-7xl mx-auto">
                    <p className="text-gray-400 font-medium text-[10px] md:text-sm">
                        &copy; {new Date().getFullYear()} E-Voting {appSettings?.school_name}.<br className="md:hidden"/> All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
