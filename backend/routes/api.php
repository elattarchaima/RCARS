<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\Api\CarController as ApiCarController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MessageController;

// 1. Test
Route::get('test', function () {
    return response()->json(['message' => 'API is working!']);
});

// 2. Public Routes
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::get('cars', [ApiCarController::class, 'index']);
Route::get('cars/{id}', [ApiCarController::class, 'show']);

// 3. Protected Routes
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::post('user/profile', [AuthController::class, 'updateProfile']);

    // Dashboard
    Route::get('dashboard/stats', [CarController::class, 'dashboardStats']);
    Route::get('dashboard/my-cars', [CarController::class, 'myCars']);
    Route::get('dashboard/bookings', [BookingController::class, 'ownerBookings']);

    // Car CRUD (owner)
    Route::post('cars', [CarController::class, 'store']);
    Route::put('cars/{id}', [CarController::class, 'update']);
    Route::delete('cars/{id}', [CarController::class, 'destroy']);

    // Bookings
    Route::get('bookings', [BookingController::class, 'index']);
    Route::post('bookings', [BookingController::class, 'store']);
    Route::put('bookings/{id}/status', [BookingController::class, 'updateStatus']);

    // Chat messages
    Route::get('bookings/{id}/messages', [MessageController::class, 'fetchMessages']);
    Route::post('bookings/{id}/messages', [MessageController::class, 'sendMessage']);
    
    // Notifications
    Route::get('notifications', [\App\Http\Controllers\NotificationController::class, 'index']);
    Route::post('notifications/{id}/mark-read', [\App\Http\Controllers\NotificationController::class, 'markAsRead']);
});