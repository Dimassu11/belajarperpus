<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{

protected $fillable = [
'name',
'email',
'age',
'phone',
'address',
'password'
];

public function borrowings()
{
    return $this->hasMany(Borrowing::class);
}

}