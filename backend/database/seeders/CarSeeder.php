<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        \App\Models\Car::create([
            'brand' => 'Volkswagen',
            'model' => 'Golf 8',
            'year' => 2024,
            'price_per_day' => 500,
            'fuel_type' => 'Diesel',
            'transmission' => 'Automatic',
            'description' => 'Tombila zwina bzzaf.',
            'image_url' => null,
            'status' => 'available'
        ]);

        // Add more luxury cars for testing
        \App\Models\Car::create([
            'brand' => 'BMW',
            'model' => 'M5',
            'year' => 2024,
            'price_per_day' => 1500,
            'fuel_type' => 'Petrol',
            'transmission' => 'Automatic',
            'description' => 'High-performance luxury sedan with incredible acceleration.',
            'image_url' => null,
            'status' => 'available'
        ]);

        \App\Models\Car::create([
            'brand' => 'Mercedes-Benz',
            'model' => 'C-Class',
            'year' => 2024,
            'price_per_day' => 1200,
            'fuel_type' => 'Petrol',
            'transmission' => 'Automatic',
            'description' => 'Premium executive sedan with cutting-edge technology.',
            'image_url' => null,
            'status' => 'available'
        ]);
    }
}
