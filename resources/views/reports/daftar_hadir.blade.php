<!DOCTYPE html>
<html>
<head>
    <title>Daftar Hadir Pemilih</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 11pt; }
        .text-center { text-align: center; }
        .font-bold { font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        table, th, td { border: 1px solid black; }
        th, td { padding: 6px; }
        .kop-surat { border-bottom: 3px solid black; padding-bottom: 10px; margin-bottom: 20px; }
        .page-break { page-break-after: always; }
        @media print {
            .print-button { display: none; }
        }
        .print-button { position: fixed; bottom: 20px; right: 20px; background: #4F46E5; color: white; padding: 15px 30px; border: none; border-radius: 50px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    </style>
</head>
<body>

    <button class="print-button" onclick="window.print()">Cetak Daftar Hadir</button>

    @foreach($classes as $className => $voters)
    <div class="kop-surat text-center">
        <h2 style="margin:0;">DAFTAR HADIR PEMILIHAN KETUA OSIS</h2>
        <h1 style="margin:0;">SMKS RIYADHUL JANNAH</h1>
    </div>

    <div style="margin-bottom: 15px;">
        <strong>Kelas:</strong> {{ $className }}<br>
        <strong>Tanggal:</strong> {{ now()->format('d F Y') }}
    </div>

    <table>
        <thead>
            <tr style="background-color: #f3f4f6;">
                <th width="5%" class="text-center">No</th>
                <th width="20%">NISN</th>
                <th width="50%">Nama Lengkap Pemilih</th>
                <th width="25%" class="text-center">Tanda Tangan</th>
            </tr>
        </thead>
        <tbody>
            @foreach($voters as $index => $voter)
            <tr>
                <td class="text-center">{{ $index + 1 }}</td>
                <td>{{ $voter->nisn ?? '-' }}</td>
                <td>{{ $voter->name }}</td>
                <td>
                    @if(($index + 1) % 2 != 0)
                        {{ $index + 1 }}. .....................
                    @else
                        <div style="text-align:right;">{{ $index + 1 }}. .....................</div>
                    @endif
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>
    
    @if(!$loop->last)
        <div class="page-break"></div>
    @endif
    
    @endforeach

</body>
</html>
