// Faculty Bento Grid Implementation
// Simplified version inspired by the React MagicBento component

document.addEventListener('DOMContentLoaded', () => {
    const bentoContainer = document.getElementById('bento-grid-container');
    if (!bentoContainer) return;

    // Faculty data
    const facultyData = [
        {
            name: 'Dr. Naveen Dwivedi',
            designation: 'Professor & HOD',
            experience: '20+ years',
            color: '#8400ff',
            icon: 'fa-user-tie'
        },
        {
            name: 'Dr. Neha Chandra',
            designation: 'Assistant Professor',
            specialization: 'Algal Biotechnology',
            color: '#00d9ff',
            icon: 'fa-flask'
        },
        {
            name: 'Dr. Parul Sharma',
            designation: 'Assistant Professor',
            specialization: 'Cancer Genetics',
            color: '#ff6b6b',
            icon: 'fa-dna'
        },
        {
            name: 'Dr. Harmanpreet Meehnian',
            designation: 'Assistant Professor',
            specialization: 'Enzyme Technology',
            color: '#4ecdc4',
            icon: 'fa-microscope'
        },
        {
            name: 'Dr. Swatantar Kumar',
            designation: 'Assistant Professor',
            specialization: 'Microbial Ecology',
            color: '#95e1d3',
            icon: 'fa-bacteria'
        },
        {
            name: 'Dr. Ragini Raghav',
            designation: 'Associate Professor',
            experience: '15+ years',
            color: '#f38181',
            icon: 'fa-user-graduate'
        }
    ];

    // Create bento grid
    const grid = document.createElement('div');
    grid.className = 'bento-grid';
    grid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    `;

    facultyData.forEach((faculty, index) => {
        const card = createBentoCard(faculty, index);
        grid.appendChild(card);
    });

    bentoContainer.appendChild(grid);

    // Add GSAP animations if available
    if (typeof gsap !== 'undefined') {
        gsap.from('.bento-card', {
            scrollTrigger: {
                trigger: '.bento-grid',
                start: 'top 80%'
            },
            y: 50,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power2.out'
        });
    }
});

function createBentoCard(faculty, index) {
    const card = document.createElement('div');
    card.className = 'bento-card';
    card.style.cssText = `
        background: linear-gradient(135deg, rgba(6, 0, 16, 0.9) 0%, rgba(26, 11, 46, 0.9) 100%);
        border: 1px solid ${faculty.color}30;
        border-radius: 20px;
        padding: 2rem;
        position: relative;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.3s ease;
        min-height: 200px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    `;

    // Add glow effect on hover
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.borderColor = faculty.color;
        card.style.boxShadow = `0 15px 40px ${faculty.color}50`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.borderColor = `${faculty.color}30`;
        card.style.boxShadow = 'none';
    });

    // Background pattern
    const pattern = document.createElement('div');
    pattern.style.cssText = `
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, ${faculty.color}15 0%, transparent 70%);
        pointer-events: none;
    `;
    card.appendChild(pattern);

    // Icon
    const icon = document.createElement('div');
    icon.innerHTML = `<i class="fas ${faculty.icon}"></i>`;
    icon.style.cssText = `
        font-size: 2.5rem;
        color: ${faculty.color};
        margin-bottom: 1rem;
        position: relative;
        z-index: 1;
    `;
    card.appendChild(icon);

    // Content
    const content = document.createElement('div');
    content.style.cssText = `
        position: relative;
        z-index: 1;
    `;

    const name = document.createElement('h4');
    name.textContent = faculty.name;
    name.style.cssText = `
        color: white;
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    `;

    const designation = document.createElement('p');
    designation.textContent = faculty.designation;
    designation.style.cssText = `
        color: ${faculty.color};
        font-size: 0.95rem;
        margin-bottom: 0.5rem;
    `;

    const detail = document.createElement('p');
    detail.textContent = faculty.specialization || faculty.experience || '';
    detail.style.cssText = `
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.85rem;
        margin: 0;
    `;

    content.appendChild(name);
    content.appendChild(designation);
    if (detail.textContent) content.appendChild(detail);
    card.appendChild(content);

    // Particles effect
    createParticles(card, faculty.color);

    return card;
}

function createParticles(container, color) {
    const particleCount = 3;
    
    container.addEventListener('mouseenter', () => {
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: ${color};
                    border-radius: 50%;
                    pointer-events: none;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    opacity: 0;
                `;
                container.appendChild(particle);

                // Animate particle
                if (typeof gsap !== 'undefined') {
                    gsap.to(particle, {
                        x: (Math.random() - 0.5) * 100,
                        y: (Math.random() - 0.5) * 100,
                        opacity: 1,
                        duration: 0.3,
                        onComplete: () => {
                            gsap.to(particle, {
                                opacity: 0,
                                duration: 1,
                                onComplete: () => particle.remove()
                            });
                        }
                    });
                } else {
                    setTimeout(() => particle.remove(), 1500);
                }
            }, i * 100);
        }
    });
}