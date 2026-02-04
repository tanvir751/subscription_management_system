<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Http\Requests\VendorRequest;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VendorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $vendors = Vendor::orderBy('id', 'desc')
            ->paginate(15);

        return Inertia::render('Backend/Vendors/List', [
            'vendors' => $vendors
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Backend/Vendors/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(VendorRequest $request)
    {
        Vendor::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'description' => $request->description,
            'logo_url' => $request->logo_url
        ]);

        return redirect()->route('admin.vendors')
            ->with('success', 'Vendor created successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $user = Vendor::findOrFail($id);
        return Inertia::render('Backend/Vendors/Edit', ['user' => $user]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(VendorRequest $request, string $id)
    {
        $user = Vendor::findOrFail($id);

        $data = [
            'name'  => $request->name,
            'email' => $request->email,
            'description' => $request->description,
            'logo_url' => $request->logo_url
        ];
        if ($request->filled('password')) {
            $data['password'] = bcrypt($request->password);
        }
        $user->update($data);

        return redirect()
            ->route('admin.vendors')
            ->with('success', 'Vendor updated successfully');
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $user = Vendor::findOrFail($id);
        $user->delete();

        return redirect()->back()->with('success', 'Vendor deleted successfully.');
    }
}
