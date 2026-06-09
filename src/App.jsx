import { useState } from 'react';
import RadialTree from './components/RadialTree';
import { SOURCES } from './data/sources';

export default function App() {
  const [sourceId, setSourceId] = useState('hesiod');
  const source = SOURCES.find(s => s.id === sourceId);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>

      {/* ── Вкладки ── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 20,
        display: 'flex', alignItems: 'stretch',
        background: 'rgba(245,240,232,0.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
        padding: '0 20px',
        height: 52,
      }}>
        {/* Заголовок */}
        <div style={{ display: 'flex', alignItems: 'center', marginRight: 28, gap: 8 }}>
          <span style={{ color: '#1a1a2e', fontSize: 15, fontWeight: 700, letterSpacing: 0.5 }}>
            Греческий Пантеон
          </span>
        </div>

        {/* Разделитель */}
        <div style={{ width: 1, background: '#e0dbd0', margin: '10px 4px' }} />

        {/* Табы */}
        {SOURCES.map(s => {
          const active = s.id === sourceId;
          return (
            <button
              key={s.id}
              onClick={() => setSourceId(s.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0 18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'opacity 0.15s',
                opacity: active ? 1 : 0.5,
              }}
            >
              <span style={{
                fontSize: 14,
                fontWeight: active ? 700 : 500,
                color: active ? '#1a1a2e' : '#555',
                letterSpacing: 0.3,
              }}>
                {s.label}
              </span>
              <span style={{ fontSize: 10, color: '#999', marginTop: 1 }}>
                {s.subtitle}
              </span>
              {/* Нижняя линия активного таба */}
              {active && (
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 12,
                  right: 12,
                  height: 2,
                  background: '#1a1a2e',
                  borderRadius: 2,
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Дерево ── */}
      <div style={{ paddingTop: 52, height: '100vh', boxSizing: 'border-box' }}>
        <RadialTree source={source} />
      </div>
    </div>
  );
}
