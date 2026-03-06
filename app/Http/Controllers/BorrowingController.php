<?php

namespace App\Http\Controllers;

use App\Models\Borrowing;
use App\Models\Member;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BorrowingController extends Controller
{
    public function index()
    {
        $borrowings = Borrowing::with(['member','book'])->get();

        $members = Member::select('id','name')->get();
        $books = Book::select('id','judul')->get();

        return Inertia::render('Borrowings',[
            'borrowings' => $borrowings,
            'members' => $members,
            'books' => $books
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'member_id' => 'required',
            'book_id' => 'required',
            'status' => 'required',
            'tanggal_peminjaman' => 'nullable|date',
            'tanggal_pengembalian' => 'nullable|date',
        ]);

        Borrowing::create($request->all());

        return redirect()->back();
    }

    public function update(Request $request, Borrowing $borrowing)
    {
        $borrowing->update($request->all());

    return redirect()->back();
    }

    public function destroy($id)
    {
        Borrowing::find($id)->delete();
        return redirect()->back();
    }
}