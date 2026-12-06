<?php

namespace App\Filament\Resources\OtakuEvents\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class OtakuEventInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('name'),
                TextEntry::make('slug'),
                TextEntry::make('start_date')
                    ->date(),
                TextEntry::make('end_date')
                    ->date(),
                TextEntry::make('time'),
                TextEntry::make('location.name')
                    ->label('Venue')
                    ->state(fn($record) => collect([
                        $record->location?->name,
                        $record->location?->address,
                        $record->location?->city,
                        $record->location?->province,
                    ])->filter()->implode(', ')),
                TextEntry::make('status'),
                TextEntry::make('created_at')
                    ->dateTime()
                    ->placeholder('-'),
                TextEntry::make('updated_at')
                    ->dateTime()
                    ->placeholder('-'),
            ]);
    }
}
