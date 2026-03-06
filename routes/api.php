<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookApiController;
use App\Http\Controllers\Api\MemberApiController;
use App\Http\Controllers\Api\BorrowingApiController;

Route::apiResource('books', BookApiController::class);
Route::apiResource('members', MemberApiController::class);
Route::apiResource('borrowings', BorrowingApiController::class);