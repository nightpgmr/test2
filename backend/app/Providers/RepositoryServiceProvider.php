<?php

namespace App\Providers;

use App\Repositories\Contracts\HomepageRepositoryInterface;
use App\Repositories\HomepageRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(HomepageRepositoryInterface::class, HomepageRepository::class);
    }

    public function boot(): void
    {
        //
    }
}
