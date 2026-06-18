<!DOCTYPE html>
<html>
<head>
    <title>Berita Acara PILKETOS</title>
    <style>
        body { font-family: 'Times New Roman', Times, serif; font-size: 12pt; line-height: 1.5; }
        .text-center { text-align: center; }
        .font-bold { font-weight: bold; }
        .mt-4 { margin-top: 1rem; }
        .mb-4 { margin-bottom: 1rem; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        table, th, td { border: 1px solid black; }
        th, td { padding: 8px; text-align: left; }
        .kop-surat { border-bottom: 3px solid black; padding-bottom: 10px; margin-bottom: 20px; }
        .signature-container { width: 100%; margin-top: 50px; }
        .signature-box { width: 30%; float: right; text-align: center; }
        .clear { clear: both; }
    </style>
</head>
<body>

    <div class="kop-surat text-center">
        <h2 style="margin:0;">PANITIA PEMILIHAN KETUA OSIS</h2>
        <h1 style="margin:0;">SMKS RIYADHUL JANNAH</h1>
        <p style="margin:0; font-size: 10pt;">Jl. Pendidikan No. 1, Telp: (021) 1234567</p>
    </div>

    <div class="text-center font-bold" style="text-decoration: underline; margin-bottom: 20px;">
        BERITA ACARA HASIL PEMILIHAN KETUA OSIS
    </div>

    <p>Pada hari ini, tanggal <strong>{{ $date }}</strong>, telah dilaksanakan Pemilihan Ketua OSIS (PILKETOS) SMKS Riyadhul Jannah menggunakan sistem E-Voting dengan rincian sebagai berikut:</p>

    <ul>
        <li>Total Daftar Pemilih Tetap (DPT) : {{ $totalVoters }} siswa</li>
        <li>Pemilih yang menggunakan hak suara : {{ $hasVoted }} siswa</li>
        <li>Pemilih yang tidak menggunakan hak suara : {{ $notVoted }} siswa</li>
    </ul>

    <p>Adapun hasil perolehan suara untuk masing-masing kandidat adalah sebagai berikut:</p>

    <table>
        <thead>
            <tr>
                <th width="10%" class="text-center">No Urut</th>
                <th width="60%">Nama Kandidat</th>
                <th width="30%" class="text-center">Perolehan Suara</th>
            </tr>
        </thead>
        <tbody>
            @foreach($candidates as $candidate)
            <tr>
                <td class="text-center">{{ $candidate->candidate_number }}</td>
                <td>{{ $candidate->name }}</td>
                <td class="text-center">{{ $candidate->votes_count }} Suara</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <p class="mt-4">Demikian berita acara ini dibuat dengan sebenar-benarnya untuk dapat dipergunakan sebagaimana mestinya.</p>

    <div class="signature-container">
        <div class="signature-box">
            <p>Ketua Panitia PILKETOS,</p>
            <br><br><br>
            <p class="font-bold text-center" style="text-decoration: underline;">(........................................)</p>
            <p class="text-center">NIP/NIS. </p>
        </div>
        <div class="clear"></div>
    </div>

</body>
</html>
