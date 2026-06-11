<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Car;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    
    public function index() {
        return Booking::where('user_id', auth()->id())->with(['car.user'])->get();
    }

    
    public function ownerBookings() {
        $carIds = Car::where('user_id', auth()->id())->pluck('id');

        return Booking::whereIn('car_id', $carIds)
            ->with(['car', 'user:id,name,email'])
            ->orderBy('created_at', 'desc')
            ->get();
    }

    
    public function store(Request $request) {
        $fields = $request->validate([
            'car_id' => 'required|exists:cars,id',
            'pickup_date' => 'required|date',
            'return_date' => 'required|date|after:pickup_date',
            'total_price' => 'required|numeric'
        ]);

        $booking = Booking::create([
            'user_id' => auth()->id(),
            'car_id' => $fields['car_id'],
            'pickup_date' => $fields['pickup_date'],
            'return_date' => $fields['return_date'],
            'total_price' => $fields['total_price'],
            'status' => 'pending'
        ]);

        
        Car::where('id', $fields['car_id'])->update(['status' => 'rented']);

        return response($booking->load('car'), 201);
    }

    
    public function updateStatus(Request $request, $id) {
        $fields = $request->validate([
            'status' => 'required|string|in:confirmed,rejected,cancelled'
        ]);

        $booking = Booking::findOrFail($id);
        
        
        $car = Car::findOrFail($booking->car_id);
        if ($car->user_id !== auth()->id()) {
            return response(['message' => 'Unauthorized'], 403);
        }

        $booking->update(['status' => $fields['status']]);

        
        if ($fields['status'] === 'confirmed') {
            $car->update(['status' => 'rented']);
        } else {
            $car->update(['status' => 'available']);
        }

        return response($booking->load(['car', 'user']), 200);
    }
}