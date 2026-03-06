<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Book;
use App\Models\Member;
use App\Models\Borrowing;
use App\Http\Controllers\BookController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\BorrowingController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/', function () {return redirect('/books');});
    Route::get('/books', [BookController::class, 'index'])->name('books');
    Route::post('/books',[BookController::class,'store']);
    Route::put('/books/{book}',[BookController::class,'update']);
    Route::delete('/books/{book}',[BookController::class,'destroy']);

    Route::resource('members', MemberController::class)
        ->only(['index', 'store', 'destroy']);

    Route::get('/borrowings', [BorrowingController::class,'index']);
    Route::post('/borrowings', [BorrowingController::class,'store']);
    Route::put('/borrowings/{borrowing}', [BorrowingController::class,'update']);
    Route::delete('/borrowings/{borrowing}', [BorrowingController::class,'destroy']);
});

require __DIR__.'/auth.php';
