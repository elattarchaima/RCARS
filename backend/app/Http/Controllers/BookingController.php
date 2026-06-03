<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    // Bach l-user ichof l-réservations dialo bohedha
    public function index() {
        return Booking::where('user_id', auth()->id())->with('car')->get();
    }

    // Bach i-ajouter réservation jdida
    public function store(Request $request) {
        $fields = $request->validate([
            'car_id' => 'required|exists:cars,id',
            'pickup_date' => 'required|date',
            'return_date' => 'required|date|after:pickup_date',
            'total_price' => 'required|numeric'
        ]);

        $booking = Booking::create([
            'user_id' => auth()->id(), // Kay-akhoud l-ID dial l-user connecté automatique
            'car_id' => $fields['car_id'],
            'pickup_date' => $fields['pickup_date'],
            'return_date' => $fields['return_date'],
            'total_price' => $fields['total_price'],
            'status' => 'pending'
        ]);

        return response($booking, 201);
    }
}