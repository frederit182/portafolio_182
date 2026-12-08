import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { readStorage, writeStorage } from '../storage.js';

const states = ['Pendiente', 'En curso', 'Hecho'];
const priorities = ['Normal', 'Alta', 'Baja'];
const key = 'portafolio-enfoque-v1';
const initialTasks = [
  { id: '1', title: 'Bocetar la página de inicio', stage: 'Pendiente', priority: 'Alta', date: '' },
  { id: '2', title: 'Preparar el prototipo móvil', stage: 'En curso', priority: 'Normal', date: '' },
  { id: '3', title: 'Definir la idea del proyecto', stage: 'Hecho', priority: 'Baja', date: '' },
];
const emptyTask = { title: '', priority: 'Normal', date: '' };

function TaskCard({ task, onMove, onEdit, onRemove }) {
  const dueDate = task.date && task.date.split('-').reverse().join('/');
  return <li className="task">
    <strong>{task.title}</strong>
    <span className="task-meta">Prioridad {task.priority.toLowerCase()}{dueDate && ` · Entrega ${dueDate}`}</span>
    <label className="field" style={{ flexBasis: 'auto' }}>Estado
      <select value={task.stage} aria-label={`Estado de ${task.title}`} onChange={event => onMove(task, event.target.value)}>
        {states.map(stage => <option key={stage}>{stage}</option>)}
      </select>
    </label>
    <div className="actions">
      <button className="subtle" aria-label={`Editar ${task.title}`} onClick={() => onEdit(task)}>Editar</button>
      <button className="subtle" aria-label={`Eliminar ${task.title}`} onClick={() => onRemove(task)}>Eliminar</button>
    </div>
  </li>;
}

function App() {
  const [tasks, setTasks] = useState(() => readStorage(key, initialTasks));
  const [draft, setDraft] = useState(emptyTask);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const [notice, setNotice] = useState('');
  const titleInput = useRef(null);
  const boardHeading = useRef(null);

  function commit(nextTasks, message) {
    setTasks(nextTasks);
    setNotice(writeStorage(key, nextTasks) ? message : 'El navegador no pudo guardar el cambio.');
  }

  function clearDraft() {
    setEditing(null);
    setDraft(emptyTask);
    titleInput.current.focus();
  }

  function submit(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setNotice('Escribe un título para la tarea.');
      titleInput.current.focus();
      return;
    }
    const data = { ...draft, title };
    const nextTasks = editing
      ? tasks.map(task => task.id === editing ? { ...task, ...data } : task)
      : [...tasks, { ...data, stage: 'Pendiente', id: crypto.randomUUID() }];
    commit(nextTasks, editing ? 'Tarea actualizada.' : 'Tarea creada en Pendiente.');
    if (filter && filter !== draft.priority) setFilter('');
    clearDraft();
  }

  function edit(task) {
    setEditing(task.id);
    setDraft({ title: task.title, priority: task.priority, date: task.date });
    titleInput.current.focus();
  }

  function move(task, stage) {
    commit(tasks.map(entry => entry.id === task.id ? { ...entry, stage } : entry), `Tarea movida a ${stage}.`);
    requestAnimationFrame(() => document.getElementById(`lane-${states.indexOf(stage)}`).focus());
  }

  function remove(task) {
    commit(tasks.filter(entry => entry.id !== task.id), 'Tarea eliminada.');
    if (editing === task.id) clearDraft();
    else boardHeading.current.focus();
  }

  return <>
    <section className="panel" aria-labelledby="form-title">
      <h2 id="form-title">{editing ? 'Editar tarea' : 'Nueva tarea'}</h2>
      <form className="controls" onSubmit={submit}>
        <label className="field wide">Título<input ref={titleInput} required maxLength={70} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="Ej. Revisar el prototipo" /></label>
        <label className="field">Prioridad<select value={draft.priority} onChange={event => setDraft({ ...draft, priority: event.target.value })}>{priorities.map(priority => <option key={priority}>{priority}</option>)}</select></label>
        <label className="field">Fecha de entrega<input type="date" value={draft.date} onChange={event => setDraft({ ...draft, date: event.target.value })} /></label>
        <button>{editing ? 'Guardar cambios' : 'Crear tarea'}</button>
        {editing && <button className="subtle" type="button" onClick={clearDraft}>Cancelar</button>}
      </form>
      <p className="status" role="status">{notice}</p>
    </section>
    <section className="panel" aria-labelledby="tablero">
      <h2 id="tablero" tabIndex={-1} ref={boardHeading}>Tablero</h2>
      <div className="controls"><label className="field">Filtrar por prioridad<select value={filter} onChange={event => setFilter(event.target.value)}><option value="">Todas</option>{priorities.map(priority => <option key={priority}>{priority}</option>)}</select></label></div>
      <div className="board">
        {states.map((stage, index) => {
          const lane = tasks.filter(task => task.stage === stage && (!filter || task.priority === filter));
          const heading = `lane-${index}`;
          return <section className="lane" aria-labelledby={heading} key={stage}>
            <h3 id={heading} tabIndex={-1}>{stage} ({lane.length})</h3>
            {lane.length ? <ul className="rows">{lane.map(task => <TaskCard key={task.id} task={task} onMove={move} onEdit={edit} onRemove={remove} />)}</ul> : <p className="empty">Sin tareas.</p>}
          </section>;
        })}
      </div>
    </section>
  </>;
}

createRoot(document.getElementById('app')).render(<App />);
