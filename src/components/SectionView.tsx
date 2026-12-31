import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight, BellRing, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Flame, Pause, Pencil, Play, Plus, RotateCcw, Target, Trash2, X } from 'lucide-react';
import type { NavigationItem, SectionId } from '../data/navigation';

type SectionViewProps = { section: NavigationItem; onNavigate: (section: SectionId) => void };

const defaultHabitDefinitions = [
  { id: 'read', name: 'Leer 10 páginas', icon: '▤', color: 'sage' },
  { id: 'move', name: 'Moverme 30 minutos', icon: '↔', color: 'sage' },
  { id: 'care', name: 'Cuidado personal', icon: '✦', color: 'peach' },
  { id: 'phone', name: 'Sin teléfono primera hora', icon: '◔', color: 'lavender' },
  { id: 'water', name: 'Beber 8 vasos', icon: '◊', color: 'blue' },
];

const habitIcons = ['▤', '↔', '✦', '◔', '◊', '♥', '★', '☀', '●', '✓'];

const dashboardCards = [
  { label: 'Mi calendario', hint: 'Tu tiempo, con otra perspectiva.' },
  { label: 'Tareas', hint: 'Un paso claro bajo la superficie.' },
  { label: 'Hábitos', hint: 'Rituales que fluyen contigo.' },
];

const calendarColors = [
  { id: 'ocean', label: 'Océano', value: '#4dbbb5' },
  { id: 'violet', label: 'Lavanda', value: '#9d87dd' },
  { id: 'peach', label: 'Arena', value: '#d7ad78' },
  { id: 'rose', label: 'Coral', value: '#d8879d' },
  { id: 'sage', label: 'Salvia', value: '#79ba91' },
];

const defaultColorMeanings: Record<string, string> = {
  ocean: 'Recordatorios',
  violet: 'Eventos importantes',
  peach: 'Cumpleaños',
  rose: 'Momentos especiales',
  sage: 'Bienestar',
};

