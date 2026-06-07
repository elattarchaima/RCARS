<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Booking;
use App\Models\Car;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function fetchMessages($bookingId)
    {
        $booking = Booking::findOrFail($bookingId);
        $car = Car::findOrFail($booking->car_id);
        $authId = auth()->id();

        // Check if user is renter or owner
        if ($booking->user_id !== $authId && $car->user_id !== $authId) {
            return response(['message' => 'Unauthorized'], 403);
        }

        $messages = Message::where('booking_id', $bookingId)
            ->orderBy('created_at', 'asc')
            ->get();

        return response($messages, 200);
    }

    public function sendMessage(Request $request, $bookingId)
    {
        $fields = $request->validate([
            'message' => 'required|string'
        ]);

        $booking = Booking::findOrFail($bookingId);
        $car = Car::findOrFail($booking->car_id);
        $authId = auth()->id();

        // Check if user is renter or owner
        if ($booking->user_id !== $authId && $car->user_id !== $authId) {
            return response(['message' => 'Unauthorized'], 403);
        }

        // Determine receiver
        $receiverId = ($authId === $booking->user_id) ? $car->user_id : $booking->user_id;

        $message = Message::create([
            'booking_id' => $bookingId,
            'sender_id' => $authId,
            'receiver_id' => $receiverId,
            'message' => $fields['message'],
            'is_read' => false
        ]);

        return response($message, 201);
    }
}
