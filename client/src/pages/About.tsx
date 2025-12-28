export default function About() {
    return (
        <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>
                About Pollution Index
            </h1>

            <div className="card glass" style={{ maxWidth: '800px', margin: '0 auto 2rem' }}>
                <h2>Our Mission</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                    At Pollution Index, we're committed to making environmental data accessible and actionable. 
                    Our platform empowers organizations, researchers, and citizens to track, analyze, and respond 
                    to pollution metrics in real-time.
                </p>
            </div>

            <div className="grid" style={{ marginTop: '2rem' }}>
                <div className="card glass">
                    <h3>Real-time Tracking</h3>
                    <p>Monitor pollution levels across multiple sources and locations with instant updates and accurate metrics.</p>
                </div>
                <div className="card glass">
                    <h3>Data-Driven Insights</h3>
                    <p>Leverage advanced analytics to identify trends, forecast changes, and make informed environmental decisions.</p>
                </div>
                <div className="card glass">
                    <h3>Secure & Reliable</h3>
                    <p>Built on enterprise-grade infrastructure with PostgreSQL and modern web technologies ensuring 99.9% uptime.</p>
                </div>
                <div className="card glass">
                    <h3>Easy Integration</h3>
                    <p>RESTful APIs and comprehensive documentation make it simple to integrate with your existing systems.</p>
                </div>
            </div>

            <div className="card glass" style={{ maxWidth: '800px', margin: '3rem auto 2rem' }}>
                <h2>Why Choose Us?</h2>
                <ul style={{ textAlign: 'left', lineHeight: '2' }}>
                    <li>✓ Instant real-time data updates across all pollution sources</li>
                    <li>✓ Comprehensive reporting and visualization tools</li>
                    <li>✓ Fully responsive and accessible design</li>
                    <li>✓ Dedicated support team for enterprise clients</li>
                    <li>✓ GDPR compliant and security-first architecture</li>
                </ul>
            </div>

            <div className="card glass" style={{ maxWidth: '600px', margin: '2rem auto', textAlign: 'center' }}>
                <h2>Get Started Today</h2>
                <p style={{ marginBottom: '1.5rem' }}>
                    Join hundreds of organizations using Pollution Index to make smarter environmental decisions.
                </p>
                <button 
                    className="btn-primary" 
                    onClick={() => window.location.href = '/crud'}
                    style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
                >
                    Start Now
                </button>
            </div>
        </div>
    );
}
