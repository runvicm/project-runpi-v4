<?php

namespace App\Filament\Resources\OtakuEvents;

use App\Filament\Resources\OtakuEvents\Pages\CreateOtakuEvent;
use App\Filament\Resources\OtakuEvents\Pages\EditOtakuEvent;
use App\Filament\Resources\OtakuEvents\Pages\ListOtakuEvents;
use App\Filament\Resources\OtakuEvents\Pages\ViewOtakuEvent;
use App\Filament\Resources\OtakuEvents\Schemas\OtakuEventForm;
use App\Filament\Resources\OtakuEvents\Schemas\OtakuEventInfolist;
use App\Filament\Resources\OtakuEvents\Tables\OtakuEventsTable;
use App\Models\OtakuEvent;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class OtakuEventResource extends Resource
{
    protected static ?string $model = OtakuEvent::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static ?string $recordTitleAttribute = 'Otaku Events';

    public static function form(Schema $schema): Schema
    {
        return OtakuEventForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return OtakuEventInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return OtakuEventsTable::configure($table);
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
            'index' => ListOtakuEvents::route('/'),
            'create' => CreateOtakuEvent::route('/create'),
            'view' => ViewOtakuEvent::route('/{record}'),
            'edit' => EditOtakuEvent::route('/{record}/edit'),
        ];
    }
}
