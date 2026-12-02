<?php

namespace App\Services;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class OpenLibrary
{
    /**
     * Cherche un livre et renvoie sa couverture, son année et son lien Open Library.
     * Renvoie null si le livre est introuvable ou si l'API ne répond pas.
     */
    public function find(string $title, string $author): ?array
    {
        $cacheKey = 'openlibrary:' . md5("$title|$author");

        return Cache::remember($cacheKey, now()->addWeek(), function () use ($title, $author) {
            try {
                $response = Http::timeout(5)
                    ->withHeaders(['User-Agent' => 'TheLibrarian/1.0 (site vitrine)'])
                    ->get('https://openlibrary.org/search.json', [
                        'title' => $title,
                        'author' => $author,
                        'fields' => 'key,cover_i,first_publish_year',
                        'limit' => 1,
                    ]);
            } catch (ConnectionException) {
                return null;
            }

            $doc = $response->successful() ? $response->json('docs.0') : null;

            if (! $doc) {
                return null;
            }

            return [
                'year' => $doc['first_publish_year'] ?? null,
                'coverUrl' => isset($doc['cover_i'])
                    ? "https://covers.openlibrary.org/b/id/{$doc['cover_i']}-L.jpg"
                    : null,
                'link' => 'https://openlibrary.org' . $doc['key'],
            ];
        });
    }
}