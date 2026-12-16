# Archiwum projektów w panelu administratora

Panel `/studio` oraz `/studio/archiwum` używa dotychczasowego logowania Cloudflare. Dane i pliki pozostają w istniejącym prywatnym repozytorium i są obsługiwane przez dotychczasowy backend Render. Nie ma drugiej kopii rejestru.

W Cloudflare, w ustawieniach Workera, dodaj sekret `STUDIO_ARCHIVE_PASSWORD` o wartości istniejącego sekretu `ARCHIVE_PASSWORD` usługi Render. Nie zmieniaj hasła panelu. Render nadal wymaga własnego tokenu GitHub i skonfigurowanego hasła. Hasła ani tokenu nie umieszczaj w GitHub lub w kodzie klienta.

Po wdrożeniu sprawdź odrzucenie niezalogowanych żądań do obu endpointów archiwum, wyświetlenie istniejących kart, zapis rzeczywistej zmiany (bez tworzenia fikcyjnego klienta), wylogowanie i układ na telefonie. Przekazywanie zapisów podlega limitom rozmiaru żądań Cloudflare oraz Render.
