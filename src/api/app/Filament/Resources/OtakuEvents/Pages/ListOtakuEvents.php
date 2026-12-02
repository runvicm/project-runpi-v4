<?php

namespace App\Filament\Resources\OtakuEvents\Pages;

use App\Filament\Resources\OtakuEvents\OtakuEventResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListOtakuEvents extends ListRecords
{
    protected static string $resource = OtakuEventResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
