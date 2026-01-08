import React from 'react';

const About = () => {
    return (
        <div style={{ padding: '4rem 0' }}>

            <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--color-secondary)' }}>About Us</h1>
                <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-light)' }}>
                    We're committed to transforming the way the world is powered. With decades of combined experience, our team of solar professionals has helped thousands make the switch to clean, renewable energy.
                </p>
            </div>


            <div style={{ backgroundColor: '#F8FAFC', padding: '4rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Mission</h3>
                        <p>Empowering communities with sustainable energy solutions.</p>
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Vision</h3>
                        <p>A world powered by clean, affordable solar energy.</p>
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Values</h3>
                        <p>Integrity, Innovation, Customer Focus, Sustainability.</p>
                    </div>
                </div>
            </div>


            <div className="container" style={{ padding: '6rem 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div>
                    <img
                        src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80"
                        alt="Solar installation team"
                        style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                    />
                </div>
                <div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-secondary)' }}>Our Journey</h2>
                    <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
                        Founded in 2010, our company started as a small team of solar enthusiasts dedicated to making renewable energy accessible. Over the years, we've grown into a nationwide provider with a reputation for quality, service, and innovation.
                    </p>
                    <p style={{ lineHeight: '1.8' }}>
                        From humble beginnings to becoming an industry leader, our journey is defined by our commitment to sustainability, technology, and the communities we serve.
                    </p>
                </div>
            </div>


            <div style={{ backgroundColor: 'var(--color-secondary)', color: 'white', padding: '4rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-primary)' }}>1,500+</div>
                        <div style={{ fontSize: '1.1rem' }}>Projects Completed</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-primary)' }}>10,000+</div>
                        <div style={{ fontSize: '1.1rem' }}>Happy Customers</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-primary)' }}>50M+</div>
                        <div style={{ fontSize: '1.1rem' }}>Energy Saved (kWh)</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-primary)' }}>15+</div>
                        <div style={{ fontSize: '1.1rem' }}>Years in Business</div>
                    </div>
                </div>
            </div>


            <div className="container" style={{ padding: '6rem 0' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--color-secondary)' }}>Why Choose Us</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {[
                        "Expertise in residential and commercial solar installations.",
                        "End-to-end service: consultation, design, permitting, installation, and maintenance.",
                        "Trusted by thousands, with top-rated customer satisfaction.",
                        "Strong focus on safety, compliance, and environmental responsibility."
                    ].map((item, index) => (
                        <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', flexShrink: 0, marginTop: '4px' }}></div>
                            <p style={{ fontSize: '1.1rem' }}>{item}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
