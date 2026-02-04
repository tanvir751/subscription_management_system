<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Http\Requests\PlanRequest;
use App\Models\Plan;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $subscriptionPlans = Plan::latest()->paginate(15);

        return Inertia::render('Backend/Plans/List', [
            'plans' => $subscriptionPlans,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $vendors = Vendor::orderBy('id', 'desc')->get();
        return Inertia::render('Backend/Plans/Create', [
            'vendors' => $vendors
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PlanRequest $request)
    {

        Plan::create($request->validated());

        return redirect()->route('admin.plans')
            ->with('success', 'Subscription plan created successfully');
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
    public function edit(string $id)
    {
        $subscriptionPlans = Plan::findOrFail($id);
        $vendors = Vendor::orderBy('id', 'desc')->get();
        return Inertia::render('Backend/Plans/Edit', [
            'plan' => $subscriptionPlans,
            'vendors' => $vendors
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(PlanRequest $request, string $id)
    {
        $plan = Plan::findOrFail($id);
        $plan->update($request->validated());

        return redirect()
            ->route('admin.plans')
            ->with('success', 'Subscription plan updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Plan::findOrFail($id)->delete();

        return redirect()
            ->back()
            ->with('success', 'Subscription plan deleted');
    }
}
