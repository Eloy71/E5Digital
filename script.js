// Theme Management
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // Function to set theme
    function setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    }

    // Check for saved user preference, if any, on load of the website
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // If no saved preference, use system preference
        setTheme(prefersDarkScheme.matches ? 'dark' : 'light');
    }

    // Add event listener for theme toggle button
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                setTheme('light');
            } else {
                setTheme('dark');
            }
        });
    }

    // Listen for system theme changes (only if no preference is set)
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// Initialize theme when the page loads
document.addEventListener('DOMContentLoaded', initTheme);

const projects = [
    { name: "Next Level Digital", student: "Eloy Malave", image: "/img/logos/eloy.png", brief: "Next Level Digital", link: "https://landing-page-next-level-digital.vercel.app/" },

    { name: "MAEG", student: "Marlon Alvarado", image: "/img/logos/marlon.jpg", brief: "MAEG", link: "https://zingy-florentine-ff0687.netlify.app" },

    { name: "影 Dragon Studio", student: "Gabriel Rojas", image: "/img/logos/gabrielrojas.png", brief: "影 Dragon Studio", link: "https://kingbee30.github.io/dragon/" },

    { name: "Gabriel Flores Marketing", student: "Gabriel Flores", image: "/img/logos/gabrielflores.jpg", brief: "Gabriel Flores Marketing", link: "https://ganemix.github.io/gfmarketing/" },

    { name: "Matías Martinez", student: "Matías Martinez", image: "/img/logos/matias.jpg", brief: "Matías Martinez", link: "https://wallis.vercel.app/" },

    { name: "Lou&Web", student: "Luis Guevara", image: "/img/logos/luis.jpg", brief: "Lou&Web", link: "https://imjustlou.github.io/Lou-Web/" },

    { name: "Jezrael Tovar Agency", student: "Jezrael Tovar", image: "/img/logos/jezrael.jpg", brief: "Jezrael Tovar Agency", link: "https://jezrael01.github.io/Jezrael-Tovar-Agency/portafolio.html" }
];

function createProjectCard(project) {
    const card = document.createElement('a');
    card.href = project.link;
    card.className = 'project-card';
    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="Proyecto: ${project.name}">
        </div>
        <div class="project-info">
            <h4>${project.name}</h4>
            <p class="project-student">Por: ${project.student}</p>
        </div>
        <div class="project-overlay">
            <p class="project-brief">
                ${project.brief}
                <br><br>
                <span>Click para Portafolio Completo</span>
            </p>
        </div>`;
    return card;
}

function renderProjects() {
    const grid = document.getElementById('project-grid');
    if (grid) projects.forEach(p => grid.appendChild(createProjectCard(p)));
}

let scene, camera, renderer, particles;
const particleCount = 2500;

function initThreeJS() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 100;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 200;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
        color: 0xBFDBFE, size: 0.7, blending: THREE.AdditiveBlending, transparent: true, sizeAttenuation: true, opacity: 0.8
    });
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.5);
    scene.add(ambientLight);
    window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

function animate() {
    requestAnimationFrame(animate);
    if (particles) {
        particles.rotation.x += 0.00003;
        particles.rotation.y += 0.00008;
        particles.rotation.z += 0.00004;
        camera.position.x = Math.sin(Date.now() * 0.00003) * 5;
        camera.position.y = Math.cos(Date.now() * 0.00003) * 5;
        camera.lookAt(scene.position);
    }
    renderer.render(scene, camera);
}

window.onload = () => {
    renderProjects();
    initThreeJS();
    if (renderer) animate();
};
