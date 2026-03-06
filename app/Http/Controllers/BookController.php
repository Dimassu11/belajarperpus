<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookController extends Controller
{

public function index()
{
return Inertia::render('Admin/Books',[
'books'=>Book::latest()->get()
]);
}

public function store(Request $request)
{
Book::create($request->all());

return redirect()->back();
}

public function update(Request $request, Book $book)
{
$book->update($request->all());

return redirect()->back();
}

public function destroy(Book $book)
{
$book->delete();

return redirect()->back();
}

}