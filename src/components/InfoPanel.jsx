import { categoryColors } from '../data/sources';

export default function InfoPanel({ node, onClose }) {
  if (!node) return null;
  const d = node.data;
  const colors = categoryColors[d.category] || categoryColors.primordial;

  return (
    <div style={{
      position: 'fixed',
      right: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '260px',
      background: '#ffffff',
      border: `1px solid ${colors.border}44`,
      borderRadius: '14px',
      padding: '22px',
      zIndex: 10,
      boxShadow: `0 4px 24px rgba(0,0,0,0.12)`,
    }}>
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 12, right: 14, background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}
      >×</button>

      <div style={{ color: colors.border, fontSize: 11, marginBottom: 4 }}>
        {d.greek} · {categoryColors[d.category]?.label}
      </div>
      <h2 style={{ color: '#1a1a2e', fontSize: 20, margin: '0 0 4px', fontWeight: 700 }}>
        {d.name}
      </h2>
      {d.role && (
        <div style={{ color: '#888', fontSize: 12, marginBottom: 12, fontStyle: 'italic' }}>
          {d.role}
        </div>
      )}
      <p style={{ color: '#555', fontSize: 13, lineHeight: 1.65, margin: 0 }}>
        {d.description}
      </p>
    </div>
  );
}
