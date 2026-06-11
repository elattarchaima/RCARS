<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Car;
use Illuminate\Http\Request;
use App\Models\Booking;

class CarController extends Controller
{
    public function index(Request $request)
    {
        $query = Car::query();

        
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('brand', 'like', "%{$search}%")
                  ->orWhere('model', 'like', "%{$search}%")
                  ->orWhere('fuel_type', 'like', "%{$search}%")
                  ->orWhere('transmission', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        
        if ($request->has('location') && $request->location) {
            $query->where('location', $request->location);
        }

        
        if ($request->has('fuel_type') && $request->fuel_type) {
            $query->where('fuel_type', $request->fuel_type);
        }

        
        if ($request->has('transmission') && $request->transmission) {
            $query->where('transmission', $request->transmission);
        }

        
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        
        if ($request->has('pickup_date') && $request->has('return_date') && $request->pickup_date && $request->return_date) {
            
            $pickup = date('Y-m-d', strtotime($request->pickup_date));
            $return = date('Y-m-d', strtotime($request->return_date));

            $bookedCarIds = Booking::where(function ($q) use ($pickup, $return) {
                $q->where('pickup_date', '<=', $return)
                  ->where('return_date', '>=', $pickup);
            })
            ->whereIn('status', ['pending', 'confirmed'])
            ->pluck('car_id');

            $query->whereNotIn('id', $bookedCarIds);
        }

        $cars = $query->orderBy('created_at', 'desc')->get();

        return response()->json($cars);
    }

    public function show($id)
    {
        $car = Car::findOrFail($id);
        return response()->json($car);
    }
}