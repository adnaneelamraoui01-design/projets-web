export default function Footer() {
  return (
    <footer className="footer sm:grid-flow-col bg-base-200 text-base-content p-10">
      <aside>
        <p className="text-xl font-bold">To Do List Adnane</p>
        <p>
          Organise tes tâches simplement.
          <br />
          TP React - ENSA Fès
        </p>
      </aside>

      <nav>
        <h6 className="footer-title">Pages</h6>
        <a className="link link-hover" href="/todos">To-Do List</a>
        <a className="link link-hover" href="/films">Films</a>
        <a className="link link-hover" href="/">Connexion</a>
      </nav>

      <nav>
        <h6 className="footer-title">Contact</h6>
        <a className="link link-hover">Email</a>
        <a className="link link-hover">GitHub</a>
      </nav>
    </footer>
  );
}