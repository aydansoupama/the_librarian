<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>html{background:#14080e}</style>
   
        {{-- Navigateur et appareils --}}
    <meta name="theme-color" content="#14080e">
    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}">

    {{-- Adresse officielle de la page --}}
    <link rel="canonical" href="{{ url()->current() }}">

    {{-- Aperçu quand on partage le lien (réseaux sociaux, messageries) --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="The Librarian">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:title" content="The Librarian, librairie indépendante">
    <meta property="og:description" content="Coups de cœur des libraires, nouveautés et rendez-vous : une librairie de quartier depuis 1987.">
    <meta property="og:image" content="{{ asset('og-image.jpg') }}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="The Librarian, librairie indépendante">
    <meta name="twitter:card" content="summary_large_image">

    {{-- Polices : connexion anticipée, puis chargement --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Figtree:wght@400;500;700&display=swap">

    {{-- Données structurées : Google comprend que c'est une librairie, avec ses horaires --}}
    <script type="application/ld+json">
        {!! json_encode([
            '@context' => 'https://schema.org',
            '@type' => 'BookStore',
            'name' => 'The Librarian',
            'url' => url('/'),
            'image' => asset('og-image.jpg'),
            'description' => 'Librairie indépendante de quartier depuis 1987 : coups de cœur des libraires, nouveautés, clubs de lecture et ateliers.',
            'foundingDate' => '1987',
            'openingHoursSpecification' => [
                [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => 'Monday',
                    'opens' => '14:00',
                    'closes' => '19:00',
                ],
                [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                    'opens' => '10:00',
                    'closes' => '19:00',
                ],
            ],
            'telephone' => '+33 1 23 45 67 89',
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => 'Avenue du Livre',
                'postalCode' => '75001',
                'addressLocality' => '1',
                'addressCountry' => 'FR',
            ],
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
    </script>

    @viteReactRefresh
    @vite('resources/js/app.tsx')
    <x-inertia::head />
</head>

<body>
    <x-inertia::app />
</body>

</html>