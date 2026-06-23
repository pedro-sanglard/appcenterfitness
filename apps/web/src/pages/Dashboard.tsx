import { Users, Activity, AlertCircle } from '../components/icons';

export function Dashboard() {
  const stats = [
    { label: 'Alunos Ativos', value: '142', icon: Users, color: 'var(--accent-primary)' },
    { label: 'Treinos Hoje', value: '38', icon: Activity, color: 'var(--success)' },
    { label: 'Inativos (7d)', value: '12', icon: AlertCircle, color: 'var(--warning)' },
  ];

  const inactiveStudents = [
    { id: 1, name: 'Carlos Silva', lastActive: '8 dias atrás', plan: 'Premium' },
    { id: 2, name: 'Ana Oliveira', lastActive: '12 dias atrás', plan: 'Basic' },
    { id: 3, name: 'Roberto Santos', lastActive: '15 dias atrás', plan: 'Premium' },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Visão Geral</h1>
        <p style={{ color: 'var(--text-muted)' }}>Acompanhe o engajamento dos seus alunos em tempo real.</p>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ 
              backgroundColor: `${stat.color}15`, 
              color: stat.color, 
              padding: '1rem', 
              borderRadius: 'var(--radius-lg)' 
            }}>
              <stat.icon size={28} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Inactive Alert Section */}
      <section className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={20} color="var(--warning)" />
              Alerta de Retenção
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              Alunos inativos há mais de 7 dias
            </p>
          </div>
          <button className="btn-secondary">Ver Todos</button>
        </div>

        <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {inactiveStudents.map((student, i) => (
            <div key={student.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              borderBottom: i < inactiveStudents.length - 1 ? '1px solid var(--border-color)' : 'none'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: 'var(--accent-primary)' }}>
                  {student.name.charAt(0)}
                </div>
                <div>
                  <p style={{ fontWeight: 500 }}>{student.name}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Plano {student.plan}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--warning)', fontSize: '0.875rem', fontWeight: 500 }}>{student.lastActive}</p>
                <button style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: 500, marginTop: '0.25rem' }}>
                  Enviar Mensagem
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
