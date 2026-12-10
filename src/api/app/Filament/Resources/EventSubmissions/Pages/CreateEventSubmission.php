<?php

namespace App\Filament\Resources\EventSubmissions\Pages;

use App\Filament\Resources\EventSubmissions\EventSubmissionResource;
use Filament\Resources\Pages\CreateRecord;

class CreateEventSubmission extends CreateRecord
{
    protected static string $resource = EventSubmissionResource::class;
}
