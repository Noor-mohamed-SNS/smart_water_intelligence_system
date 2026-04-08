import React, { useState } from 'react';
import { getPrediction } from '../services/api';
import Charts from './Charts';
import Alerts from './Alerts';

const Dashboard = () => {
    const [formData, setFormData] = useState({
        rainfall: 50,
        temperature: 25,
        reservoir_level: 60
    });
    
    const [predictions, setPredictions] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: parseFloat(e.target.value) || 0
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await getPrediction(formData);
            setPredictions(data.prediction);
        } catch (error) {
            alert("Error fetching predictions. Make sure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-grid">
            <div className="card">
                <h2 className="card-title">Input Parameters</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Expected Rainfall (mm)</label>
                        <input 
                            type="number" 
                            name="rainfall" 
                            value={formData.rainfall} 
                            onChange={handleChange} 
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Average Temperature (°C)</label>
                        <input 
                            type="number" 
                            name="temperature" 
                            value={formData.temperature} 
                            onChange={handleChange} 
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Current Reservoir Level (%)</label>
                        <input 
                            type="number" 
                            name="reservoir_level" 
                            value={formData.reservoir_level} 
                            onChange={handleChange} 
                            className="form-control"
                            min="0"
                            max="100"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Processing...' : 'Predict 6-Month Availability'}
                    </button>
                </form>
            </div>

            <div className="card">
                <h2 className="card-title">Prediction Insights & Forecast</h2>
                {!predictions ? (
                    <p style={{color: '#64748b'}}>Submit parameters to generate the forecast.</p>
                ) : (
                    <>
                        <Charts data={predictions} />
                        <Alerts data={predictions} />
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
