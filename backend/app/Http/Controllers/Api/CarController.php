<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Car;
use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index()
    {
        // Ghadi t--jib ga3 t-tomobilat
        $cars = Car::all();
        return response()->json($cars);
    }
}