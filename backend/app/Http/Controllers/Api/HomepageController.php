<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\HomepageResource;
use App\Services\HomepageService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

class HomepageController extends Controller
{
    use ApiResponse;

    public function __construct(private HomepageService $homepageService)
    {
    }

    public function __invoke(): JsonResponse
    {
        return $this->successResponse(
            new HomepageResource($this->homepageService->getContent()),
            'محتوای صفحه اصلی با موفقیت دریافت شد.'
        );
    }
}
