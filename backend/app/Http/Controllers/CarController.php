<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index()
{
    return response()->json(\App\Models\Car::all());
}
    public function store(Request $request) {
        $fields = $request->validate([
            'brand' => 'required|string',
            'model' => 'required|string',
            'year' => 'required|integer',
            'price_per_day' => 'required|numeric',
            'fuel_type' => 'required|string',
            'transmission' => 'required|string',
            'image_url' => 'nullable|string'
        ]);

        $car = Car::create($fields);

        return response($car, 201);
    }

    
    public function show($id) {
        return Car::findOrFail($id);
    }
}