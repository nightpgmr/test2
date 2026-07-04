<?php

namespace App\Services;

use App\Repositories\Contracts\HomepageRepositoryInterface;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;

class HomepageService extends BaseService
{
    private const CACHE_KEY = 'homepage.content';

    private const CACHE_TTL = 3600;

    public function __construct(private HomepageRepositoryInterface $homepageRepository)
    {
    }

    public function getContent(): array
    {
        return Cache::remember(self::CACHE_KEY, self::CACHE_TTL, function () {
            return $this->buildContent($this->homepageRepository->getActiveBlocks());
        });
    }

    public function clearCache(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    private function buildContent(Collection $blocks): array
    {
        $grouped = $blocks->groupBy('type');

        $heroBlocks = $grouped->get('hero', collect())->keyBy('key');
        $featuresSection = $grouped->get('features_section', collect())->first();
        $stepsSection = $grouped->get('steps_section', collect())->first();
        $cta = $grouped->get('cta', collect())->first();

        return [
            'hero' => [
                'badge' => $heroBlocks->get('badge')?->title ?? '',
                'title' => $heroBlocks->get('title')?->title ?? '',
                'subtitle' => $heroBlocks->get('subtitle')?->description ?? '',
                'primary_button' => $heroBlocks->get('primary_button')?->button_label ?? '',
                'secondary_button' => $heroBlocks->get('secondary_button')?->button_label ?? '',
            ],
            'stats' => $grouped->get('stat', collect())->map(fn ($block) => [
                'key' => $block->key,
                'value' => $block->value,
                'label' => $block->title,
            ])->values()->all(),
            'features' => [
                'title' => $featuresSection?->title ?? '',
                'subtitle' => $featuresSection?->description ?? '',
                'items' => $grouped->get('feature', collect())->map(fn ($block) => [
                    'icon' => $block->icon,
                    'title' => $block->title,
                    'description' => $block->description,
                ])->values()->all(),
            ],
            'steps' => [
                'title' => $stepsSection?->title ?? '',
                'subtitle' => $stepsSection?->description ?? '',
                'items' => $grouped->get('step', collect())->map(fn ($block) => [
                    'step' => $block->value,
                    'title' => $block->title,
                    'description' => $block->description,
                ])->values()->all(),
            ],
            'cta' => [
                'title' => $cta?->title ?? '',
                'subtitle' => $cta?->description ?? '',
                'button_label' => $cta?->button_label ?? '',
            ],
        ];
    }
}
