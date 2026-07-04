<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

class HealthController extends Controller
{
    use ApiResponse;

    public function __invoke(): JsonResponse
    {
        return $this->successResponse([
            'app' => config('app.name'),
            'version' => '1.0.0',
            'mode' => 'api',
            'status' => 'ok',
        ], 'سامانه سالم است.');
    }
}
