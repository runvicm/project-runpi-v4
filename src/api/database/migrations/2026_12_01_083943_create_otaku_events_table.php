<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('otaku_events', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();

            $table->date('start_date');
            $table->date('end_date');            // same as start_date for a one-day event
            $table->string('time');              // display text, e.g. "11am – 8pm"
            $table->string('hall')->nullable();

            // Details
            $table->string('summary')->nullable();        // "[One-line summary]"
            $table->text('description')->nullable();      // About
            $table->string('price')->nullable();          // text: "Free", "₱500 – ₱1,500"
            $table->string('ticket_url')->nullable();     // "Get tickets" button

            $table->foreignId('location_id')->constrained();
            $table->string('status')->default('pending');  // pending, published, rejected
            $table->timestamps();

            $table->index('start_date');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('otaku_events');
    }
};
