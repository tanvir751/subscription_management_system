<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\Subscription;
use App\Models\User;
use App\Models\Vendor;
use Illuminate\Container\Attributes\Log;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{

    public function dashboard()
    {
        $admins = Admin::latest()->limit(10)->get();
        $users = User::latest()->limit(10)->get();
        $vendors = Vendor::latest()->limit(10)->get();
        $subscriptions = Subscription::with('plan', 'user')->latest()->limit(10)->get();

        return Inertia::render('Backend/Dashboard', [
            'admins' => $admins,
            'users' => $users,
            'vendors' => $vendors,
            'subscriptions' => $subscriptions
        ]);
    }
    /**
     * Show backend login page
     */
    public function loginPage()
    {
        if (auth('admins')->check()) {
            return redirect()->route('admin.dashboard');
        }
        return Inertia::render('Backend/Auth/Login');
    }

    /**
     * Handle backend login
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);
        // Use the correct guard as defined in your auth.php
        if (Auth::guard('admins')->attempt($credentials)) {
            $request->session()->regenerate(); // Prevent session fixation

            return redirect()->route('admin.dashboard'); // Backend dashboard
        }

        return back()->withErrors([
            'email' => 'Invalid   credentials',
        ]);
    }

    /**
     * Logout backend user
     */
    public function logout(Request $request)
    {
        Auth::guard('admins')->logout(); // Logout backend user
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
