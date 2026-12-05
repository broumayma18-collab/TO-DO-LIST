import { useEffect, useState } from 'react';
import './App.css';

const THEMES = [
  { id: 'light', name: 'Clair', color: '#570df8' },
  { id: 'emerald', name: 'Émeraude', color: '#009485' },
  { id: 'corporate', name: 'Corporate', color: '#4b6bfb' },
  { id: 'autumn', name: 'Automne', color: '#8c0327' },
  { id: 'lemonade', name: 'Citron', color: '#519903' },
  { id: 'winter', name: 'Hiver', color: '#394e6a' },
  { id: 'cupcake', name: 'Cupcake', color: '#65c3c8' },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todoTasks')) || [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState('');
  const [theme, setTheme] = useState(
    () => localStorage.getItem('todoTheme') || 'emerald'
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('todoTheme', theme);
  }, [theme]);

  const addTask = (event) => {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;

    setTasks((current) => [
      {
        id: Date.now(),
        title,
        done: false,
        date: new Date().toLocaleDateString('fr-FR'),
      },
      ...current,
    ]);
    setText('');
  };

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col bg-base-200">
      <header className="navbar bg-base-100 shadow-md px-4 sm:px-8">
        <div className="flex-1 gap-2">
          <button
            className="btn btn-ghost btn-square"
            type="button"
            aria-label="Ouvrir les thèmes"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
          <span className="text-xl font-bold text-primary">To-Do App</span>
        </div>
        <div className="flex-none gap-2">
          <span className="badge badge-primary">
            {tasks.filter((task) => !task.done).length}
          </span>
          <button
            className="btn btn-ghost btn-circle"
            type="button"
            aria-label="Changer de couleur"
            onClick={() => setMenuOpen(true)}
          >
            ◐
          </button>
          <div className="avatar placeholder">
            <div className="w-10 rounded-full bg-primary text-primary-content">
              <span>YK</span>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <aside className="menu w-72 gap-2 overflow-y-auto bg-base-100 p-4 shadow-xl">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-lg font-bold">Choisir une couleur</h2>
              <button
                className="btn btn-ghost btn-sm btn-circle"
                type="button"
                aria-label="Fermer"
                onClick={() => setMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={theme === item.id ? 'active' : ''}
                onClick={() => {
                  setTheme(item.id);
                  setMenuOpen(false);
                }}
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </button>
            ))}
          </aside>
          <button
            className="flex-1 cursor-pointer border-0 bg-black/40"
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}

      <main className="mx-auto w-full max-w-5xl flex-1 p-6 sm:p-10">
        <h1 className="mb-6 text-2xl font-bold">Ma To-Do List</h1>
        <form className="mb-6 flex flex-col gap-3 sm:flex-row" onSubmit={addTask}>
          <input
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Nouvelle tâche"
            aria-label="Nouvelle tâche"
            className="input input-bordered input-primary min-w-0 flex-1"
          />
          <button type="submit" className="btn btn-primary">
            Ajouter
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="rounded-box border border-dashed border-base-300 bg-base-100/60 p-10 text-center opacity-70">
            Aucune tâche pour le moment.
          </p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                className="card card-side items-center justify-between gap-4 border-l-4 border-primary bg-base-100 p-4 shadow"
                key={task.id}
              >
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className="min-w-0">
                    <span
                      className={`block font-semibold ${
                        task.done ? 'text-base-content/50 line-through' : ''
                      }`}
                    >
                      {task.title}
                    </span>
                    <span className="block text-xs opacity-60">
                      Ajoutée le {task.date}
                    </span>
                  </span>
                </label>
                <button
                  type="button"
                  className="btn btn-error btn-sm"
                  onClick={() => deleteTask(task.id)}
                >
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="mt-8 border-t border-base-300 bg-base-100">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 p-8 sm:grid-cols-2 lg:grid-cols-4">
          <section>
            <h3 className="mb-3 text-xl font-bold text-primary">To-Do App</h3>
            <p className="text-sm opacity-70">
              Gérez vos tâches efficacement avec style et simplicité.
            </p>
          </section>
          <nav className="flex flex-col items-start gap-2">
            <h4 className="mb-1 font-semibold">Liens Utiles</h4>
            <a className="link link-hover text-sm" href="#accueil">Accueil</a>
            <a className="link link-hover text-sm" href="#apropos">À propos</a>
            <a className="link link-hover text-sm" href="#contact">Contact</a>
            <a className="link link-hover text-sm" href="#confidentialite">
              Politique de confidentialité
            </a>
          </nav>
          <nav className="flex flex-col items-start gap-2">
            <h4 className="mb-1 font-semibold">Ressources</h4>
            <a className="link link-hover text-sm" href="#documentation">Documentation</a>
            <a className="link link-hover text-sm" href="#faq">FAQ</a>
            <a className="link link-hover text-sm" href="#blog">Blog</a>
          </nav>
          <nav className="flex flex-col items-start gap-2">
            <h4 className="mb-1 font-semibold">Suivez-nous</h4>
            <div className="flex gap-3">
              <a className="btn btn-ghost btn-circle btn-sm" href="#github" aria-label="GitHub">
                GH
              </a>
              <a className="btn btn-ghost btn-circle btn-sm" href="#twitter" aria-label="Twitter">
                𝕏
              </a>
              <a className="btn btn-ghost btn-circle btn-sm font-bold" href="#linkedin" aria-label="LinkedIn">
                in
              </a>
            </div>
          </nav>
        </div>
        <div className="pb-5 text-center text-xs opacity-60">
          <p>© 2026 To-Do App. Tous droits réservés.</p>
          <p>Réalisé par Youness KHAMLICHI IDRISSI.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
