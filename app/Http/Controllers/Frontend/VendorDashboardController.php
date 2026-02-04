<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use App\Models\Subscription;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class VendorDashboardController extends Controller
{
    public function dashboard()
    {
        $plans = Plan::where('vendor_id', auth('vendors')->user()->id)->pluck('id');
        $subscriptions = Subscription::with('plan', 'user')->whereIn('plan_id', $plans)->get(); // or paginate


        return Inertia::render('Frontend/Vendor/Dashboard', [
            'subscriptions' => $subscriptions,
        ]);
    }

    public function plans()
    {
        $plans = Plan::where('vendor_id', auth('vendors')->user()->id)->get();
        return Inertia::render('Frontend/Vendor/Plans', [
            'plans' => $plans
        ]);
    }
    public function plans_store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration' => 'required|integer|min:1',
            'duration_unit' => 'required|in:day,month,year',
            'description' => 'nullable|string',
            'features' => 'required|array|min:1',
            'features.*' => 'string|max:255',
        ]);

        Plan::create([
            'vendor_id' => auth('vendors')->user()->id,
            'name' => $request->name,
            'price' => $request->price,
            'duration' => (int) $request->duration,
            'duration_unit' => $request->duration_unit,
            'description' => $request->description,
            'features' => $request->features, // stored as JSON automatically
        ]);

        return redirect()->back()->with('success', 'Plan created successfully');
    }

    /* ---------- Optional: Delete Plan ---------- */
    public function plans_destroy($id)
    {
        $plan = Plan::findOrFail($id);
        $plan->delete();

        return redirect()->back()->with('success', 'Plan deleted successfully');
    }

    public function profile()
    {
        $vendor = Auth::guard('vendors')->user();

        return Inertia::render('Frontend/Vendor/Profile', [
            'auth' => ['user' => $vendor]
        ]);
    }

    public function profile_update(Request $request)
    {
        $vendor = Auth::guard('vendors')->user();

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => "required|email|unique:vendors,email,{$vendor->id}",
            'description' => 'nullable|string',
            'logo_url' => 'nullable|string|max:255'
        ]);
        $vendor->update([
            'name' => $request->name,
            'email' => $request->email,
            'description' => $request->description,
            'logo_url' => $request->logo_url
        ]);

        return redirect()->back()->with('success', 'Profile updated successfully!');
    }
}
