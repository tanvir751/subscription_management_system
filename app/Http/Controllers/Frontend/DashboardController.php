<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use App\Models\Subscription;
use App\Models\Vendor;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $subscriptions = Subscription::with('plan')->where('user_id', auth('users')->user()->id)->get();

        return Inertia::render('Frontend/User/Dashboard', [
            'subscriptions' => $subscriptions,
        ]);
    }

    public function show($id)
    {
        $vendor = Vendor::find($id);
        $plans = Plan::with('vendor')->where('vendor_id', $id)->get();
        return Inertia::render('Frontend/Packages', [
            'vendor' => $vendor,
            'packages' => $plans,
        ]);
    }


    public function upgrade_packages_list($id)
    {
        // Get all subscription plans except the current one
        $subscription = Subscription::find($id);
        $plans = Plan::find($subscription->plan_id);

        $packages = Plan::where('vendor_id', $plans->vendor_id)->where('id', '!=', $plans->id)->get();

        return response()->json($packages);
    }
    public function upgrade(Request $request)
    {
        // Validate incoming request
        $request->validate([
            'current_package_id' => 'required|integer|exists:subscriptions,id',
            'new_package_id' => 'required|integer|exists:plans,id',
        ]);


        try {
            $subscription = Subscription::findOrFail($request->current_package_id);
            Log::info($subscription);
            $plan = Plan::findOrFail($request->new_package_id);

            $today = now()->format('Y-m-d');
            if ($subscription->end_date >= $today && $subscription->plan_id == $request->new_package_id) {
                $startDate = Carbon::parse($subscription->end_date)->addDay();
            } else {
                $startDate = now();
            }

            // Determine end date based on new plan duration
            $endDate = match ($plan->duration_unit) {
                'day' => $startDate->copy()->addDays($plan->duration),
                'month' => $startDate->copy()->addMonths($plan->duration),
                'year' => $startDate->copy()->addYears($plan->duration),
                default => $startDate,
            };

            // Update the vendor package
            $subscription->update([
                'plan_id' => $plan->id,
                'status' => 'Active',
                'start_date' => $startDate->format('Y-m-d'),
                'end_date' => $endDate->format('Y-m-d'),
            ]);

            return redirect()->route('users.dashboard')
                ->with('success', 'Package upgraded successfully!');
        } catch (\Exception $e) {
            Log::error($e);
            return redirect()->route('users.dashboard')
                ->with('error', 'Upgrade failed! ' . $e->getMessage());
        }
    }
}
