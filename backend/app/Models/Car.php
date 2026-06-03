<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    protected $fillable = [
    'brand',
    'model',
    'year',
    'price_per_day',
    'fuel_type',
    'transmission',
    'image_url',
    'status'
];
    use HasFactory;
}
