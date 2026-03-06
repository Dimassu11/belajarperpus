<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberController extends Controller
{

public function index()
{

return Inertia::render('Admin/Members',[
'members'=>Member::latest()->get()
]);

}

public function store(Request $request)
{

Member::create($request->all());

return redirect()->back();

}

public function destroy(Member $member)
{

$member->delete();

return redirect()->back();

}

}