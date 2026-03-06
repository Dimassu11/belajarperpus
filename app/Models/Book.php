<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'judul',
        'penulis',
        'tahun_rilis',
        'thumbnail',
        'stok',
        'deskripsi'
    ];

    public function borrowings()
    {
        return $this->hasMany(Borrowing::class);
    }
}