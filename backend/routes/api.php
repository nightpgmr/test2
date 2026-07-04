<?php

use App\Http\Controllers\Api\HealthController;
use App\Http\Controllers\Api\HomepageController;
use Illuminate\Support\Facades\Route;

Route::get('/health', HealthController::class)->name('health');
Route::get('/homepage', HomepageController::class)->name('homepage');
