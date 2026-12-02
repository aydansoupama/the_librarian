<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Home', [
    'titre' => 'Ruchers des Toits',
    'miels' => [
        ['nom' => 'Tilleul du canal', 'quartier' => '11e', 'prix' => 9.5, 'disponible' => true],
        ['nom' => 'Châtaignier de Vincennes', 'quartier' => 'Vincennes', 'prix' => 11, 'disponible' => false],
    ],
]));