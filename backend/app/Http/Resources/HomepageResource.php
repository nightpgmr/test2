<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HomepageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'hero' => $this->resource['hero'],
            'stats' => $this->resource['stats'],
            'features' => $this->resource['features'],
            'steps' => $this->resource['steps'],
            'cta' => $this->resource['cta'],
        ];
    }
}
