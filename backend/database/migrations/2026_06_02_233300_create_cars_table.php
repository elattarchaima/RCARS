<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up()
   {
    Schema::create('cars', function (Blueprint $table) {
        $table->id();
        $table->string('brand');       
        $table->string('model');       
        $table->integer('year');        
        $table->text('description')->nullable();
        $table->decimal('price_per_day', 8, 2); 
        $table->string('fuel_type');   
        $table->string('transmission'); 
        $table->string('image_url')->nullable(); 
        $table->string('location')->default('Agadir'); 
        $table->string('status')->default('available'); 
        $table->timestamps();
    });
}

    
    public function down()
    {
        Schema::dropIfExists('cars');
    }
};
