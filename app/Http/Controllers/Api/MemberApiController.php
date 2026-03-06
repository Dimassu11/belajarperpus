<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Member;
use App\Http\Resources\MemberResource;
use Illuminate\Http\Request;

class MemberApiController extends Controller
{

    public function index()
    {
        return MemberResource::collection(Member::latest()->get());
    }

    public function store(Request $request)
    {
        $member = Member::create($request->all());

        return new MemberResource($member);
    }

    public function show($id)
    {
        return new MemberResource(Member::findOrFail($id));
    }

    public function update(Request $request,$id)
    {
        $member = Member::findOrFail($id);
        $member->update($request->all());

        return new MemberResource($member);
    }

    public function destroy($id)
    {
        Member::destroy($id);

        return response()->json([
            'message'=>'Member deleted'
        ]);
    }

}