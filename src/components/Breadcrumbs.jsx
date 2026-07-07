import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumbs = ({ paths }) => {
  if (!paths || paths.length === 0) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs-list" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
        <li>
          <Link to="/" style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Home</Link>
        </li>
        {paths.map((p, idx) => {
          const isLast = idx === paths.length - 1;
          return (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ChevronRight size={10} style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
              {isLast ? (
                <span style={{ color: 'var(--color-accent-red)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }} aria-current="page">
                  {p.label}
                </span>
              ) : (
                <Link to={p.to} style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {p.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
