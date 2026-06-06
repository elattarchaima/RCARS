<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
   {
    Schema::create('cars', function (Blueprint $table) {
        $table->id();
        $table->string('brand');       // Marque (ex: Dacia)
        $table->string('model');       // Modèle (ex: Logan)
        $table->integer('year');        // Année
        $table->text('description')->nullable();
        $table->decimal('price_per_day', 8, 2); // Prix/jour
        $table->string('fuel_type');   // Diesel, Essence, etc.
        $table->string('transmission'); // Manuelle, Automatique
        $table->string('image_url')->nullable(); 
        $table->string('location')->default('Agadir'); // Agadir, Marrakech, Casablanca
        $table->string('status')->default('available'); // Disponibilité
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('cars');
    }
};
