import { requireStudioOwner } from "./auth";
import StudioClient from "./StudioClient";

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const user = await requireStudioOwner();
  if (!user) return <main className="status-entry zm-public studio-entry">
    <section className="status-intro">
      <div>
        <span className="section-no">PRYWATNE ZAPLECZE</span>
        <h1>Panel administratora</h1>
        <p>Zaloguj się, aby zarządzać zapytaniami, klientami, projektami i zadaniami oraz przeglądać prywatne archiwum projektów.</p>
        <a href="/">Wróć na stronę główną</a>
      </div>
      <form className="studio-login-form" method="post" action="/api/studio/session">
        <h2>Logowanie</h2>
        <label>Adres e-mail<input name="email" type="email" required autoComplete="username" /></label>
        <label>Hasło<input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="button" type="submit">Zaloguj się <span aria-hidden="true">↗</span></button>
        <small>Dostęp wyłącznie dla administratora.</small>
      </form>
    </section>
  </main>;
  return <StudioClient ownerEmail={user.email} />;
}
