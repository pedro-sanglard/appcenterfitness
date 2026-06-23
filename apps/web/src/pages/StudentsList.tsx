import { Search, Plus, MoreVertical } from '../components/icons';

export function StudentsList() {
  const students = [
    { id: 1, name: 'Carlos Silva', email: 'carlos@example.com', plan: 'Premium', status: 'Ativo' },
    { id: 2, name: 'Ana Oliveira', email: 'ana@example.com', plan: 'Basic', status: 'Inativo' },
    { id: 3, name: 'Roberto Santos', email: 'roberto@example.com', plan: 'Premium', status: 'Ativo' },
    { id: 4, name: 'Juliana Costa', email: 'juliana@example.com', plan: 'Pro', status: 'Ativo' },
    { id: 5, name: 'Marcos Paulo', email: 'marcos@example.com', plan: 'Basic', status: 'Ativo' },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Alunos</h1>
          <p style={{ color: 'var(--text-muted)' }}>Gerencie seus alunos e matrículas.</p>
        </div>
        <button className="btn-primary">
          <Plus size={20} />
          Novo Aluno
        </button>
      </header>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou email..." 
            className="input-field"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        <button className="btn-secondary">Filtros</button>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Aluno</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Email</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Plano</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem' }}></th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => (
              <tr key={student.id} style={{ borderBottom: i < students.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: 'var(--accent-primary)' }}>
                      {student.name.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 500 }}>{student.name}</span>
                  </div>
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>{student.email}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-tertiary)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-pill)', color: 'var(--text-secondary)' }}>
                    {student.plan}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    backgroundColor: student.status === 'Ativo' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                    color: student.status === 'Ativo' ? 'var(--success)' : 'var(--danger)',
                    padding: '0.25rem 0.5rem', 
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 600
                  }}>
                    {student.status}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                  <button style={{ color: 'var(--text-muted)' }}><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
