import React from 'react';

const Alerts = ({ data }) => {
    const getAlertClass = (status) => {
        switch(status.toLowerCase()) {
            case 'scarcity': return 'alert-scarcity';
            case 'surplus': return 'alert-surplus';
            default: return 'alert-normal';
        }
    };

    return (
        <div className="alerts-container">
            {data.map((item, index) => (
                <div key={index} className={`alert ${getAlertClass(item.status)}`}>
                    <h4>{item.month} - {item.status}</h4>
                    <p>Level: <strong>{item.level}%</strong></p>
                    <p style={{ marginTop: '0.5rem', fontStyle: 'italic', fontSize: '0.9rem' }}>
                        "{item.suggestion}"
                    </p>
                </div>
            ))}
        </div>
    );
};

export default Alerts;
