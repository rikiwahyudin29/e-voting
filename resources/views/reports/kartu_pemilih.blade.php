<!DOCTYPE html>
<html>
<head>
    <title>Kartu Pemilih</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f3f4f6; padding: 20px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .card { background: white; border: 2px dashed #4F46E5; border-radius: 10px; padding: 20px; position: relative; }
        .header { text-align: center; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 15px; }
        .title { font-weight: bold; color: #4F46E5; font-size: 18px; margin: 0; }
        .subtitle { font-size: 12px; color: #666; margin: 0; }
        .info { margin-bottom: 10px; }
        .label { font-size: 10px; color: #888; text-transform: uppercase; }
        .value { font-size: 16px; font-weight: bold; color: #333; }
        .login-box { background: #EEF2FF; padding: 10px; border-radius: 6px; text-align: center; margin-top: 15px; border: 1px solid #C7D2FE; }
        .code { font-family: monospace; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #4F46E5; margin: 5px 0; }
        .instruction { font-size: 10px; color: #666; text-align: center; margin-top: 10px; }
        @media print {
            body { background: white; padding: 0; }
            .grid { display: block; }
            .card { width: 45%; float: left; margin: 10px 2%; box-sizing: border-box; page-break-inside: avoid; }
            .print-button { display: none; }
        }
        .print-button { position: fixed; bottom: 20px; right: 20px; background: #4F46E5; color: white; padding: 15px 30px; border: none; border-radius: 50px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    </style>
</head>
<body>

    <button class="print-button" onclick="window.print()">Cetak Kartu Pemilih</button>

    <div class="grid">
        @foreach($voters as $voter)
        <div class="card">
            <div class="header">
                <h2 class="title">KARTU PEMILIH E-VOTING</h2>
                <p class="subtitle">SMKS RIYADHUL JANNAH</p>
            </div>
            
            <div class="info">
                <div class="label">Nama Lengkap</div>
                <div class="value">{{ $voter->name }}</div>
            </div>
            
            <div style="display: flex; justify-content: space-between;">
                <div class="info">
                    <div class="label">Kelas</div>
                    <div class="value">{{ $voter->class }}</div>
                </div>
                <div class="info text-right">
                    <div class="label">NISN</div>
                    <div class="value">{{ $voter->nisn ?? '-' }}</div>
                </div>
            </div>
            
            <div class="login-box">
                <div class="label" style="color: #4F46E5;">KODE AKSES LOGIN</div>
                <div class="code">{{ $voter->login_code }}</div>
            </div>
            
            <div class="instruction">
                Rahasiakan kode ini. Gunakan untuk login di Portal Pemilih.
            </div>
        </div>
        @endforeach
    </div>

</body>
</html>
