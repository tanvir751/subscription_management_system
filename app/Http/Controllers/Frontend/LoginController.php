<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    // Show Register Page
    public function showRegister()
    {
        return inertia('Frontend/Auth/Register');
    }

    // Show Login Page
    public function showLogin()
    {
        return inertia('Frontend/Auth/Login');
    }

    // Vendor Registration
    // Register (Vendor / Customer)
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'confirmed', 'min:8'],
            'type' => ['required', 'in:vendor,customer'],
        ]);

        if (User::where('email', $validated['email'])->exists()) {
            throw ValidationException::withMessages([
                'email' => ['This email is already registered.'],
            ]);
        }
        if (Vendor::where('email', $validated['email'])->exists()) {
            throw ValidationException::withMessages([
                'email' => ['This email is already registered as vendor.'],
            ]);
        }

        if ($validated['type'] === 'customer') {
            // ensure email unique in users table
            if (User::where('email', $validated['email'])->exists()) {
                throw ValidationException::withMessages([
                    'email' => ['This email is already registered.'],
                ]);
            }

            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
            ]);

            Auth::guard('users')->login($user);

            return redirect()->route('users.dashboard');
        }

        // vendor 

        $vendor = Vendor::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        Auth::guard('vendors')->login($vendor);

        return redirect()->route('vendors.dashboard');
    }
    // Vendor Login
    // Login (Vendor / Customer REQUIRED)
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::guard('users')->attempt($request->only('email', 'password'))) {
            $request->session()->regenerate();
            return redirect()->route('users.dashboard');
        }
        if (Auth::guard('vendors')->attempt($request->only('email', 'password'))) {
            $request->session()->regenerate();
            return redirect()->route('vendors.dashboard');
        }
        if (
            !Auth::guard('vendors')->attempt($request->only('email', 'password')) ||
            !Auth::guard('users')->attempt($request->only('email', 'password'))
        ) {
            throw ValidationException::withMessages([
                'email' => ['Invalid   credentials.'],
            ]);
        }

        return redirect()->route('login');
    }

    // Logout (auto-detect guard)
    public function logout(Request $request)
    {
        if (Auth::guard('vendors')->check()) {
            Auth::guard('vendors')->logout();
        }

        if (Auth::guard('web')->check()) {
            Auth::guard('web')->logout();
        }

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}
