import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import { useState } from 'react';

export default function Edit({ candidate }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        candidate_number: candidate.candidate_number,
        name: candidate.name,
        vision: candidate.vision,
        mission: candidate.mission,
        photo: null,
    });

    const [preview, setPreview] = useState(candidate.photo_path ? `/storage/${candidate.photo_path}` : null);

    const submit = (e) => {
        e.preventDefault();
        post(route('candidates.update', candidate.id));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setData('photo', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-2xl font-black leading-tight text-gray-900 tracking-tight">Edit Kandidat Paslon</h2>}
        >
            <Head title={`Edit - ${candidate.name}`} />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                <div className="mb-6 flex justify-between items-center">
                    <Link href={route('candidates.index')} className="flex items-center text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        Kembali ke Daftar
                    </Link>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden relative">
                    {/* Decorative Header */}
                    <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden flex flex-col justify-center px-8">
                        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white rounded-full blur-2xl"></div>
                            <div className="absolute top-10 right-20 w-32 h-32 bg-blue-300 rounded-full blur-2xl"></div>
                        </div>
                        <div className="relative z-10 text-white">
                            <h3 className="text-2xl font-black tracking-tight drop-shadow-md">Update Profil Paslon {candidate.candidate_number}</h3>
                            <p className="text-blue-100 text-sm font-medium mt-1">Ubah informasi kandidat secara berkala jika diperlukan</p>
                        </div>
                    </div>

                    <div className="p-8 md:p-10">
                        <form onSubmit={submit} className="space-y-8">
                            
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                                {/* Photo Upload Section */}
                                <div className="md:col-span-4 flex flex-col items-center">
                                    <InputLabel value="Foto Kandidat" className="self-start text-gray-400 mb-4 font-bold" />
                                    <div className="relative group w-48 h-48 sm:w-56 sm:h-56">
                                        <div className={`absolute inset-0 rounded-[2rem] border-4 border-dashed transition-colors flex items-center justify-center ${preview ? 'border-transparent' : 'border-gray-200 bg-gray-50 group-hover:border-indigo-300 group-hover:bg-indigo-50'}`}>
                                            {preview ? (
                                                <>
                                                    <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-[1.75rem] shadow-lg" />
                                                    <div className="absolute inset-0 bg-black/40 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                                        <span className="text-white font-bold text-sm">Ubah Foto</span>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-center p-4">
                                                    <svg className="mx-auto h-12 w-12 text-gray-400 group-hover:text-indigo-500 transition-colors mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <p className="text-sm text-gray-500 font-medium">Klik untuk upload foto</p>
                                                </div>
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            id="photo"
                                            accept="image/*"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                    <InputError message={errors.photo} className="mt-2 text-center" />
                                    <p className="text-xs text-indigo-500 bg-indigo-50 px-3 py-2 rounded-lg mt-4 text-center font-medium border border-indigo-100">Biarkan kosong jika tidak<br/>ingin mengubah foto lama.</p>
                                </div>

                                {/* Form Fields Section */}
                                <div className="md:col-span-8 space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                                        <div className="sm:col-span-1">
                                            <InputLabel htmlFor="candidate_number" value="No. Urut" className="text-gray-500 font-bold" />
                                            <input
                                                id="candidate_number"
                                                type="number"
                                                name="candidate_number"
                                                value={data.candidate_number}
                                                className="mt-2 block w-full text-center text-2xl font-black text-indigo-900 border-2 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl py-3 shadow-sm bg-gray-50 focus:bg-white transition-colors"
                                                onChange={(e) => setData('candidate_number', e.target.value)}
                                            />
                                            <InputError message={errors.candidate_number} className="mt-2" />
                                        </div>

                                        <div className="sm:col-span-3">
                                            <InputLabel htmlFor="name" value="Nama Lengkap Pasangan Calon" className="text-gray-500 font-bold" />
                                            <input
                                                id="name"
                                                type="text"
                                                name="name"
                                                value={data.name}
                                                placeholder="Contoh: Rendi & Sisca"
                                                className="mt-2 block w-full text-lg font-bold text-gray-900 border-2 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl py-3 px-4 shadow-sm bg-gray-50 focus:bg-white transition-colors placeholder:font-normal placeholder:text-gray-400"
                                                onChange={(e) => setData('name', e.target.value)}
                                            />
                                            <InputError message={errors.name} className="mt-2" />
                                        </div>
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="vision" value="Visi Kandidat" className="text-gray-500 font-bold" />
                                        <textarea
                                            id="vision"
                                            name="vision"
                                            value={data.vision}
                                            placeholder="Tuliskan visi kandidat secara singkat dan jelas..."
                                            className="mt-2 block w-full border-2 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl py-3 px-4 shadow-sm bg-gray-50 focus:bg-white transition-colors"
                                            rows="3"
                                            onChange={(e) => setData('vision', e.target.value)}
                                        ></textarea>
                                        <InputError message={errors.vision} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="mission" value="Misi Kandidat" className="text-gray-500 font-bold" />
                                        <textarea
                                            id="mission"
                                            name="mission"
                                            value={data.mission}
                                            placeholder="Gunakan nomor atau bullet points jika perlu..."
                                            className="mt-2 block w-full border-2 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl py-3 px-4 shadow-sm bg-gray-50 focus:bg-white transition-colors"
                                            rows="6"
                                            onChange={(e) => setData('mission', e.target.value)}
                                        ></textarea>
                                        <InputError message={errors.mission} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end border-t border-gray-100 pt-8 mt-8">
                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black tracking-widest px-10 py-4 rounded-xl shadow-xl shadow-blue-200 transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    disabled={processing}
                                >
                                    {processing ? 'MENYIMPAN...' : 'SIMPAN PERUBAHAN'}
                                    {!processing && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
