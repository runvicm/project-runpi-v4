<?php

namespace App\Filament\Resources\EventSubmissions\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class EventSubmissionForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('date')
                    ->required(),
                TextInput::make('venue')
                    ->required(),
            ]);
    }
}
