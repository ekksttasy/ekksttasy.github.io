---
layout: default
title: Eva Kaufman
description: Eva Kaufman | Full-Stack Engineer
---

<div class="forest">
    <h1 class="sr-only">Eva Kaufman</h1>

    <a class="leaf leaf-projects" href="{{ '/projects/' | relative_url }}">
        <svg class="leaf-art" viewBox="0 0 64 64" aria-hidden="true">
            <path class="blade" d="M32 5 C50 14 54 34 32 59 C10 34 14 14 32 5Z" />
            <path class="vein" d="M32 14 V58 M32 26 L23 19 M32 34 L21 27 M32 26 L41 19 M32 34 L43 27 M32 43 L24 38 M32 43 L40 38" />
        </svg>
        projects
    </a>

    <a class="leaf leaf-about" href="{{ '/about/' | relative_url }}">
        <svg class="leaf-art" viewBox="0 0 64 64" aria-hidden="true">
            <path class="blade" d="M32 3 C43 18 43 40 32 60 C21 40 21 18 32 3Z" />
            <path class="vein" d="M32 10 V58 M32 22 L26 16 M32 32 L25 25 M32 22 L38 16 M32 32 L39 25 M32 42 L26 36 M32 42 L38 36" />
        </svg>
        about
    </a>

    <a class="leaf leaf-cv" href="{{ '/cv/' | relative_url }}">
        <svg class="leaf-art" viewBox="0 0 64 64" aria-hidden="true">
            <path class="blade" d="M32 8 C45 11 57 26 51 40 C47 50 39 56 32 60 C25 56 17 50 13 40 C7 26 19 11 32 8Z" />
            <path class="vein" d="M32 16 V59 M32 28 L21 21 M32 38 L18 31 M32 28 L43 21 M32 38 L46 31 M32 47 L23 43 M32 47 L41 43" />
        </svg>
        cv
    </a>

    <a class="leaf leaf-more" href="{{ '/more/' | relative_url }}">
        <svg class="leaf-art" viewBox="0 0 64 64" aria-hidden="true">
            <path class="blade" d="M32 8 C57 12 59 38 32 52 C5 38 7 12 32 8Z M32 52 L32 62" />
            <path class="vein" d="M32 14 V50 M32 24 L20 17 M32 32 L16 26 M32 24 L44 17 M32 32 L48 26 M32 40 L22 36 M32 40 L42 36" />
        </svg>
        more
    </a>

    <button type="button" class="leaf leaf-regrow">
        <svg class="leaf-art" viewBox="0 0 64 64" aria-hidden="true">
            <path class="blade" d="M32 58 V34 M32 34 C20 34 12 26 12 14 C24 14 32 22 32 34Z M32 30 C32 18 40 10 52 10 C52 22 44 30 32 30Z" />
            <path class="vein" d="M32 56 V32 M32 34 L18 20 M32 30 L46 16" />
        </svg>
        regrow
    </button>
</div>

<script defer src="{{ '/assets/js/forest.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/forest-trees.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/forest-glyphs.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
