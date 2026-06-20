import React from 'react';

const StatsCards = ({ tasks = [] }) => {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;

  const cards = [
    {
      label: 'Total Tasks',
      value: total,
      icon: 'bi-list-task',
      color: '#2563eb',
      bg: '#eff6ff',
    },
    {
      label: 'Pending Tasks',
      value: pending,
      icon: 'bi-hourglass-split',
      color: '#f59e0b',
      bg: '#fffbeb',
    },
    {
      label: 'Completed Tasks',
      value: completed,
      icon: 'bi-check-circle-fill',
      color: '#10b981',
      bg: '#ecfdf5',
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((card, index) => (
        <div key={index} className="col-12 col-md-4">
          <div
            className="shadow-sm h-100"
            style={{
              background: card.bg,
              borderRadius: '18px',
              padding: '24px',
              border: `2px solid ${card.color}20`,
              transition: '0.3s ease',
            }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p
                  className="mb-2"
                  style={{
                    color: '#64748b',
                    fontSize: '14px',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                  }}
                >
                  {card.label}
                </p>

                <h2
                  className="fw-bold mb-0"
                  style={{
                    color: card.color,
                    fontSize: '2rem',
                  }}
                >
                  {card.value}
                </h2>
              </div>

              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: card.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <i
                  className={`bi ${card.icon}`}
                  style={{
                    color: 'white',
                    fontSize: '1.6rem',
                  }}
                ></i>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
