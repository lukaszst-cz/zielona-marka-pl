import { redirect } from "next/navigation";
import { requireStudioOwner } from "../auth";

export const dynamic = "force-dynamic";

export default async function StudioArchive() {
  if (!(await requireStudioOwner())) redirect("/studio");
  return <main className="studio-archive-page zm-public">
    <div className="studio-archive-shell">
      <div className="studio-archive-actions">
        <a className="studio-back" href="/studio">← Panel administratora</a>
        <form method="post" action="/api/studio/session">
          <input type="hidden" name="_action" value="logout" />
          <button className="button" type="submit">Wyloguj</button>
        </form>
      </div>
      <span className="section-no">PRYWATNE ZAPLECZE</span>
      <h1>Archiwum projektów</h1>
      <p>Istniejący rejestr koncepcji, materiałów, korespondencji i realizacji. Zmiany pozostają w dotychczasowym prywatnym archiwum.</p>
      <iframe className="studio-archive-frame" title="Prywatne archiwum projektów" src="/api/studio/archive" referrerPolicy="no-referrer" />
    </div>
  </main>;
}
