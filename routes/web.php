<?php

use App\Http\Controllers\Backend\AdminController;
use App\Http\Controllers\Frontend\LoginController;
use App\Http\Controllers\Backend\AuthController;
use App\Http\Controllers\Backend\PlanController;
use App\Http\Controllers\Backend\UserController;
use App\Http\Controllers\Backend\VendorController;
use App\Http\Controllers\Frontend\DashboardController;
use App\Http\Controllers\Frontend\PackageController;
use App\Http\Controllers\Frontend\VendorDashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| FRONTEND VENDORS (SANCTUM)
|--------------------------------------------------------------------------
*/

// Public pages
Route::get('/', [PackageController::class, 'showHome'])->name('home');
Route::get('/products', [PackageController::class, 'products'])->name('products');
Route::get('/packages', [PackageController::class, 'showPackages'])->name('packages');
Route::get('/packages/purchase/{id}', [PackageController::class, 'purchasePackages'])->name('packages.purchase');
Route::get('/vendors/subscription-plan/{id}', [DashboardController::class, 'show'])->name('users.vendors.show');

// Guest vendor routes 
Route::get('/login', [LoginController::class, 'showLogin'])->name('login');
Route::post('/login', [LoginController::class, 'login'])->name('login.post');
Route::get('/register', [LoginController::class, 'showRegister'])->name('register');
Route::post('/register', [LoginController::class, 'register'])->name('register.post');


// Authenticated vendor routes (session-based)
Route::middleware('auth:users')->prefix('users')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'dashboard'])->name('users.dashboard');
    Route::get('/upgrade/packages/{id}', [DashboardController::class, 'upgrade_packages_list'])->name('users.upgrade-packages');
    Route::post('/upgrade', [DashboardController::class, 'upgrade'])->name('users.upgrade');
    Route::post('/logout', [LoginController::class, 'logout'])->name('users.logout');
});

Route::middleware('auth:vendors')->prefix('vendors')->group(function () {
    Route::get('/dashboard', [VendorDashboardController::class, 'dashboard'])->name('vendors.dashboard');
    Route::get('/plans', [VendorDashboardController::class, 'plans'])->name('vendors.plans');
    Route::post('/plans/store', [VendorDashboardController::class, 'plans_store'])->name('vendors.plans.store');
    Route::get('/plans/delete/{id}', [VendorDashboardController::class, 'plans_destroy'])->name('vendors.plans.delete');
    Route::get('/profile', [VendorDashboardController::class, 'profile'])->name('vendors.profile');
    Route::post('/profile/update', [VendorDashboardController::class, 'profile_update'])->name('vendors.profile.update');
    Route::post('/logout', [LoginController::class, 'logout'])->name('vendors.logout');
});


/*
|--------------------------------------------------------------------------
| BACKEND USERS (SESSION)
|--------------------------------------------------------------------------
*/

Route::prefix('admin')->group(function () {
    // Guest admin routes 
    Route::middleware('guest:admins')->group(function () {
        Route::get('/login', [AuthController::class, 'loginPage'])->name('admin.login');
        Route::post('/login', [AuthController::class, 'login'])->name('admin.login.post');
    });

    // Authenticated admin routes
    Route::middleware('auth:admins')->group(function () {
        Route::get('/dashboard', [AuthController::class, 'dashboard'])->name('admin.dashboard');
        Route::post('/logout', [AuthController::class, 'logout'])->name('admin.logout');

        // Admins
        Route::get('admins', [AdminController::class, 'index'])->name('admin.admins');
        Route::get('admins/create', [AdminController::class, 'create'])->name('admin.admins.create');
        Route::post('admins/store', [AdminController::class, 'store'])->name('admin.admins.store');
        Route::get('admins/{id}/edit', [AdminController::class, 'edit'])->name('admin.admins.edit');
        Route::put('admins/{id}', [AdminController::class, 'update'])->name('admin.admins.update');
        Route::delete('admins/{id}', [AdminController::class, 'destroy'])->name('admin.admins.delete');
        Route::get('admins', [AdminController::class, 'index'])->name('admin.admins');

        // Admin users
        Route::get('users', [UserController::class, 'index'])->name('admin.users');
        Route::get('users/create', [UserController::class, 'create'])->name('admin.users.create');
        Route::post('users/store', [UserController::class, 'store'])->name('admin.users.store');
        Route::get('users/{id}/edit', [UserController::class, 'edit'])->name('admin.users.edit');
        Route::put('users/{id}', [UserController::class, 'update'])->name('admin.users.update');
        Route::delete('users/{id}', [UserController::class, 'destroy'])->name('admin.users.delete');

        // Vendors
        Route::get('vendors', [VendorController::class, 'index'])->name('admin.vendors');
        Route::get('vendors/create', [VendorController::class, 'create'])->name('admin.vendors.create');
        Route::post('vendors/store', [VendorController::class, 'store'])->name('admin.vendors.store');
        Route::get('vendors/{id}/edit', [VendorController::class, 'edit'])->name('admin.vendors.edit');
        Route::put('vendors/{id}', [VendorController::class, 'update'])->name('admin.vendors.update');
        Route::delete('vendors/{id}', [VendorController::class, 'destroy'])->name('admin.vendors.delete');


        // Subscription Plans
        Route::get('plans', [PlanController::class, 'index'])->name('admin.plans');
        Route::get('plans/create', [PlanController::class, 'create'])->name('admin.plans.create');
        Route::post('plans/store', [PlanController::class, 'store'])->name('admin.plans.store');
        Route::get('plans/{id}/edit', [PlanController::class, 'edit'])->name('admin.plans.edit');
        Route::put('plans/{id}', [PlanController::class, 'update'])->name('admin.plans.update');
        Route::delete('plans/{id}', [PlanController::class, 'destroy'])->name('admin.plans.delete');
    });
});
