<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\Admin;
use App\Models\Vendor;
use App\Models\Plan;
use App\Models\Product;
use App\Models\Subscription;
use Faker\Factory as Faker;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        // ---- ADMINS ----
        foreach (range(1, 5) as $i) {
            Admin::create([
                'name' => $faker->name,
                'email' => $faker->unique()->safeEmail,
                'email_verified_at' => now(),
                'password' => Hash::make('password123'), // default password
                'remember_token' => Str::random(10),
            ]);
        }

        // ---- USERS ----
        $users = [];
        foreach (range(1, 20) as $i) {
            $users[] = User::create([
                'name' => $faker->name,
                'email' => $faker->unique()->safeEmail,
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'remember_token' => Str::random(10),
            ]);
        }

        // ---- VENDORS ----
        $vendors = [];
        foreach (range(1, 8) as $i) {
            $vendors[] = Vendor::create([
                'name' => $faker->company,
                'email' => $faker->unique()->companyEmail,
                'description' => $faker->sentence,
                'logo_url' => "/images/vendor-placeholder.png",
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'remember_token' => Str::random(10),
            ]);
        }

        // ---- PLANS ----
        $plans = [];
        foreach ($vendors as $vendor) {
            foreach (range(1, 3) as $i) { // each vendor has 3 plans
                $plans[] = Plan::create([
                    'vendor_id' => $vendor->id,
                    'name' => $faker->word . ' Plan',
                    'price' => $faker->randomFloat(2, 5, 100),
                    'duration' => $faker->numberBetween(1, 12),
                    'duration_unit' => $faker->randomElement(['month', 'year']),
                    'description' => $faker->paragraph,
                    'features' => [
                        $faker->sentence,
                        $faker->sentence,
                        $faker->sentence
                    ],
                ]);
            }
        }

        // ---- PRODUCTS ----
        foreach (range(1, 10) as $i) {
            Product::create([
                'name' => $faker->word,
                'description' => $faker->paragraph,
                'is_premium' => $faker->boolean(80), // 30% chance to be premium
            ]);
        }

        // ---- SUBSCRIPTIONS ----
        foreach ($users as $user) {
            $plan = $plans[array_rand($plans)];
            $start = Carbon::now()->subDays(rand(0, 30));
            $end = (clone $start)->addMonths($plan->duration);

            Subscription::create([
                'user_id' => $user->id,
                'plan_id' => $plan->id,
                'start_date' => $start->format('Y-m-d'),
                'end_date' => $end->format('Y-m-d'),
                'status' => 'Active',
            ]);
        }
    }
}
