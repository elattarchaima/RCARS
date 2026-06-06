<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Booking;
use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index()
    {
        return response()->json(Car::all());
    }

    // Get cars owned by the authenticated user
    public function myCars()
    {
        $cars = Car::where('user_id', auth()->id())->orderBy('created_at', 'desc')->get();
        return response()->json($cars);
    }

    public function store(Request $request)
    {
        $fields = $request->validate([
            'brand'         => 'required|string',
            'model'         => 'required|string',
            'year'          => 'required|integer',
            'price_per_day' => 'required|numeric',
            'fuel_type'     => 'required|string',
            'transmission'  => 'required|string',
            'description'   => 'nullable|string',
            'image_url'     => 'nullable|string',
            'location'      => 'nullable|string',
        ]);

        $fields['user_id'] = auth()->id();
        $fields['status']  = 'available';

        $car = Car::create($fields);

        return response()->json($car, 201);
    }

    public function update(Request $request, $id)
    {
        $car = Car::where('id', $id)->where('user_id', auth()->id())->firstOrFail();

        $fields = $request->validate([
            'brand'         => 'sometimes|string',
            'model'         => 'sometimes|string',
            'year'          => 'sometimes|integer',
            'price_per_day' => 'sometimes|numeric',
            'fuel_type'     => 'sometimes|string',
            'transmission'  => 'sometimes|string',
            'description'   => 'nullable|string',
            'image_url'     => 'nullable|string',
            'location'      => 'nullable|string',
            'status'        => 'sometimes|in:available,rented,maintenance',
        ]);

        $car->update($fields);
        return response()->json($car);
    }

    public function destroy($id)
    {
        $car = Car::where('id', $id)->where('user_id', auth()->id())->firstOrFail();
        $car->delete();
        return response()->json(['message' => 'Car deleted successfully']);
    }

    public function show($id)
    {
        return Car::findOrFail($id);
    }

    // Dashboard stats for the authenticated user
    public function dashboardStats()
    {
        $userId = auth()->id();
        $carIds = Car::where('user_id', $userId)->pluck('id');

        $totalCars     = $carIds->count();
        $totalBookings = Booking::whereIn('car_id', $carIds)->count();
        $pending       = Booking::whereIn('car_id', $carIds)->where('status', 'pending')->count();
        $confirmed     = Booking::whereIn('car_id', $carIds)->where('status', 'confirmed')->count();
        $revenue       = Booking::whereIn('car_id', $carIds)
                            ->whereIn('status', ['confirmed', 'completed'])
                            ->sum('total_price');

        $recentBookings = Booking::whereIn('car_id', $carIds)
            ->with('car')
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        return response()->json([
            'total_cars'       => $totalCars,
            'total_bookings'   => $totalBookings,
            'pending_bookings' => $pending,
            'confirmed_bookings' => $confirmed,
            'revenue'          => $revenue,
            'recent_bookings'  => $recentBookings,
        ]);
    }
}