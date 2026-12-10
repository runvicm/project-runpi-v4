<?php

namespace App\Filament\Resources\EventSubmissions\Pages;

use App\Filament\Resources\EventSubmissions\EventSubmissionResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewEventSubmission extends ViewRecord
{
    protected static string $resource = EventSubmissionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
