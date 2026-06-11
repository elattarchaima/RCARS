<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\Api\CarController as ApiCarController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MessageController;


Route::get('test', function () {
    return response()->json(['message' => 'API is working!']);
});


Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::get('cars', [ApiCarController::class, 'index']);
Route::get('cars/{id}', [ApiCarController::class, 'show']);


Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::post('user/profile', [AuthController::class, 'updateProfile']);

    
    Route::get('dashboard/stats', [CarController::class, 'dashboardStats']);
    Route::get('dashboard/my-cars', [CarController::class, 'myCars']);
    Route::get('dashboard/bookings', [BookingController::class, 'ownerBookings']);

    
    Route::post('cars', [CarController::class, 'store']);
    Route::put('cars/{id}', [CarController::class, 'update']);
    Route::delete('cars/{id}', [CarController::class, 'destroy']);

    
    Route::get('bookings', [BookingController::class, 'index']);
    Route::post('bookings', [BookingController::class, 'store']);
    Route::put('bookings/{id}/status', [BookingController::class, 'updateStatus']);

    
    Route::get('bookings/{id}/messages', [MessageController::class, 'fetchMessages']);
    Route::post('bookings/{id}/messages', [MessageController::class, 'sendMessage']);
    
    
    Route::get('notifications', [\App\Http\Controllers\NotificationController::class, 'index']);
    Route::post('notifications/{id}/mark-read', [\App\Http\Controllers\NotificationController::class, 'markAsRead']);
});