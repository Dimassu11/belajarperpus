<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BorrowingResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray($request)
    {
        return [
            'id'=>$this->id,

            'member'=>[
                'id'=>$this->member->id,
                'name'=>$this->member->name
            ],

            'book'=>[
                'id'=>$this->book->id,
                'judul'=>$this->book->judul
            ],

            'status'=>$this->status,
            'tanggal_peminjaman'=>$this->tanggal_peminjaman,
            'tanggal_pengembalian'=>$this->tanggal_pengembalian
        ];
    }
}
