import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Login({ status }) {
    const { appSettings } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-900 flex flex-col justify-center sm:px-6 lg:px-8 relative overflow-hidden font-sans">
            <Head title="Login Panitia & Admin" />
            
            {/* Elegant Background Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 flex flex-col items-center">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-white/20 mb-6">
                    {appSettings?.school_logo ? (
                        <img src={`/storage/${appSettings.school_logo}`} alt="Logo" className="w-20 h-20 object-contain rounded-2xl drop-shadow-xl" />
                    ) : (
                        <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg">
                            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                            </svg>
                        </div>
                    )}
                </div>
                
                <h2 className="mt-2 text-center text-3xl font-black text-white tracking-tight drop-shadow-md">
                    Portal Panitia
                </h2>
                <p className="mt-2 text-center text-sm font-medium text-indigo-200">
                    Sistem Manajemen E-Voting OSIS <br/>
                    <span className="text-white font-bold">{appSettings?.school_name || 'SMKS Riyadhul Jannah'}</span>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-white/5 backdrop-blur-xl py-8 px-6 shadow-2xl sm:rounded-3xl sm:px-10 border border-white/10 relative overflow-hidden">
                    
                    {/* Glassmorphism shine effect */}
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>

                    {status && (
                        <div className="mb-4 text-sm font-medium text-green-400 bg-green-500/10 p-3 rounded-xl border border-green-500/30 text-center">
                            {status}
                        </div>
                    )}

                    <form className="space-y-6 relative z-10" onSubmit={submit}>
                        <div>
                            <InputLabel htmlFor="username" value="Username Admin" className="text-indigo-100 font-bold tracking-wide text-xs uppercase" />
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <TextInput
                                    id="username"
                                    type="text"
                                    name="username"
                                    value={data.username}
                                    className="block w-full pl-10 pr-3 py-3 border border-white/10 bg-black/20 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent sm:text-sm transition-all shadow-inner"
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) => setData('username', e.target.value)}
                                    placeholder="Masukkan username"
                                />
                            </div>
                            <InputError message={errors.username} className="mt-2 text-red-400" />
                        </div>

                        <div>
                            <InputLabel htmlFor="password" value="Kata Sandi" className="text-indigo-100 font-bold tracking-wide text-xs uppercase" />
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="block w-full pl-10 pr-3 py-3 border border-white/10 bg-black/20 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent sm:text-sm transition-all shadow-inner"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                />
                            </div>
                            <InputError message={errors.password} className="mt-2 text-red-400" />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <Checkbox
                                    name="remember"
                                    id="remember_me"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="h-4 w-4 text-indigo-500 focus:ring-indigo-500 border-white/20 bg-black/30 rounded"
                                />
                                <label htmlFor="remember_me" className="ml-2 block text-sm text-indigo-200">
                                    Ingat saya di perangkat ini
                                </label>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-sm font-black text-white bg-indigo-500 hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all transform active:scale-95 hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'MEMVERIFIKASI...' : 'MASUK KE DASHBOARD'}
                            </button>
                        </div>
                    </form>
                    
                    <div className="mt-8 pt-6 border-t border-white/10 text-center relative z-10">
                        <Link href="/" className="inline-flex items-center text-sm text-indigo-300 hover:text-white font-medium transition-colors group">
                            <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Kembali ke Portal Pemilih
                        </Link>
                    </div>
                </div>
                
                <div className="mt-6 text-center">
                    <p className="text-xs text-indigo-400/50 font-medium">
                        &copy; {new Date().getFullYear()} Panitia Pemilihan OSIS {appSettings?.election_year}.<br/>
                        Sistem E-Voting Terpadu
                    </p>
                </div>
            </div>
        </div>
    );
}
