import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
                Pollution Index <br />
                <span style={{ color: 'var(--accent)' }}>Monitor & Control Air Quality</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                Real-time pollution tracking and environmental data management.
                Analyze air quality metrics, visualize trends, and make informed decisions for a healthier future.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => navigate('/crud')}>
                    View Dashboard
                </button>
                <button
                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                    onClick={() => navigate('/about')}
                >
                    About Us
                </button>
            </div>

            <div className="grid" style={{ marginTop: '5rem' }}>
                <div className="card glass">
                    <h3>📊 Real-time Monitoring</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Track pollution levels instantly across multiple locations with live data updates and alerts.</p>
                </div>
                <div className="card glass">
                    <h3>🔒 Enterprise Security</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Bank-grade encryption and secure data storage powered by PostgreSQL for complete protection.</p>
                </div>
                <div className="card glass">
                    <h3>📈 Analytics & Insights</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Advanced visualizations and trend analysis to help you understand air quality patterns and impacts.</p>
                </div>
            </div>
        </div>
    );
}
