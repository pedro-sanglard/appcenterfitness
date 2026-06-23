import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { GripVertical, Search, Save, Plus } from '../components/icons';

interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
}

const INITIAL_LIBRARY: Exercise[] = [
  { id: 'ex-1', name: 'Supino Reto', muscleGroup: 'Peito' },
  { id: 'ex-2', name: 'Agachamento Livre', muscleGroup: 'Pernas' },
  { id: 'ex-3', name: 'Puxada Frente', muscleGroup: 'Costas' },
  { id: 'ex-4', name: 'Desenvolvimento', muscleGroup: 'Ombros' },
  { id: 'ex-5', name: 'Rosca Direta', muscleGroup: 'Bíceps' },
  { id: 'ex-6', name: 'Tríceps Testa', muscleGroup: 'Tríceps' },
];

export function WorkoutBuilder() {
  const [library, setLibrary] = useState<Exercise[]>(INITIAL_LIBRARY);
  const [workout, setWorkout] = useState<Exercise[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) return;

    // Moving within the same list
    if (source.droppableId === destination.droppableId) {
      if (source.droppableId === 'workout-list') {
        const items = Array.from(workout);
        const [reorderedItem] = items.splice(source.index, 1);
        items.splice(destination.index, 0, reorderedItem);
        setWorkout(items);
      }
      return;
    }

    // Moving from library to workout
    if (source.droppableId === 'library-list' && destination.droppableId === 'workout-list') {
      const sourceItem = library[source.index];
      // Clone item since we might want multiple of the same exercise
      const newItem = { ...sourceItem, id: `${sourceItem.id}-${Date.now()}` };
      
      const newWorkout = Array.from(workout);
      newWorkout.splice(destination.index, 0, newItem);
      setWorkout(newWorkout);
    }
    
    // Removing from workout back to library (just delete it)
    if (source.droppableId === 'workout-list' && destination.droppableId === 'library-list') {
       const newWorkout = Array.from(workout);
       newWorkout.splice(source.index, 1);
       setWorkout(newWorkout);
    }
  };

  const filteredLibrary = library.filter(ex => ex.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Construtor de Treinos</h1>
          <p style={{ color: 'var(--text-muted)' }}>Arraste os exercícios da biblioteca para montar a ficha.</p>
        </div>
        <button className="btn-primary">
          <Save size={20} />
          Salvar Template
        </button>
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          
          {/* Workout Template Column */}
          <div className="glass-panel" style={{ flex: 2, padding: '1.5rem', minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <input 
                type="text" 
                placeholder="Nome do Template (ex: Ficha A - Hipertrofia)" 
                className="input-field" 
                style={{ fontSize: '1.25rem', fontWeight: 600, padding: '1rem 1.25rem', backgroundColor: 'var(--bg-primary)' }}
              />
            </div>

            <Droppable droppableId="workout-list">
              {(provided, snapshot) => (
                <div 
                  {...provided.droppableProps} 
                  ref={provided.innerRef}
                  style={{ 
                    flex: 1, 
                    backgroundColor: snapshot.isDraggingOver ? 'var(--bg-tertiary)' : 'var(--bg-primary)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem',
                    transition: 'background-color var(--transition-fast)'
                  }}
                >
                  {workout.length === 0 && !snapshot.isDraggingOver && (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--text-muted)', gap: '1rem' }}>
                      <Plus size={48} opacity={0.2} />
                      <p>Arraste os exercícios para cá</p>
                    </div>
                  )}

                  {workout.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          style={{
                            userSelect: 'none',
                            padding: '1rem',
                            margin: '0 0 0.75rem 0',
                            backgroundColor: snapshot.isDragging ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            ...provided.draggableProps.style,
                          }}
                        >
                          <div {...provided.dragHandleProps} style={{ color: 'var(--text-muted)', cursor: 'grab' }}>
                            <GripVertical size={20} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</p>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-pill)', marginTop: '0.25rem', display: 'inline-block' }}>
                              {item.muscleGroup}
                            </span>
                          </div>
                          
                          {/* Mini inputs for Sets and Reps */}
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input type="number" placeholder="Séries" className="input-field" style={{ width: '80px', padding: '0.5rem' }} defaultValue={3} />
                            <input type="text" placeholder="Reps" className="input-field" style={{ width: '80px', padding: '0.5rem' }} defaultValue="10-12" />
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>

          {/* Library Column */}
          <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', position: 'sticky', top: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Biblioteca
            </h2>
            
            <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Buscar exercício..." 
                className="input-field"
                style={{ paddingLeft: '2.5rem' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Droppable droppableId="library-list" isDropDisabled={true}>
              {(provided) => (
                <div 
                  {...provided.droppableProps} 
                  ref={provided.innerRef}
                  style={{ maxHeight: '500px', overflowY: 'auto', paddingRight: '0.5rem' }}
                >
                  {filteredLibrary.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            userSelect: 'none',
                            padding: '1rem',
                            margin: '0 0 0.5rem 0',
                            backgroundColor: snapshot.isDragging ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            cursor: 'grab',
                            ...provided.draggableProps.style,
                          }}
                        >
                          <p style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{item.name}</p>
                          <p style={{ fontSize: '0.75rem', color: snapshot.isDragging ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)' }}>{item.muscleGroup}</p>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        </div>
      </DragDropContext>
    </div>
  );
}
