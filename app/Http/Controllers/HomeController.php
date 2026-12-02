<?php

namespace App\Http\Controllers;

use App\Services\OpenLibrary;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(OpenLibrary $openLibrary): Response
    {
        return Inertia::render('Home', [
            'picks' => $this->picks($openLibrary),
            'releases' => $this->releases($openLibrary),
            'events' => $this->events(),
        ]);
    }

    private function picks(OpenLibrary $openLibrary): array
    {
        $picks = [
            [
                'title' => 'L’Étranger',
                'author' => 'Albert Camus',
                'genre' => 'Roman',
                'note' => 'Cent cinquante pages, une phrase d’ouverture que tout le monde connaît, et pourtant on le relit toujours autrement.',
                'bookseller' => 'Lucie',
                'cover' => ['bg' => '#ad3158', 'ink' => '#ffffff'],
            ],
            [
                'title' => 'Petit Pays',
                'author' => 'Gaël Faye',
                'genre' => 'Roman',
                'note' => 'L’enfance au Burundi, puis la guerre qui arrive. Un livre doux et terrible à la fois.',
                'bookseller' => 'Malik',
                'cover' => ['bg' => '#e6b7bc', 'ink' => '#3a1e2c'],
            ],
            [
                'title' => 'La Horde du Contrevent',
                'author' => 'Alain Damasio',
                'genre' => 'Science-fiction',
                'note' => 'Les cent premières pages résistent. Ensuite, impossible de le lâcher.',
                'bookseller' => 'Inès',
                'cover' => ['bg' => '#6e5560', 'ink' => '#ffffff'],
            ],
        ];

        return array_map(
            fn (array $pick) => [
                ...$pick,
                ...($openLibrary->find($pick['title'], $pick['author'])
                    ?? ['year' => null, 'coverUrl' => null, 'link' => null]),
            ],
            $picks,
        );
    }

    private function releases(OpenLibrary $openLibrary): array
    {
        $releases = [
            ['title' => 'Jacaranda', 'author' => 'Gaël Faye', 'genre' => 'Roman'],
            ['title' => 'Houris', 'author' => 'Kamel Daoud', 'genre' => 'Roman'],
            ['title' => 'Vivre vite', 'author' => 'Brigitte Giraud', 'genre' => 'Roman'],
            ['title' => 'La plus secrète mémoire des hommes', 'author' => 'Mohamed Mbougar Sarr', 'genre' => 'Roman'],
            ['title' => 'Cher connard', 'author' => 'Virginie Despentes', 'genre' => 'Roman'],
            ['title' => 'Le Mage du Kremlin', 'author' => 'Giuliano da Empoli', 'genre' => 'Roman'],
            ['title' => 'Le jeune homme', 'author' => 'Annie Ernaux', 'genre' => 'Récit'],
            ['title' => 'L’Anomalie', 'author' => 'Hervé Le Tellier', 'genre' => 'Roman'],
        ];

        return array_map(
            fn (array $book) => [
                ...$book,
                'coverUrl' => $openLibrary->find($book['title'], $book['author'])['coverUrl'] ?? null,
            ],
            $releases,
        );
    }

    private function events(): array
    {
        $events = collect([
            [
                'start' => '2026-11-19T19:00:00+01:00',
                'type' => 'Club de lecture',
                'title' => 'Les Années, d’Annie Ernaux',
                'text' => 'On parle mémoire, photos de famille et de ce que le livre a réveillé chez chacun.',
                'access' => 'Gratuit, sur inscription',
            ],
            [
                'start' => '2026-12-09T15:00:00+01:00',
                'type' => 'Heure du conte',
                'title' => 'Contes d’hiver',
                'text' => 'Une heure de lectures à voix haute dans le coin des enfants, chocolat chaud compris.',
                'access' => 'Gratuit, de 3 à 7 ans',
            ],
            [
                'start' => '2026-12-17T19:00:00+01:00',
                'type' => 'Club de lecture',
                'title' => 'Petit Pays, de Gaël Faye',
                'text' => 'Le livre du mois, choisi par Malik. Venez même si vous ne l’avez pas fini.',
                'access' => 'Gratuit, sur inscription',
            ],
            [
                'start' => '2026-12-19T10:30:00+01:00',
                'type' => 'Atelier',
                'title' => 'Trouver le bon livre à offrir',
                'text' => 'Dites-nous pour qui vous cherchez, on vous propose trois livres. Emballage offert.',
                'access' => 'Entrée libre',
            ],
            [
                'start' => '2027-01-15T19:00:00+01:00',
                'type' => 'Soirée',
                'title' => 'La rentrée d’hiver de vos libraires',
                'text' => 'Lucie, Malik et Inès présentent les livres de janvier qu’ils ont déjà lus.',
                'access' => 'Gratuit, sur inscription',
            ],
            [
                'start' => '2027-01-23T14:00:00+01:00',
                'type' => 'Atelier d’écriture',
                'title' => 'Écrire une lettre qu’on n’enverra pas',
                'text' => 'Deux heures d’exercices courts, pour débutants comme pour habitués.',
                'access' => '15 €, sur inscription',
            ],
        ])->sortBy('start');

        [$upcoming, $past] = $events->partition(
            fn (array $event) => Carbon::parse($event['start'])->isFuture()
        );

        return [
            'upcoming' => $upcoming->values(),
            'past' => $past->sortByDesc('start')->values(),
        ];
    }
}