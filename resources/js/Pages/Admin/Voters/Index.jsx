import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';

export default function Index({ voters, filters, flash }) {
    const { delete: destroy, post, processing: deleteProcessing } = useForm();
    const { data: importData, setData: setImportData, post: importPost, processing: importProcessing, errors: importErrors, reset: resetImport } = useForm({
        file: null,
    });
    const { data: createData, setData: setCreateData, post: createPost, processing: createProcessing, errors: createErrors, reset: resetCreate } = useForm({
        nisn: '',
        name: '',
        class: '',
    });
    
    const [showImportModal, setShowImportModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Search and Filter state
    const [search, setSearch] = useState(filters?.search || '');
    const [status, setStatus] = useState(filters?.status || 'all');
    const initialRender = useRef(true);

    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }

        const delayDebounceFn = setTimeout(() => {
            router.get(route('voters.index'), { search, status }, {
                preserveState: true,
                preserveScroll: true,
                replace: true
            });
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [search, status]);

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus pemilih ini?')) {
            destroy(route('voters.destroy', id));
        }
    };

    const handleDeleteAll = () => {
        if (confirm('PERINGATAN! Anda akan MENGHAPUS SEMUA DATA PEMILIH. Lanjutkan?')) {
            post(route('voters.destroyAll'));
        }
    };

    const handleImportSubmit = (e) => {
        e.preventDefault();
        importPost(route('voters.import'), {
            onSuccess: () => {
                setShowImportModal(false);
                resetImport('file');
            },
        });
    };

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        createPost(route('voters.store'), {
            onSuccess: () => {
                setShowCreateModal(false);
                resetCreate();
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-2xl font-black leading-tight text-indigo-900 tracking-tight">Data Pemilih Tetap (DPT)</h2>}
        >
            <Head title="Data Pemilih" />

            {flash?.success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg shadow-sm">
                    <p className="text-sm font-bold text-green-700">{flash.success}</p>
                </div>
            )}
            {flash?.error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg shadow-sm">
                    <p className="text-sm font-bold text-red-700">{flash.error}</p>
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Header Actions */}
                <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col md:flex-row md:justify-between items-start md:items-center bg-white space-y-4 md:space-y-0">
                    <div className="flex-1 w-full md:w-auto md:pr-8">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                                placeholder="Cari nama, NISN, atau kelas..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a 
                            href={route('voters.template')}
                            className="bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 font-bold py-2.5 px-4 rounded-xl shadow-sm transition-colors text-sm flex items-center"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                            Template
                        </a>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-colors text-sm flex items-center"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                            Tambah Manual
                        </button>
                        <button
                            onClick={() => setShowImportModal(true)}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-colors text-sm flex items-center"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                            Import Data
                        </button>
                        <button
                            onClick={handleDeleteAll}
                            className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-100 font-bold py-2.5 px-4 rounded-xl shadow-sm transition-colors text-sm flex items-center"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            Kosongkan
                        </button>
                    </div>
                </div>

                {/* Tabs / Filter */}
                <div className="bg-gray-50/50 border-b border-gray-100 px-6 md:px-8 py-3">
                    <div className="flex space-x-2">
                        <button 
                            onClick={() => setStatus('all')}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${status === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-500 hover:bg-gray-200'}`}
                        >
                            Semua Pemilih
                        </button>
                        <button 
                            onClick={() => setStatus('not_voted')}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${status === 'not_voted' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-500 hover:bg-gray-200'}`}
                        >
                            Belum Memilih
                        </button>
                        <button 
                            onClick={() => setStatus('voted')}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${status === 'voted' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-500 hover:bg-gray-200'}`}
                        >
                            Sudah Memilih
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50/80">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">NISN</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">Nama Lengkap</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">Kelas</th>
                                <th scope="col" className="px-6 py-4 text-center text-xs font-black text-gray-500 uppercase tracking-widest">Kode Login</th>
                                <th scope="col" className="px-6 py-4 text-center text-xs font-black text-gray-500 uppercase tracking-widest">Status</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-black text-gray-500 uppercase tracking-widest">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-50">
                            {voters.data.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-16 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400">
                                            <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                            <p className="text-lg font-medium text-gray-500">Data pemilih tidak ditemukan.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                voters.data.map((voter) => (
                                    <tr key={voter.id} className="hover:bg-indigo-50/30 transition-colors group">
                                        <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-gray-500">
                                            {voter.nisn || '-'}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="text-sm font-black text-gray-900 group-hover:text-indigo-700 transition-colors">{voter.name}</div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-sm font-bold text-gray-600">
                                            {voter.class}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-center">
                                            <span className="px-3 py-1.5 inline-flex text-sm leading-5 font-black rounded-lg bg-indigo-50 text-indigo-700 tracking-widest font-mono border border-indigo-100">
                                                {voter.login_code}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-center">
                                            {voter.has_voted ? (
                                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-black rounded-full bg-green-100 text-green-700 border border-green-200">
                                                    SUDAH
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-black rounded-full bg-orange-100 text-orange-700 border border-orange-200">
                                                    BELUM
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleDelete(voter.id)} className="text-red-500 hover:text-white bg-red-50 hover:bg-red-500 px-3 py-1.5 rounded-lg transition-all border border-transparent hover:border-red-600 shadow-sm">
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="hidden sm:block">
                        <p className="text-sm text-gray-500">
                            Menampilkan <span className="font-bold text-gray-900">{voters.from || 0}</span> sampai <span className="font-bold text-gray-900">{voters.to || 0}</span> dari <span className="font-black text-indigo-600">{voters.total}</span> total data
                        </p>
                    </div>
                    <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            {voters.links.map((link, index) => {
                                let label = link.label;
                                if (label.includes('&laquo;')) label = '«';
                                if (label.includes('&raquo;')) label = '»';

                                return link.url ? (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-bold transition-colors
                                            ${link.active 
                                                ? 'z-10 bg-indigo-600 border-indigo-600 text-white shadow-md' 
                                                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                                            }
                                            ${index === 0 ? 'rounded-l-md' : ''}
                                            ${index === voters.links.length - 1 ? 'rounded-r-md' : ''}
                                        `}
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: label }}></span>
                                    </Link>
                                ) : (
                                    <span
                                        key={index}
                                        className={`relative inline-flex items-center px-4 py-2 border border-gray-200 bg-gray-50 text-gray-400 text-sm font-medium
                                            ${index === 0 ? 'rounded-l-md' : ''}
                                            ${index === voters.links.length - 1 ? 'rounded-r-md' : ''}
                                        `}
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: label }}></span>
                                    </span>
                                );
                            })}
                        </nav>
                    </div>
                </div>
            </div>

            {/* Import Modal */}
            {showImportModal && (
                <div className="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={() => setShowImportModal(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-100">
                            <form onSubmit={handleImportSubmit}>
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="sm:flex sm:items-start">
                                        <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                                            <h3 className="text-xl leading-6 font-black text-gray-900" id="modal-title">
                                                Import Data Pemilih (XLSX)
                                            </h3>
                                            <div className="mt-6">
                                                <InputLabel htmlFor="file" value="Pilih File Excel" className="font-bold text-gray-700" />
                                                <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-indigo-500 hover:bg-indigo-50/50 transition-colors">
                                                    <div className="space-y-1 text-center">
                                                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                        <div className="flex text-sm text-gray-600 justify-center mt-4">
                                                            <label htmlFor="file" className="relative cursor-pointer bg-white rounded-md font-bold text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                                                <span>Upload a file</span>
                                                                <input id="file" name="file" type="file" className="sr-only" accept=".xlsx,.xls" onChange={e => setImportData('file', e.target.files[0])} />
                                                            </label>
                                                            <p className="pl-1">or drag and drop</p>
                                                        </div>
                                                        <p className="text-xs text-gray-500">XLSX, XLS up to 10MB</p>
                                                    </div>
                                                </div>
                                                {importData.file && <p className="mt-3 text-sm font-bold text-green-600 text-center">File terpilih: {importData.file.name}</p>}
                                                {importErrors.file && <p className="mt-2 text-sm font-bold text-red-600 text-center">{importErrors.file}</p>}
                                                
                                                <div className="mt-6 text-sm text-gray-600 bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start">
                                                    <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                    <p><b>Catatan:</b> Pastikan format file sesuai dengan template. Setiap baris data akan di-generate Kode Login 7 digit secara otomatis.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-4 py-4 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-100">
                                    <PrimaryButton className="w-full inline-flex justify-center rounded-xl border border-transparent shadow-md px-6 py-3 bg-indigo-600 text-base font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm transition-transform active:scale-95" disabled={importProcessing}>
                                        Import Sekarang
                                    </PrimaryButton>
                                    <button
                                        type="button"
                                        onClick={() => setShowImportModal(false)}
                                        className="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-6 py-3 bg-white text-base font-bold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-transform active:scale-95"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={() => setShowCreateModal(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-100">
                            <form onSubmit={handleCreateSubmit}>
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="sm:flex sm:items-start">
                                        <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                                            <h3 className="text-xl leading-6 font-black text-gray-900" id="modal-title">
                                                Tambah Data Pemilih Manual
                                            </h3>
                                            <div className="mt-6 space-y-5">
                                                <div>
                                                    <InputLabel htmlFor="nisn" value="NISN (Opsional)" className="font-bold text-gray-700" />
                                                    <TextInput
                                                        id="nisn"
                                                        type="text"
                                                        className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        value={createData.nisn}
                                                        onChange={(e) => setCreateData('nisn', e.target.value)}
                                                        placeholder="Contoh: 0088223990"
                                                    />
                                                    {createErrors.nisn && <p className="mt-2 text-sm font-bold text-red-600">{createErrors.nisn}</p>}
                                                </div>
                                                <div>
                                                    <InputLabel htmlFor="name" value="Nama Lengkap" className="font-bold text-gray-700" />
                                                    <TextInput
                                                        id="name"
                                                        type="text"
                                                        className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        value={createData.name}
                                                        onChange={(e) => setCreateData('name', e.target.value)}
                                                        required
                                                        placeholder="Contoh: Ahmad Budi"
                                                    />
                                                    {createErrors.name && <p className="mt-2 text-sm font-bold text-red-600">{createErrors.name}</p>}
                                                </div>
                                                <div>
                                                    <InputLabel htmlFor="class" value="Kelas" className="font-bold text-gray-700" />
                                                    <TextInput
                                                        id="class"
                                                        type="text"
                                                        className="mt-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        value={createData.class}
                                                        onChange={(e) => setCreateData('class', e.target.value)}
                                                        required
                                                        placeholder="Contoh: XII TKJ 1"
                                                    />
                                                    {createErrors.class && <p className="mt-2 text-sm font-bold text-red-600">{createErrors.class}</p>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-4 py-4 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-100">
                                    <PrimaryButton className="w-full inline-flex justify-center rounded-xl border border-transparent shadow-md px-6 py-3 bg-indigo-600 text-base font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm transition-transform active:scale-95" disabled={createProcessing}>
                                        Simpan Data
                                    </PrimaryButton>
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-6 py-3 bg-white text-base font-bold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-transform active:scale-95"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
