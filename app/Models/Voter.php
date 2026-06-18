<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Voter extends Model
{
    use HasFactory;

    protected $fillable = [
        'nisn',
        'name',
        'class',
        'login_code',
        'has_voted',
    ];

    protected $casts = [
        'has_voted' => 'boolean',
    ];

    public function vote()
    {
        return $this->hasOne(Vote::class);
    }
}
