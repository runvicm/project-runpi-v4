<?php

namespace App\Filament\Resources\OtakuEvents\Pages;

use App\Filament\Resources\OtakuEvents\OtakuEventResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewOtakuEvent extends ViewRecord
{
    protected static string $resource = OtakuEventResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
