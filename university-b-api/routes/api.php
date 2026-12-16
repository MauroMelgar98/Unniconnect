<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\StudentController;

Route::prefix('academic')->group(function () {

    Route::get(
        '/students',
        [StudentController::class, 'index']
    );

    Route::get(
        '/students/active',
        [StudentController::class, 'active']
    );

    Route::get(
        '/identity/{identity}',
        [StudentController::class, 'findByIdentity']
    );

    Route::get(
        '/verify/{code}',
        [StudentController::class, 'verify']
    );

    Route::get(
        '/students/{code}',
        [StudentController::class, 'show']
    );
});