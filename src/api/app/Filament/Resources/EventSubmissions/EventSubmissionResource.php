<?php

namespace App\Filament\Resources\EventSubmissions;

use App\Filament\Resources\EventSubmissions\Pages\CreateEventSubmission;
use App\Filament\Resources\EventSubmissions\Pages\EditEventSubmission;
use App\Filament\Resources\EventSubmissions\Pages\ListEventSubmissions;
use App\Filament\Resources\EventSubmissions\Pages\ViewEventSubmission;
use App\Filament\Resources\EventSubmissions\Schemas\EventSubmissionForm;
use App\Filament\Resources\EventSubmissions\Schemas\EventSubmissionInfolist;
use App\Filament\Resources\EventSubmissions\Tables\EventSubmissionsTable;
use App\Models\EventSubmission;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class EventSubmissionResource extends Resource
{
    protected static ?string $model = EventSubmission::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static ?string $recordTitleAttribute = 'Event Submission';

    public static function form(Schema $schema): Schema
    {
        return EventSubmissionForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return EventSubmissionInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return EventSubmissionsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListEventSubmissions::route('/'),
            'create' => CreateEventSubmission::route('/create'),
            'view' => ViewEventSubmission::route('/{record}'),
            'edit' => EditEventSubmission::route('/{record}/edit'),
        ];
    }
}
