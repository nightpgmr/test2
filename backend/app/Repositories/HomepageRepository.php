<?php

namespace App\Repositories;

use App\Models\HomepageBlock;
use App\Repositories\Contracts\HomepageRepositoryInterface;
use Illuminate\Support\Collection;

class HomepageRepository implements HomepageRepositoryInterface
{
    public function __construct(private HomepageBlock $model)
    {
    }

    public function getActiveBlocks(): Collection
    {
        return $this->model
            ->newQuery()
            ->active()
            ->ordered()
            ->get();
    }
}
