# Archiwum projektów w panelu administratora

Panel `/studio` i `/studio/archiwum` używają dotychczasowego logowania Cloudflare. Dane, pliki, historia i interfejs pozostają w istniejącym prywatnym repozytorium `lukaszst-cz/zielona-marka-archiwum-projektow`. Worker odczytuje interfejs i wykorzystuje istniejący mechanizm zapisu GitHub. Nie ma drugiej kopii rejestru ani zależności od Render.

Utwórz fine-grained personal access token w GitHub, ograniczony do tego prywatnego repozytorium, z uprawnieniami Contents: Read and write (Metadata: Read). W Cloudflare dodaj sekret `STUDIO_ARCHIVE_TOKEN` z wartością tego tokenu. Hasło panelu pozostaje bez zmian. Token nie może znaleźć się w kodzie klienta ani w historii Git.

Po wdrożeniu sprawdź odrzucenie niezalogowanych żądań do obu endpointów, wyświetlenie istniejących kart, zapis rzeczywistej zmiany, wylogowanie i układ na telefonie. Żądania podlegają limitom rozmiaru i pamięci Cloudflare Workers. Dla dużych plików pozostaje możliwość korzystania z dotychczasowego lokalnego backendu.
