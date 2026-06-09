import { Handle, Position } from 'reactflow';
import { categoryColors } from '../data/pantheon';

export default function GodNode({ data, selected }) {
  const colors = categoryColors[data.category];

  return (
    <div style={{
      background: colors.bg,
      border: `1.5px solid ${selected ? '#ffffff' : colors.border}`,
      borderRadius: '50%',
      width: '88px',
      height: '88px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: selected
        ? `0 0 20px ${colors.border}, 0 0 40px ${colors.border}44`
        : `0 2px 12px rgba(0,0,0,0.5)`,
      transition: 'all 0.2s ease',
      userSelect: 'none',
    }}>
      {[Position.Top, Position.Bottom, Position.Left, Position.Right].map(pos => (
        <Handle
          key={pos}
          type="source"
          position={pos}
          style={{ background: 'transparent', border: 'none', width: 6, height: 6 }}
        />
      ))}
      {[Position.Top, Position.Bottom, Position.Left, Position.Right].map(pos => (
        <Handle
          key={`t-${pos}`}
          type="target"
          position={pos}
          style={{ background: 'transparent', border: 'none', width: 6, height: 6 }}
        />
      ))}

      <div style={{ color: colors.text, fontSize: '10px', opacity: 0.75, marginBottom: '2px' }}>
        {data.greek}
      </div>
      <div style={{ color: '#fff', fontSize: '13px', fontWeight: 600, textAlign: 'center', lineHeight: 1.2, padding: '0 8px' }}>
        {data.label}
      </div>
    </div>
  );
}
