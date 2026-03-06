<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Http\Resources\BookResource;
use Illuminate\Http\Request;

class BookApiController extends Controller
{

    public function index()
    {
        return BookResource::collection(Book::latest()->get());
    }

    public function store(Request $request)
    {
        $book = Book::create($request->all());

        return new BookResource($book);
    }

    public function show($id)
    {
        return new BookResource(Book::findOrFail($id));
    }

    public function update(Request $request,$id)
    {
        $book = Book::findOrFail($id);
        $book->update($request->all());

        return new BookResource($book);
    }

    public function destroy($id)
    {
        Book::destroy($id);

        return response()->json([
            'message'=>'Book deleted'
        ]);
    }

}