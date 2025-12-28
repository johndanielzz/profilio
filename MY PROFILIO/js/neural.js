// Neural Network Visualization
export function initNeuralNetwork() {
    const canvas = document.getElementById('skillsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let chart;
    
    // Skills data
    const skillsData = {
        labels: ['Frontend', 'Backend', 'AI/ML', 'DevOps', 'Database', 'Tools'],
        datasets: [{
            label: 'Skill Level',
            data: [95, 90, 75, 85, 80, 90],
            backgroundColor: 'rgba(0, 245, 255, 0.2)',
            borderColor: '#00f5ff',
            borderWidth: 2,
            pointBackgroundColor: '#00f5ff',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 6
        }]
    };
    
    // Chart configuration
    const config = {
        type: 'radar',
        data: skillsData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(0, 245, 255, 0.3)'
                    },
                    grid: {
                        color: 'rgba(0, 245, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#fff',
                        font: {
                            family: 'Exo 2',
                            size: 14
                        }
                    },
                    ticks: {
                        backdropColor: 'transparent',
                        color: 'rgba(0, 245, 255, 0.5)',
                        font: {
                            family: 'Orbitron',
                            size: 12
                        },
                        stepSize: 20
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(5, 5, 16, 0.9)',
                    titleColor: '#00f5ff',
                    bodyColor: '#fff',
                    borderColor: '#00f5ff',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.raw}%`;
                        }
                    }
                }
            }
        },
        plugins: [{
            id: 'customGlow',
            beforeDraw: (chart) => {
                const ctx = chart.ctx;
                ctx.save();
                ctx.shadowColor = '#00f5ff';
                ctx.shadowBlur = 20;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;
                ctx.restore();
            }
        }]
    };
    
    // Initialize chart
    chart = new Chart(ctx, config);
    
    // Update chart on theme change
    const updateChartTheme = () => {
        const theme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
        let color;
        
        switch(theme) {
            case 'cyberpunk': color = '#00f5ff'; break;
            case 'synthwave': color = '#ff00ff'; break;
            case 'matrix': color = '#00ff41'; break;
            case 'dark-matter': color = '#0066ff'; break;
            case 'neon-dream': color = '#ff00ff'; break;
            default: color = '#00f5ff';
        }
        
        chart.data.datasets[0].backgroundColor = `${color}20`;
        chart.data.datasets[0].borderColor = color;
        chart.data.datasets[0].pointBackgroundColor = color;
        chart.options.scales.r.angleLines.color = `${color}30`;
        chart.options.scales.r.grid.color = `${color}10`;
        chart.options.scales.r.pointLabels.color = '#fff';
        chart.options.scales.r.ticks.color = `${color}50`;
        chart.options.plugins.tooltip.borderColor = color;
        chart.options.plugins.tooltip.titleColor = color;
        
        chart.update();
    };
    
    // Theme change observer
    const themeObserver = new MutationObserver(updateChartTheme);
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
    
    // Update chart size on resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
    
    // Animate chart on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate chart data
                const originalData = [95, 90, 75, 85, 80, 90];
                chart.data.datasets[0].data = originalData.map(() => 0);
                
                let progress = 0;
                const animateChart = () => {
                    progress += 2;
                    chart.data.datasets[0].data = originalData.map(value => 
                        Math.min(value, progress)
                    );
                    chart.update();
                    
                    if (progress < 100) {
                        requestAnimationFrame(animateChart);
                    }
                };
                
                animateChart();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Cleanup
    return () => {
        if (chart) {
            chart.destroy();
        }
        themeObserver.disconnect();
        window.removeEventListener('resize', () => chart.resize());
        if (skillsSection) {
            observer.unobserve(skillsSection);
        }
    };
}