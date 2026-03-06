<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Borrowing;
use App\Http\Resources\BorrowingResource;
use Illuminate\Http\Request;

class BorrowingApiController extends Controller
{

    public function index()
    {
        return BorrowingResource::collection(
            Borrowing::with(['member','book'])->latest()->get()
        );
    }

    public function store(Request $request)
    {
        $borrowing = Borrowing::create($request->all());

        return new BorrowingResource($borrowing);
    }

    public function show($id)
    {
        return new BorrowingResource(
            Borrowing::with(['member','book'])->findOrFail($id)
        );
    }

    public function update(Request $request,$id)
    {
        $borrowing = Borrowing::findOrFail($id);
        $borrowing->update($request->all());

        return new BorrowingResource($borrowing);
    }

    public function destroy($id)
    {
        Borrowing::destroy($id);

        return response()->json([
            'message'=>'Borrowing deleted'
        ]);
    }

}