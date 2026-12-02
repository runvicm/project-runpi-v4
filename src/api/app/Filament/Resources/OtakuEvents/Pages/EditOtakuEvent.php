<?php

namespace App\Filament\Resources\OtakuEvents\Pages;

use App\Filament\Resources\OtakuEvents\OtakuEventResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditOtakuEvent extends EditRecord
{
    protected static string $resource = OtakuEventResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
