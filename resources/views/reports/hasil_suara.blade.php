<!DOCTYPE html>
<html>
<head>
    <title>Hasil Perolehan Suara</title>
    <style>
        body { font-family: Arial, sans-serif; }
        .text-center { text-align: center; }
        .header { background-color: #4F46E5; color: white; padding: 20px; }
        .stats { margin: 20px 0; display: flex; justify-content: space-between; }
        .card { border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 8px; }
        .bar-container { background-color: #eee; width: 100%; height: 20px; border-radius: 10px; margin-top: 10px; }
        .bar { background-color: #4F46E5; height: 100%; border-radius: 10px; }
        h1, h2, h3, p { margin: 0; padding: 0; }
    </style>
</head>
<body>

    <div class="header text-center">
        <h2>HASIL PEROLEHAN SUARA (QUICK COUNT)</h2>
        <p>E-Voting PILKETOS SMKS Riyadhul Jannah</p>
    </div>

    <div style="margin: 20px 0;">
        <table width="100%" style="font-size: 14pt;">
            <tr>
                <td width="50%">Total DPT: <strong>{{ $totalVoters }}</strong></td>
                <td width="50%" style="text-align: right;">Suara Masuk: <strong>{{ $hasVoted }}</strong></td>
            </tr>
        </table>
    </div>

    @foreach($candidates as $candidate)
        @php
            $percentage = $hasVoted > 0 ? round(($candidate->votes_count / $hasVoted) * 100, 1) : 0;
        @endphp
        <div class="card">
            <table width="100%">
                <tr>
                    <td width="10%">
                        <h1 style="color: #4F46E5;">{{ $candidate->candidate_number }}</h1>
                    </td>
                    <td width="60%">
                        <h3>{{ $candidate->name }}</h3>
                        <p style="color: #666; font-size: 12px;">{{ $candidate->votes_count }} Suara</p>
                    </td>
                    <td width="30%" style="text-align: right;">
                        <h2>{{ $percentage }}%</h2>
                    </td>
                </tr>
            </table>
            <div class="bar-container">
                <div class="bar" style="width: {{ $percentage }}%;"></div>
            </div>
        </div>
    @endforeach

    <p style="text-align: right; margin-top: 30px; font-size: 12px; color: #666;">Dicetak pada: {{ now()->format('d-m-Y H:i:s') }}</p>

</body>
</html>
