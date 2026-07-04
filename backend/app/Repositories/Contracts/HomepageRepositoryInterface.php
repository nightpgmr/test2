<?php

namespace App\Repositories\Contracts;

use Illuminate\Support\Collection;

interface HomepageRepositoryInterface
{
    public function getActiveBlocks(): Collection;
}
