import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ candidates, flash }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus kandidat ini? Data suara terkait juga mungkin akan terhapus.')) {
            destroy(route('candidates.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-2xl font-black leading-tight text-gray-900 tracking-tight">Manajemen Kandidat</h2>}
        >
            <Head title="Manajemen Kandidat" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header Action */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h3 className="text-lg font-medium text-gray-500">Kelola Pasangan Calon Ketua OSIS</h3>
                    </div>
                    <Link
                        href={route('candidates.create')}
                        className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path>
                        </svg>
                        Tambah Kandidat Baru
                    </Link>
                </div>

                {flash?.success && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8 rounded-2xl shadow-sm flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <p className="text-sm font-bold text-green-800">{flash.success}</p>
                    </div>
                )}

                {/* Candidate Grid */}
                {candidates.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-16 text-center">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-gray-200">
                            <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Kandidat</h3>
                        <p className="text-gray-500 mb-6">Silakan tambahkan data pasangan calon (Paslon) terlebih dahulu.</p>
                        <Link href={route('candidates.create')} className="text-indigo-600 font-bold hover:text-indigo-800 underline">Tambah Paslon Pertama</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {candidates.map((candidate) => (
                            <div key={candidate.id} className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col transition-all hover:shadow-2xl hover:-translate-y-1 group relative">
                                {/* Header / Photo Area */}
                                <div className="h-48 bg-gray-100 relative overflow-hidden">
                                    {candidate.photo_path ? (
                                        <img src={`/storage/${candidate.photo_path}`} alt={candidate.name} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-50">
                                            <svg className="w-16 h-16 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                                    
                                    {/* Number Badge */}
                                    <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-2xl font-black text-indigo-600 border-2 border-indigo-50">
                                        {candidate.candidate_number}
                                    </div>
                                    
                                    {/* Name */}
                                    <div className="absolute bottom-4 left-5 right-5 text-white">
                                        <span className="text-[10px] font-black tracking-widest uppercase text-indigo-300 mb-1 block drop-shadow-md">PASANGAN CALON</span>
                                        <h3 className="text-2xl font-black leading-tight drop-shadow-lg truncate">{candidate.name}</h3>
                                    </div>
                                </div>

                                {/* Body / Content Area */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="mb-4">
                                        <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Visi</h4>
                                        <p className="text-gray-700 text-sm italic line-clamp-3">"{candidate.vision}"</p>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Misi</h4>
                                        <p className="text-gray-600 text-sm line-clamp-3 whitespace-pre-line">{candidate.mission}</p>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3">
                                    <Link 
                                        href={route('candidates.edit', candidate.id)} 
                                        className="flex-1 flex justify-center items-center gap-2 bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300 font-bold py-2.5 rounded-xl transition-colors text-sm"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                        Edit
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(candidate.id)} 
                                        className="flex-none flex justify-center items-center w-12 bg-white text-red-500 border border-red-200 hover:bg-red-50 hover:text-red-600 hover:border-red-300 rounded-xl transition-colors"
                                        title="Hapus Kandidat"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
