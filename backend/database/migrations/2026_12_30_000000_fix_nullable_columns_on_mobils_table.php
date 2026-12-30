<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('mobils', function (Blueprint $table) {
            $table->string('foto', 500)->nullable()->change();
            $table->integer('kilometer')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('mobils', function (Blueprint $table) {
            $table->string('foto')->nullable()->change();
            $table->integer('kilometer')->default(0)->nullable(false)->change();
        });
    }
};