export function SectionView({ section, onNavigate }: SectionViewProps) {
  const Icon = section.icon;
  const isHome = section.id === 'inicio';
  const today = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const [tasks, setTasks] = useState([false, true, false]);
  const [habitDone, setHabitDone] = useState(true);
  const [habitDefinitions, setHabitDefinitions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ocean-flow-habits') ?? 'null');
      if (!Array.isArray(saved)) return defaultHabitDefinitions;
      return saved.map((habit, index) => ({
        id: typeof habit.id === 'string' && habit.id ? habit.id : `habit-${index}-${habit.name}`,
        name: typeof habit.name === 'string' ? habit.name : `Hábito ${index + 1}`,
        icon: typeof habit.icon === 'string' ? habit.icon : '✦',
        color: typeof habit.color === 'string' ? habit.color : 'sage',
      }));
    } catch {
      return defaultHabitDefinitions;
    }
  });
  const [editingHabitId, setEditingHabitId] = useState<string | null>(null);
  const [habitDraftName, setHabitDraftName] = useState('');
  const [habitDraftIcon, setHabitDraftIcon] = useState('✦');
  const [addingHabit, setAddingHabit] = useState(false);
  useEffect(() => {
    localStorage.setItem('ocean-flow-habits', JSON.stringify(habitDefinitions));
  }, [habitDefinitions]);
  const editHabit = (habit: { id: string; name: string; icon: string }) => {
    setEditingHabitId(habit.id);
    setHabitDraftName(habit.name);
    setHabitDraftIcon(habit.icon);
  };
  const saveHabitName = () => {
    const name = habitDraftName.trim();
    if (!name) return;
    if (editingHabitId) {
      setHabitDefinitions((current) => current.map((habit) => habit.id === editingHabitId ? { ...habit, name, icon: habitDraftIcon } : habit));
      setEditingHabitId(null);
    } else {
      setHabitDefinitions((current) => [...current, { id: `habit-${Date.now()}`, name, icon: habitDraftIcon, color: 'sage' }]);
      setAddingHabit(false);
    }
    setHabitDraftName('');
    setHabitDraftIcon('✦');
  };
  const deleteHabit = (habitId: string) => {
    setHabitDefinitions((current) => current.filter((habit) => habit.id !== habitId));
  };
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<string | null>(null);
  const [draftCalendarNote, setDraftCalendarNote] = useState('');
  const [draftCalendarColor, setDraftCalendarColor] = useState('');
  const [pomodoroMinutes, setPomodoroMinutes] = useState(() => {
    const saved = Number(localStorage.getItem('ocean-flow-pomodoro-minutes'));
    return saved > 0 ? saved : 25;
  });
  const [pomodoroSeconds, setPomodoroSeconds] = useState(() => pomodoroMinutes * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(() => {
    const saved = Number(localStorage.getItem('ocean-flow-pomodoro-fish'));
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  });
  const [pomodoroGoal, setPomodoroGoal] = useState(() => {
    const saved = Number(localStorage.getItem('ocean-flow-pomodoro-goal'));
    return saved > 0 ? saved : 4;
  });
  useEffect(() => {
    localStorage.setItem('ocean-flow-pomodoro-minutes', String(pomodoroMinutes));
  }, [pomodoroMinutes]);
  useEffect(() => {
    localStorage.setItem('ocean-flow-pomodoro-goal', String(pomodoroGoal));
  }, [pomodoroGoal]);
  useEffect(() => {
    localStorage.setItem('ocean-flow-pomodoro-fish', String(completedPomodoros));
  }, [completedPomodoros]);
  useEffect(() => {
    if (!pomodoroRunning) return;
    const timer = window.setInterval(() => {
      setPomodoroSeconds((seconds) => {
        if (seconds > 1) return seconds - 1;
        setPomodoroRunning(false);
        setCompletedPomodoros((count) => count + 1);
        return pomodoroMinutes * 60;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pomodoroRunning, pomodoroMinutes]);
  const pomodoroProgress = ((pomodoroMinutes * 60 - pomodoroSeconds) / (pomodoroMinutes * 60)) * 100;
  const pomodoroTime = `${String(Math.floor(pomodoroSeconds / 60)).padStart(2, '0')}:${String(pomodoroSeconds % 60).padStart(2, '0')}`;
  const [habitChecks, setHabitChecks] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('ocean-flow-habit-checks') ?? '{}') as Record<string, boolean>;
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem('ocean-flow-habit-checks', JSON.stringify(habitChecks));
  }, [habitChecks]);
  const [calendarNotes, setCalendarNotes] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('ocean-flow-calendar-notes') ?? '{}') as Record<string, string>;
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem('ocean-flow-calendar-notes', JSON.stringify(calendarNotes));
  }, [calendarNotes]);
  const [calendarDayColors, setCalendarDayColors] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('ocean-flow-calendar-colors') ?? '{}') as Record<string, string>;
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem('ocean-flow-calendar-colors', JSON.stringify(calendarDayColors));
  }, [calendarDayColors]);
  const [colorMeanings, setColorMeanings] = useState<Record<string, string>>(() => {
    try {
      return { ...defaultColorMeanings, ...(JSON.parse(localStorage.getItem('ocean-flow-calendar-color-meanings') ?? '{}') as Record<string, string>) };
    } catch {
      return defaultColorMeanings;
    }
  });
  useEffect(() => {
    localStorage.setItem('ocean-flow-calendar-color-meanings', JSON.stringify(colorMeanings));
  }, [colorMeanings]);
  const calendar = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    return { year, month, firstDay, days };
  }, [calendarMonth]);
  const monthName = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(calendarMonth);
  const realToday = new Date();
  const trackerKey = `${calendar.year}-${calendar.month}`;
  const toggleHabit = (habitIndex: number, day: number) => {
    const key = `${trackerKey}-${habitIndex}-${day}`;
    setHabitChecks((current) => ({ ...current, [key]: !current[key] }));
  };
  const completedByHabit = habitDefinitions.map((_, habitIndex) =>
    Array.from({ length: calendar.days }, (_, index) => index + 1).filter((day) => habitChecks[`${trackerKey}-${habitIndex}-${day}`]).length
  );
  const completedTotal = completedByHabit.reduce((total, count) => total + count, 0);
  const monthNoteEntries = Array.from({ length: calendar.days }, (_, index) => {
    const day = index + 1;
    const note = calendarNotes[`${trackerKey}-${day}`] ?? '';
    return { day, note, color: calendarDayColors[`${trackerKey}-${day}`] };
  }).filter((entry) => entry.note.trim() || entry.color);
  const noteWordCount = monthNoteEntries.reduce((total, entry) => total + entry.note.trim().split(/\s+/).filter(Boolean).length, 0);
  const noteCharacterCount = monthNoteEntries.reduce((total, entry) => total + entry.note.length, 0);
  const noteCoverage = Math.round((monthNoteEntries.filter((entry) => entry.note.trim()).length / calendar.days) * 100);
  const openCalendarDay = (noteKey: string) => {
    setSelectedCalendarDay(noteKey);
    setDraftCalendarNote(calendarNotes[noteKey] ?? '');
    setDraftCalendarColor(calendarDayColors[noteKey] ?? '');
  };
  const saveCalendarDay = () => {
    if (!selectedCalendarDay) return;
    setCalendarNotes((current) => ({ ...current, [selectedCalendarDay]: draftCalendarNote }));
    setCalendarDayColors((current) => {
      const next = { ...current };
      if (draftCalendarColor) next[selectedCalendarDay] = draftCalendarColor;
      else delete next[selectedCalendarDay];
      return next;
    });
    setSelectedCalendarDay(null);
  };

  return (
    <>
      <div className="breadcrumb"><span>OCEAN FLOW</span><span className="breadcrumb-divider">/</span><strong>{section.label.toUpperCase()}</strong></div>

      {isHome ? (
        <section className="home-welcome">
          <div>
            <p className="home-date"><CalendarDays size={14} />{today}</p>
            <h1>Buen día, <em>qué bueno verte</em></h1>
            <p>Tu espacio está en calma. Aquí tienes el panorama de hoy.</p>
          </div>
          <div className="next-nudge">
            <div><span>Próximo recordatorio</span><strong>10:30 am</strong></div>
            <BellRing size={20} />
          </div>
        </section>
      ) : section.id === 'calendario' ? (
        <section className="calendar-workspace" aria-label="Calendario mensual">
          <div className="calendar-workspace-toolbar">
            <div><p className="eyebrow">TU TIEMPO</p><h2>Calendario mensual</h2></div>
            <div className="calendar-workspace-nav">
              <button type="button" aria-label="Mes anterior" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}><ChevronLeft size={17} /></button>
              <strong>{monthName}</strong>
              <button type="button" aria-label="Mes siguiente" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}><ChevronRight size={17} /></button>
              <button type="button" className="small-button" onClick={() => setCalendarMonth(new Date(realToday.getFullYear(), realToday.getMonth(), 1))}>Hoy</button>
            </div>
          </div>

          <div className="calendar-month-grid">
            {['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'].map((day) => <div className="calendar-weekday" key={day}>{day}</div>)}
            {Array.from({ length: calendar.firstDay }, (_, index) => <div className="calendar-day calendar-day-empty" key={`blank-${index}`} />)}
            {Array.from({ length: calendar.days }, (_, index) => index + 1).map((day) => {
              const noteKey = `${trackerKey}-${day}`;
              const isToday = calendar.year === realToday.getFullYear() && calendar.month === realToday.getMonth() && day === realToday.getDate();
              const selected = selectedCalendarDay === noteKey;
              return (
                <button
                  type="button"
                  className={`calendar-day calendar-day-button${isToday ? ' today' : ''}${calendarNotes[noteKey]?.trim() ? ' has-note' : ''}${calendarDayColors[noteKey] ? ' colored-day' : ''}${selected ? ' selected-day' : ''}`}
                  style={calendarDayColors[noteKey] ? { '--day-color': calendarDayColors[noteKey] } as CSSProperties : undefined}
                  key={day}
                  onClick={() => openCalendarDay(noteKey)}
                  aria-label={`Abrir notas del día ${day} de ${monthName}`}
                >
                  <span className="calendar-day-number"><strong>{day}</strong>{isToday && <span>Hoy</span>}</span>
                  {calendarNotes[noteKey]?.trim() ? <span className="calendar-note-preview">{calendarNotes[noteKey]}</span> : <span className="calendar-empty-preview">Sin notas</span>}
                  {calendarDayColors[noteKey] && <span className="calendar-day-color" style={{ backgroundColor: calendarDayColors[noteKey] }} />}
                </button>
              );
            })}
          </div>
          <p className="calendar-help">Toca un día para abrir sus notas y elegir un color. Pulsa Guardar para confirmar los cambios.</p>
          {selectedCalendarDay && (() => {
            const selectedDay = Number(selectedCalendarDay.split('-').at(-1));
            return (
              <div className="calendar-editor-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCalendarDay(null); }}>
                <section className="calendar-editor" role="dialog" aria-modal="true" aria-labelledby="calendar-editor-title">
                  <div className="calendar-editor-heading">
                    <div><p className="eyebrow">NOTAS DEL DIA</p><h2 id="calendar-editor-title">{selectedDay} de {monthName}</h2></div>
                    <button type="button" aria-label="Cerrar editor" onClick={() => setSelectedCalendarDay(null)}><X size={18} /></button>
                  </div>
                  <label className="calendar-editor-label" htmlFor="calendar-editor-note">Escribe lo que quieres recordar</label>
                  <textarea id="calendar-editor-note" value={draftCalendarNote} onChange={(event) => setDraftCalendarNote(event.target.value)} placeholder="Ejemplo: Cumpleaños de mamá, reunión..." autoFocus />
                  <div className="calendar-editor-color">
                    <span>Elige un color para este día</span>
                    <div>
                      {calendarColors.map((color) => (
                        <button type="button" key={color.id} className={draftCalendarColor === color.value ? 'selected' : ''} style={{ backgroundColor: color.value }} aria-label={`Usar color ${color.label}`} aria-pressed={draftCalendarColor === color.value} onClick={() => setDraftCalendarColor(color.value)} />
                      ))}
                      <button type="button" className={`clear-color${!draftCalendarColor ? ' selected' : ''}`} aria-label="Quitar color" aria-pressed={!draftCalendarColor} onClick={() => setDraftCalendarColor('')}>Sin color</button>
                    </div>
                  </div>
                  <div className="calendar-editor-actions">
                    <button type="button" onClick={() => setSelectedCalendarDay(null)}>Cancelar</button>
                    <button type="button" onClick={saveCalendarDay}>Guardar</button>
                  </div>
                </section>
              </div>
            );
          })()}
          <div className="calendar-metrics" aria-label="Métricas del mes">
            <article className="dashboard-panel metric-card"><p className="eyebrow">DÍAS CON NOTAS</p><strong>{monthNoteEntries.filter((entry) => entry.note.trim()).length}</strong><span>de {calendar.days} días</span><div className="metric-progress"><i style={{ width: `${noteCoverage}%` }} /></div></article>
            <article className="dashboard-panel metric-card"><p className="eyebrow">PALABRAS ESCRITAS</p><strong>{noteWordCount}</strong><span>{noteCharacterCount} caracteres</span></article>
            <article className="dashboard-panel metric-card"><p className="eyebrow">COLORES USADOS</p><strong>{new Set(monthNoteEntries.map((entry) => entry.color).filter(Boolean)).size}</strong><span>en este mes</span></article>
            <article className="dashboard-panel metric-card"><p className="eyebrow">COBERTURA DEL MES</p><strong>{noteCoverage}%</strong><span>días con notas</span></article>
          </div>
          <article className="dashboard-panel calendar-legend">
            <div className="legend-heading"><div><p className="eyebrow">LEYENDA PERSONAL</p><h2>¿Qué significa cada color?</h2></div><span>Edita la descripción en cada fila</span></div>
            <div className="legend-table" role="table" aria-label="Leyenda editable de colores">
              <div className="legend-table-row legend-table-head" role="row"><strong role="columnheader">Color</strong><strong role="columnheader">Significado</strong></div>
              {calendarColors.map((color) => (
                <div className="legend-table-row" role="row" key={color.id}>
                  <div className="legend-color-cell" role="cell"><span style={{ backgroundColor: color.value }} /><strong>{color.label}</strong></div>
                  <div role="cell"><input value={colorMeanings[color.id] ?? ''} onChange={(event) => setColorMeanings((current) => ({ ...current, [color.id]: event.target.value }))} aria-label={`Significado del color ${color.label}`} placeholder="Escribe qué significa este color" /></div>
                </div>
              ))}
            </div>
          </article>
        </section>
      ) : section.id === 'habitos' ? (
        <section className="habit-tracker-page" aria-label="Seguimiento de hábitos">
          <div className="habit-editor-toolbar">
            <div><p className="eyebrow">PERSONALIZA TU RUTINA</p><h2>Tus hábitos</h2></div>
            <button type="button" onClick={() => { setAddingHabit(true); setEditingHabitId(null); setHabitDraftName(''); setHabitDraftIcon('✦'); }}><Plus size={15} />Nuevo hábito</button>
          </div>
          {(addingHabit || editingHabitId) && (
            <div className="habit-name-editor">
              <input value={habitDraftName} onChange={(event) => setHabitDraftName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') saveHabitName(); if (event.key === 'Escape') { setAddingHabit(false); setEditingHabitId(null); } }} placeholder="Nombre del hábito" aria-label="Nombre del hábito" autoFocus />
              <div className="habit-icon-picker" aria-label="Elegir icono del hábito">
                {habitIcons.map((icon) => <button type="button" key={icon} className={habitDraftIcon === icon ? 'selected' : ''} onClick={() => setHabitDraftIcon(icon)} aria-label={`Usar icono ${icon}`} aria-pressed={habitDraftIcon === icon}>{icon}</button>)}
              </div>
              <button type="button" onClick={saveHabitName}>Guardar</button>
              <button type="button" onClick={() => { setAddingHabit(false); setEditingHabitId(null); setHabitDraftName(''); }} aria-label="Cancelar edición"><X size={15} /></button>
            </div>
          )}
          <div className="tracker-summary">
            {habitDefinitions.map((habit, index) => (
              <article className={`tracker-summary-card tracker-${habit.color}`} key={habit.name}>
                <span>{habit.icon}</span>
                <strong>{habit.name}</strong>
                <div><b>{completedByHabit[index]}</b><small> de {calendar.days} días</small></div>
                <div className="habit-summary-actions">
                  <button type="button" onClick={() => editHabit(habit)} aria-label={`Editar ${habit.name}`}><Pencil size={12} /></button>
                  <button type="button" onClick={() => deleteHabit(habit.id)} aria-label={`Eliminar ${habit.name}`}><Trash2 size={12} /></button>
                </div>
              </article>
            ))}
          </div>

          <article className="dashboard-panel habit-tracker-panel">
            <div className="tracker-heading">
              <div><p className="eyebrow">REGISTRO DEL MES</p><h2>Hábitos que se vuelven rutina</h2></div>
              <div className="tracker-controls">
                <button type="button" aria-label="Mes anterior" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}><ChevronLeft size={15} /></button>
                <strong>{monthName}</strong>
                <button type="button" aria-label="Mes siguiente" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}><ChevronRight size={15} /></button>
                <button type="button" className="small-button" onClick={() => setCalendarMonth(new Date(realToday.getFullYear(), realToday.getMonth(), 1))}>Hoy</button>
              </div>
            </div>
            <div className="habit-tracker-grid">
              <div className="tracker-spacer" />
              {Array.from({ length: calendar.days }, (_, index) => index + 1).map((day) => (
                <span key={day} className={day === realToday.getDate() && calendar.month === realToday.getMonth() && calendar.year === realToday.getFullYear() ? 'today' : ''}>{day}</span>
              ))}
              {habitDefinitions.map((habit, habitIndex) => (
                <div className="tracker-row" key={habit.name}>
                  <div className={`tracker-habit-label tracker-${habit.color}`}><span>{habit.icon}</span><strong>{habit.name}</strong><button type="button" onClick={() => editHabit(habit)} aria-label={`Editar ${habit.name}`}><Pencil size={11} /></button></div>
                  {Array.from({ length: calendar.days }, (_, index) => index + 1).map((day) => {
                    const checked = Boolean(habitChecks[`${trackerKey}-${habitIndex}-${day}`]);
                    return (
                      <button
                        type="button"
                        key={day}
                        className={`habit-day${checked ? ' checked' : ''}${day === realToday.getDate() && calendar.month === realToday.getMonth() && calendar.year === realToday.getFullYear() ? ' today' : ''}`}
                        aria-label={`${habit.name}, día ${day}`}
                        aria-pressed={checked}
                        onClick={() => toggleHabit(habitIndex, day)}
                      >{checked ? <Check size={12} /> : ''}</button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="tracker-footer"><span><i /> Marca un día tocándolo</span><strong>{completedTotal} de {habitDefinitions.length * calendar.days} marcas completadas</strong></div>
          </article>

          <div className="tracker-bottom-grid">
            <article className="dashboard-panel tracker-stat-panel"><p className="eyebrow">TU AVANCE</p><h2>Constancia del mes</h2><strong>{Math.round((completedTotal / (habitDefinitions.length * calendar.days)) * 100)}%</strong><div className="tracker-progress"><span style={{ width: `${(completedTotal / (habitDefinitions.length * calendar.days)) * 100}%` }} /></div></article>
            <article className="dashboard-panel tracker-stat-panel"><p className="eyebrow">MEJOR MOMENTO</p><h2>Hábitos completados</h2><strong>{completedTotal}</strong><p>Pequeños pasos que se acumulan.</p></article>
          </div>
        </section>
      ) : section.id === 'estudios' ? (
        <section className="study-workspace" aria-label="Estudio Pomodoro">
          <div className="study-heading"><div><p className="eyebrow">TU TIEMPO DE ESTUDIO</p><h2>Pomodoro bajo la superficie</h2><p className="study-description">El método Pomodoro te ayuda a estudiar sin distraerte: eliges cuánto tiempo quieres concentrarte, trabajas hasta que termine el reloj y luego descansas. Cada sesión terminada suma un pez.</p></div><span>Completa sesiones y reúne peces</span></div>
          <div className="study-grid">
            <article className="dashboard-panel pomodoro-panel">
              <div className="pomodoro-mode"><span>Modo de estudio</span><strong>Pomodoro</strong></div>
              <p className="pomodoro-explanation"><strong>Cómo usarlo:</strong> 1) elige los minutos, 2) pulsa Iniciar, 3) estudia hasta que llegue a 00:00 y 4) descansa antes de empezar otra sesión.</p>
              <div className="pomodoro-ring" style={{ '--pomodoro-progress': `${pomodoroProgress * 3.6}deg` } as CSSProperties}>
                <div><strong>{pomodoroTime}</strong><span>{pomodoroRunning ? 'Enfocado...' : 'Listo para empezar'}</span></div>
              </div>
              <div className="pomodoro-actions">
                <button type="button" onClick={() => setPomodoroRunning((running) => !running)}>{pomodoroRunning ? <Pause size={15} /> : <Play size={15} />}{pomodoroRunning ? 'Pausar' : 'Iniciar'}</button>
                <button type="button" aria-label="Reiniciar temporizador" onClick={() => { setPomodoroRunning(false); setPomodoroSeconds(pomodoroMinutes * 60); }}><RotateCcw size={15} /></button>
              </div>
              <div className="pomodoro-settings">
                <label>Minutos por sesión<select value={pomodoroMinutes} onChange={(event) => { const minutes = Number(event.target.value); setPomodoroMinutes(minutes); setPomodoroSeconds(minutes * 60); setPomodoroRunning(false); }}><option value={15}>15 minutos</option><option value={25}>25 minutos</option><option value={45}>45 minutos</option><option value={60}>60 minutos</option></select></label>
                <label>Meta de sesiones<select value={pomodoroGoal} onChange={(event) => setPomodoroGoal(Number(event.target.value))}><option value={2}>2 sesiones</option><option value={4}>4 sesiones</option><option value={6}>6 sesiones</option><option value={8}>8 sesiones</option></select></label>
              </div>
            </article>

            <article className="dashboard-panel reward-panel">
              <div className="panel-heading"><div><p className="eyebrow">TU ACUARIO</p><h2>Metas completadas</h2></div><span className="reward-count">{completedPomodoros}</span></div>
              <p><strong>La recompensa:</strong> al terminar una sesión completa, ganas automáticamente un pez. Los peces aparecen en este acuario y representan las sesiones que sí terminaste.</p>
              <div className="fish-aquarium" aria-label={`${completedPomodoros} peces reunidos`}>
                {Array.from({ length: Math.min(completedPomodoros, 24) }, (_, index) => <span key={index} style={{ '--fish-delay': `${index * -0.35}s` } as CSSProperties}>🐟</span>)}
                {completedPomodoros === 0 && <div className="empty-aquarium">Tu primer pez aparecerá aquí</div>}
              </div>
              <div className="goal-progress"><span>{Math.min(completedPomodoros, pomodoroGoal)} de {pomodoroGoal} sesiones</span><div><i style={{ width: `${Math.min((completedPomodoros / pomodoroGoal) * 100, 100)}%` }} /></div></div>
              {completedPomodoros >= pomodoroGoal && <div className="goal-achieved">¡Meta cumplida! Puedes empezar una nueva ronda.</div>}
            </article>
          </div>
        </section>
      ) : (
        <section className="page-intro">
          <div className="intro-copy">
            <span className={`intro-icon tone-${section.accent}`}><Icon size={18} strokeWidth={1.7} /></span>
            <p className="eyebrow">UN RINCÓN DEL OCÉANO</p>
            <h1>{section.label}</h1>
            <p className="intro-description">{section.description}</p>
          </div>
          <div className="intro-depth" aria-hidden="true"><span className="depth-line" /><span className="depth-glow" /><span className="depth-label">OCEAN<br />FLOW</span></div>
        </section>
      )}

      {isHome ? (
        <section className="home-dashboard" aria-label="Resumen personal">
          <div className="dashboard-overview">
            <p className="eyebrow">DE UN VISTAZO</p>
            <div className="overview-grid">
              <article className="overview-card"><span>Eventos hoy</span><strong>3</strong><small>Próximo a las 9:30</small></article>
              <article className="overview-card"><span>Tareas abiertas</span><strong>4</strong><small>1 vence hoy</small></article>
              <article className="overview-card"><span>Hábitos hoy</span><strong>1</strong><small>De 2 completados</small></article>
              <article className="overview-card"><span>Pagos próximos</span><strong>2</strong><small>Electricidad en 3 días</small></article>
            </div>
          </div>

          <div className="dashboard-columns">
            <div className="dashboard-main">
              <article className="dashboard-panel priorities-panel">
                <div className="panel-heading"><div><p className="eyebrow">PRIORIDADES</p><h2>Esta semana</h2></div><Target size={18} /></div>
                <div className="task-list">
                  {['Reservar turno con el dentista', 'Renovar el registro', 'Planear el fin de semana'].map((task, index) => (
                    <label key={task}><input type="checkbox" checked={tasks[index]} onChange={() => setTasks((current) => current.map((value, taskIndex) => taskIndex === index ? !value : value))} /><span>{task}</span></label>
                  ))}
                </div>
                <p className="eyebrow waiting-label">ESPERANDO POR OTROS</p>
                <div className="waiting-list"><div><strong>Contadora</strong><span>Recibir documentación</span></div><div><strong>Plomero</strong><span>Presupuesto del baño</span></div></div>
              </article>

              <article className="dashboard-panel habits-panel">
                <div className="panel-heading"><div><p className="eyebrow">RUTINAS Y HÁBITOS</p><h2>Hoy</h2></div><Flame size={18} /></div>
                <button type="button" className="habit-row habit-toggle" onClick={() => setHabitDone((value) => !value)} aria-pressed={habitDone}><span className={`habit-check${habitDone ? '' : ' empty'}`}>{habitDone && <Check size={14} />}</span><div><strong>Caminar alrededor de la manzana</strong><small>Después de dejar a los chicos</small></div><b>{habitDone ? '5 de 7' : '4 de 7'}</b></button>
                <div className="week-dots" aria-label="Progreso de la semana">{['L','M','M','J','V','S','D'].map((day, index) => <span key={`${day}-${index}`} className={index < 5 ? 'done' : ''}>{day}</span>)}</div>
                <div className="habit-row"><span className="habit-check empty" /><div><strong>Leer dos páginas</strong><small>2 de 7 esta semana</small></div></div>
              </article>

              <article className="dashboard-panel quick-panel">
                <div><p className="eyebrow">TU ESPACIO</p><h2>Explora a tu ritmo</h2></div>
                <div className="quick-links">
                  {dashboardCards.map((card, index) => <button type="button" key={card.label} onClick={() => onNavigate((['calendario', 'tareas', 'habitos'] as SectionId[])[index])}><span>{card.label}</span><ArrowUpRight size={15} /></button>)}
                </div>
              </article>
            </div>

            <aside className="dashboard-side">
              <article className="dashboard-panel calendar-panel">
                <div className="panel-heading"><h2>Calendario</h2><button type="button" className="small-button" onClick={() => setCalendarMonth(new Date(realToday.getFullYear(), realToday.getMonth(), 1))}>Hoy</button></div>
                <div className="calendar-nav"><button type="button" aria-label="Mes anterior" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}><ChevronLeft size={15} /></button><strong>{monthName}</strong><button type="button" aria-label="Mes siguiente" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}><ChevronRight size={15} /></button></div>
                <div className="calendar-grid" aria-label="Calendario mensual">
                  {['L','M','M','J','V','S','D'].map((day, index) => <b key={`${day}-${index}`}>{day}</b>)}
                  {Array.from({ length: calendar.firstDay }, (_, index) => <span key={`blank-${index}`} aria-hidden="true" />)}
                  {Array.from({ length: calendar.days }, (_, index) => index + 1).map(day => <span key={day} className={calendar.year === realToday.getFullYear() && calendar.month === realToday.getMonth() && day === realToday.getDate() ? 'current' : ''}>{day}</span>)}
                </div>
              </article>

              <article className="dashboard-panel timeline-panel">
                <div className="panel-heading"><div><p className="eyebrow">HOY</p><h2>Línea del día</h2></div><Clock3 size={18} /></div>
                <div className="timeline">
                  <div><time>7:30</time><span><strong>Caminar por la mañana</strong><small>7:00 a 7:45</small></span></div>
                  <div><time>9:30</time><span><strong>Revisión de hábitos</strong><small>9:30 a 10:00</small></span></div>
                  <div><time>15:15</time><span><strong>Retiro de tareas</strong><small>15:15 a 15:45</small></span></div>
                </div>
              </article>
            </aside>
          </div>
        </section>
      ) : null}
    </>
  );
}
