<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use App\Models\Product;
use App\Models\Subscription;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class PackageController extends Controller
{

    public function products()
    {
        $products = Product::get();
        $accessCheck = false;

        if (auth('users')->check()) {
            $userId = auth('users')->user()->id;
            $accessCheck = Subscription::where('user_id', $userId)->exists();
        }

        return Inertia::render('Frontend/Products', [
            'products' => $products,
            'accessCheck' => $accessCheck
        ]);
    }
    public function showHome()
    {
        $vendors = Vendor::get();
        return Inertia::render('Frontend/Index', [
            'vendors' => $vendors
        ]);
    }
    public function showPackages()
    {
        $packages = Plan::with('vendor')->get();
        return Inertia::render('Frontend/Packages', [
            'packages' => $packages,
        ]);
    }

    public function purchasePackages($id)
    {
        // Find the subscription plan
        $plan = Plan::findOrFail($id);

        // Get the currently logged-in vendor
        $userId = auth('users')->user()->id;

        // Calculate start and end dates
        $startDate = now()->format('Y-m-d'); // Current date in Y-m-d
        $endDate = match ($plan->duration_unit) {
            'day' => now()->addDays($plan->duration)->format('Y-m-d'),
            'month' => now()->addMonths($plan->duration)->format('Y-m-d'),
            'year' => now()->addYears($plan->duration)->format('Y-m-d'),
            default => now()->format('Y-m-d'),
        };

        Subscription::create([
            'user_id' => $userId,
            'plan_id' => $plan->id,
            'start_date' => $startDate,
            'end_date' => $endDate,
            'status' => 'Active',
        ]);

        // Pass to frontend
        return redirect()->route('users.dashboard')->with('success', 'Package purchased successfully!');
    }
}
