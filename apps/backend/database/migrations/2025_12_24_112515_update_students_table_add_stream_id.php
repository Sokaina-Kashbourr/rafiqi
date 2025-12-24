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
        Schema::table('students', function (Blueprint $table) {
            // Add stream_id column
            $table->foreignId('stream_id')->after('phone_number')->constrained('streams')->onDelete('restrict');
            // Remove old stream enum column
            $table->dropColumn('stream');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('students', function (Blueprint $table) {
            // Restore stream enum column
            $table->enum('stream', ['science', 'literature'])->after('phone_number');
            // Drop foreign key and stream_id column
            $table->dropForeign(['stream_id']);
            $table->dropColumn('stream_id');
        });
    }
};
