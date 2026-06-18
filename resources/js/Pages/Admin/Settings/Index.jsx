import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function Index({ settings, flash }) {
    const { appSettings } = usePage().props;
    
    // settings might be empty if first run, use fallback
    const { data, setData, post, processing, errors } = useForm({
        election_status: settings?.election_status || 'pending',
        start_time: settings?.start_time ? new Date(settings.start_time).toISOString().slice(0, 16) : '',
        end_time: settings?.end_time ? new Date(settings.end_time).toISOString().slice(0, 16) : '',
        school_name: settings?.school_name || 'SMKS Riyadhul Jannah',
        election_year: settings?.election_year || '2026/2027',
        school_logo: null,
    });

    const [logoPreview, setLogoPreview] = useState(settings?.school_logo ? `/storage/${settings.school_logo}` : null);
    const fileInputRef = useRef(null);

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('school_logo', file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        // Since we are sending a file, we must use POST and simulate a form submission
        post(route('settings.update'), {
            preserveScroll: true,
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-2xl font-black leading-tight text-indigo-900 tracking-tight">Pengaturan Sistem</h2>}
        >
            <Head title="Pengaturan" />

            {flash?.success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg shadow-sm">
                    <p className="text-sm font-bold text-green-700">{flash.success}</p>
                </div>
            )}

            <form onSubmit={submit} className="space-y-6 pb-12">
                
                {/* 1. Identitas Aplikasi */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Identitas Sekolah & Aplikasi</h3>
                            <p className="text-sm text-gray-500">Ubah nama sekolah, tahun pemilihan, dan logo aplikasi.</p>
                        </div>
                    </div>
                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <InputLabel htmlFor="school_name" value="Nama Sekolah" className="font-bold text-gray-700" />
                                <TextInput
                                    id="school_name"
                                    type="text"
                                    name="school_name"
                                    value={data.school_name}
                                    className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    onChange={(e) => setData('school_name', e.target.value)}
                                    placeholder="Contoh: SMKS Riyadhul Jannah"
                                />
                                <InputError message={errors.school_name} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="election_year" value="Tahun Pemilihan (Periode)" className="font-bold text-gray-700" />
                                <TextInput
                                    id="election_year"
                                    type="text"
                                    name="election_year"
                                    value={data.election_year}
                                    className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    onChange={(e) => setData('election_year', e.target.value)}
                                    placeholder="Contoh: 2026/2027"
                                />
                                <InputError message={errors.election_year} className="mt-2" />
                            </div>
                        </div>
                        
                        <div>
                            <InputLabel value="Logo Sekolah (Opsional)" className="font-bold text-gray-700" />
                            <div className="mt-2 flex flex-col items-center">
                                <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 flex items-center justify-center relative group">
                                    {logoPreview ? (
                                        <>
                                            <img src={logoPreview} alt="Logo" className="w-full h-full object-contain p-2" />
                                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                                <span className="text-white text-xs font-bold">Ubah Logo</span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                            <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            <span className="mt-2 block text-xs font-medium text-gray-600">Klik untuk upload</span>
                                        </div>
                                    )}
                                </div>
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    onChange={handleLogoChange} 
                                    accept="image/*" 
                                    className="hidden" 
                                />
                                <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                                    Pilih Gambar
                                </button>
                                <InputError message={errors.school_logo} className="mt-2" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Jadwal & Status Pemilihan */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Durasi dan Status Pemilihan</h3>
                            <p className="text-sm text-gray-500">Atur kapan pemilihan dibuka dan ditutup, serta kontrol status manual.</p>
                        </div>
                    </div>

                    <div className="p-6 md:p-8 space-y-8">
                        {/* Status Pemilihan */}
                        <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50">
                            <h4 className="text-sm font-bold text-indigo-900 mb-4 uppercase tracking-wider">Status Pemilihan (Manual Override)</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <label className={`relative flex cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition-all ${data.election_status === 'pending' ? 'border-indigo-500 ring-2 ring-indigo-500 shadow-md transform scale-[1.02]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <input type="radio" name="election_status" value="pending" className="sr-only" checked={data.election_status === 'pending'} onChange={e => setData('election_status', e.target.value)} />
                                    <span className="flex flex-1">
                                        <span className="flex flex-col">
                                            <span className="block text-sm font-bold text-gray-900">Belum Dimulai</span>
                                            <span className="mt-1 flex items-center text-xs text-gray-500">Voting ditutup sementara.</span>
                                        </span>
                                    </span>
                                    {data.election_status === 'pending' && <svg className="h-6 w-6 text-indigo-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                                </label>
                                
                                <label className={`relative flex cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition-all ${data.election_status === 'active' ? 'border-green-500 ring-2 ring-green-500 shadow-md transform scale-[1.02]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <input type="radio" name="election_status" value="active" className="sr-only" checked={data.election_status === 'active'} onChange={e => setData('election_status', e.target.value)} />
                                    <span className="flex flex-1">
                                        <span className="flex flex-col">
                                            <span className="block text-sm font-bold text-gray-900">Sedang Berjalan</span>
                                            <span className="mt-1 flex items-center text-xs text-green-600 font-medium">Bilik Suara Dibuka!</span>
                                        </span>
                                    </span>
                                    {data.election_status === 'active' && <svg className="h-6 w-6 text-green-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                                </label>
                                
                                <label className={`relative flex cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition-all ${data.election_status === 'closed' ? 'border-red-500 ring-2 ring-red-500 shadow-md transform scale-[1.02]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <input type="radio" name="election_status" value="closed" className="sr-only" checked={data.election_status === 'closed'} onChange={e => setData('election_status', e.target.value)} />
                                    <span className="flex flex-1">
                                        <span className="flex flex-col">
                                            <span className="block text-sm font-bold text-gray-900">Selesai/Ditutup</span>
                                            <span className="mt-1 flex items-center text-xs text-gray-500">Pemilihan berakhir.</span>
                                        </span>
                                    </span>
                                    {data.election_status === 'closed' && <svg className="h-6 w-6 text-red-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                                </label>
                            </div>
                            <InputError message={errors.election_status} className="mt-2" />
                            <div className="mt-4 flex items-start">
                                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <p className="text-xs md:text-sm text-indigo-700 font-medium">
                                    Catatan: Jika Anda menyetel status menjadi "Sedang Berjalan", pemilih bisa langsung masuk ke bilik suara terlepas dari pengaturan waktu otomatis di bawah.
                                </p>
                            </div>
                        </div>

                        {/* Jadwal Pemilihan */}
                        <div>
                            <h4 className="text-sm font-bold text-gray-800 mb-4 border-b pb-2 uppercase tracking-wider">Jadwal Pemilihan (Otomatis)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="start_time" value="Waktu Mulai" className="font-bold text-gray-700" />
                                    <TextInput
                                        id="start_time"
                                        type="datetime-local"
                                        name="start_time"
                                        value={data.start_time}
                                        className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        onChange={(e) => setData('start_time', e.target.value)}
                                    />
                                    <InputError message={errors.start_time} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="end_time" value="Waktu Selesai" className="font-bold text-gray-700" />
                                    <TextInput
                                        id="end_time"
                                        type="datetime-local"
                                        name="end_time"
                                        value={data.end_time}
                                        className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        onChange={(e) => setData('end_time', e.target.value)}
                                    />
                                    <InputError message={errors.end_time} className="mt-2" />
                                </div>
                            </div>
                            <p className="mt-4 text-sm text-gray-500 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                Jadwal otomatis hanya akan berfungsi jika Status Pemilihan di atas disetel sebagai <span className="font-bold text-gray-700">"Belum Dimulai"</span>. Sistem akan otomatis membuka voting jika waktu sekarang berada di antara Waktu Mulai dan Waktu Selesai.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-50 px-6 py-5 border-t border-gray-100 flex justify-end">
                        <PrimaryButton className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl shadow-md text-sm font-black transition-transform active:scale-95" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
                        </PrimaryButton>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
