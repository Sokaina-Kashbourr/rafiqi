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
        Schema::table('subjects', function (Blueprint $table) {
            // Add stream_id column
            $table->foreignId('stream_id')->after('name')->constrained('streams')->onDelete('cascade');
            // Remove old stream enum column
            $table->dropColumn('stream');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('subjects', function (Blueprint $table) {
            // Restore stream enum column
            $table->enum('stream', ['science', 'literature'])->after('name');
            // Drop foreign key and stream_id column
            $table->dropForeign(['stream_id']);
            $table->dropColumn('stream_id');
        });
    }
};
