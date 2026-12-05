/**
 * MISTLEMASS — THE ULTIMATE CHRISTMAS EXPERIENCE
 * Ultra-Detailed 3D Models with Procedural Textures
 */

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
    snowflakeCount: 50,        // Reduced from 200
    heroSnowCount: 150,        // Reduced from 500
    experienceSnowCount: 100,  // Reduced from 300
    communitySnowCount: 50,    // Reduced from 150
    dustCount: 50,             // Reduced from 200
    countdownTarget: new Date('December 25, 2026 00:00:00').getTime(),
    colors: {
        bg: 0x050507,
        red: 0xD41435,
        deepRed: 0xA30D27,
        ice: 0xA9DFFF,
        chrome: 0xD8E0EB,
        snow: 0xF7F8FF,
        purple: 0x8065FF,
        treeDark: 0x0a1f0a,
        treeMid: 0x0f2f0f,
        treeLight: 0x1a4a1a,
        trunk: 0x2a1a0a,
        gold: 0xFFD700,
        bark: 0x3d2817
    },
    // Performance settings
    maxPixelRatio: 1.5,        // Limit pixel ratio
    shadowMapSize: 1024,       // Reduced from 4096
    enableShadows: true,
    enableFog: true
};

// ============================================
// STATE
// ============================================
const state = {
    introComplete: true,
    soundEnabled: false,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    scrollY: 0,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

// ============================================
// SNOWFLAKE SYSTEM (CSS-based)
// ============================================
class SnowSystem {
    constructor() {
        this.container = document.body;
        this.snowflakes = [];
        this.init();
    }

    init() {
        if (state.reducedMotion) return;
        
        for (let i = 0; i < CONFIG.snowflakeCount; i++) {
            this.createSnowflake();
        }
    }

    createSnowflake() {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.innerHTML = '❄';
        
        const size = Math.random() * 12 + 4;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 15;
        const drift = (Math.random() - 0.5) * 100;
        
        flake.style.cssText = `
            left: ${left}%;
            font-size: ${size}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            --drift: ${drift}px;
        `;
        
        this.container.appendChild(flake);
        this.snowflakes.push(flake);
    }
}

// ============================================
// PROCEDURAL TEXTURES
// ============================================

// Create bark texture for trunk
function createBarkTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // Base color
    ctx.fillStyle = '#2a1a0a';
    ctx.fillRect(0, 0, 256, 512);
    
    // Bark ridges
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * 256;
        const width = 5 + Math.random() * 15;
        const darkness = Math.random() * 40;
        
        ctx.fillStyle = `rgb(${42 - darkness}, ${26 - darkness/2}, ${10 - darkness/3})`;
        ctx.fillRect(x, 0, width, 512);
        
        // Add texture noise
        for (let j = 0; j < 100; j++) {
            const y = Math.random() * 512;
            ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.3})`;
            ctx.fillRect(x + Math.random() * width, y, 2, 5 + Math.random() * 10);
        }
    }
    
    // Horizontal cracks
    for (let i = 0; i < 20; i++) {
        const y = Math.random() * 512;
        ctx.strokeStyle = 'rgba(0,0,0,0.4)';
        ctx.lineWidth = 1 + Math.random() * 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y + (Math.random() - 0.5) * 20);
        ctx.stroke();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 4);
    return texture;
}

// Create needle texture
function createNeedleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    
    // Gradient from dark to light green
    const gradient = ctx.createLinearGradient(0, 0, 128, 128);
    gradient.addColorStop(0, '#0a1f0a');
    gradient.addColorStop(0.5, '#0f2f0f');
    gradient.addColorStop(1, '#1a4a1a');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    
    // Needle details
    for (let i = 0; i < 200; i++) {
        const x = Math.random() * 128;
        const y = Math.random() * 128;
        const length = 5 + Math.random() * 15;
        const angle = Math.random() * Math.PI * 2;
        
        ctx.strokeStyle = `rgba(${20 + Math.random() * 30}, ${60 + Math.random() * 40}, ${20 + Math.random() * 30}, 0.6)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
        ctx.stroke();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
}

// Create snow texture
function createSnowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Base white
    ctx.fillStyle = '#F7F8FF';
    ctx.fillRect(0, 0, 256, 256);
    
    // Sparkles
    for (let i = 0; i < 500; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const size = Math.random() * 3;
        const brightness = 200 + Math.random() * 55;
        
        ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Subtle blue tint
    for (let i = 0; i < 100; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const size = 10 + Math.random() * 30;
        
        ctx.fillStyle = `rgba(169, 223, 255, ${Math.random() * 0.1})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
}

// Create gift wrap texture
function createGiftWrapTexture(baseColor, patternColor) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // Base color
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 512);
    
    // Pattern
    ctx.strokeStyle = patternColor;
    ctx.lineWidth = 2;
    
    // Diagonal lines
    for (let i = -512; i < 512; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 512, 512);
        ctx.stroke();
    }
    
    // Dots
    for (let x = 0; x < 512; x += 40) {
        for (let y = 0; y < 512; y += 40) {
            ctx.fillStyle = patternColor;
            ctx.beginPath();
            ctx.arc(x + 20, y + 20, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Shine effect
    const gradient = ctx.createLinearGradient(0, 0, 512, 512);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
}

// Create environment map for reflections
function createEnvMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#0a0a15');
    gradient.addColorStop(0.5, '#151520');
    gradient.addColorStop(1, '#0a0a12');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 256);
    
    // Stars
    for (let i = 0; i < 200; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 128;
        const size = Math.random() * 2;
        const brightness = 150 + Math.random() * 105;
        
        ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness + 20})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Aurora effect
    for (let i = 0; i < 5; i++) {
        const x = 100 + i * 80;
        const gradient = ctx.createRadialGradient(x, 80, 0, x, 80, 100);
        gradient.addColorStop(0, `rgba(${100 + i * 30}, ${150 + i * 20}, 255, 0.1)`);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 512, 256);
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    return texture;
}

// ============================================
// ENHANCED 3D MODELS
// ============================================

// Global textures
let barkTexture, needleTexture, snowTexture, envMap;

function initTextures() {
    barkTexture = createBarkTexture();
    needleTexture = createNeedleTexture();
    snowTexture = createSnowTexture();
    envMap = createEnvMap();
}

// Create ultra-detailed Christmas tree (OPTIMIZED)
function createUltraTree() {
    const group = new THREE.Group();
    
    // Materials with textures
    const trunkMaterial = new THREE.MeshStandardMaterial({ 
        map: barkTexture,
        roughness: 0.9,
        metalness: 0.0
    });
    
    const branchMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.treeDark,
        roughness: 0.85,
        metalness: 0.05
    });
    
    const snowMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.snow,
        roughness: 0.4,
        metalness: 0.0
    });

    // Trunk - simplified
    const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.8, 4, 8);
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 2;
    trunk.castShadow = CONFIG.enableShadows;
    group.add(trunk);

    // Tree layers - REDUCED count and detail
    const layers = [
        { radius: 5, height: 4, y: 4, branches: 8 },
        { radius: 4, height: 3.5, y: 6.5, branches: 7 },
        { radius: 3, height: 3, y: 8.5, branches: 6 },
        { radius: 2, height: 2.5, y: 10.2, branches: 5 },
        { radius: 1, height: 2, y: 11.5, branches: 4 }
    ];

    layers.forEach((layer, layerIndex) => {
        // Simplified cone for layer
        const coneGeometry = new THREE.ConeGeometry(layer.radius, layer.height, 8);
        const cone = new THREE.Mesh(coneGeometry, branchMaterial);
        cone.position.y = layer.y;
        cone.castShadow = CONFIG.enableShadows;
        group.add(cone);
        
        // Snow cap - simplified
        const snowGeometry = new THREE.ConeGeometry(layer.radius * 0.85, layer.height * 0.25, 8);
        const snow = new THREE.Mesh(snowGeometry, snowMaterial);
        snow.position.y = layer.y + layer.height * 0.35;
        group.add(snow);
    });

    // Star - simplified
    const star = createSimpleStar();
    star.position.y = 13;
    group.add(star);

    // Ornaments - REDUCED count
    const ornamentColors = [CONFIG.colors.red, CONFIG.colors.chrome, CONFIG.colors.gold];
    for (let i = 0; i < 20; i++) {
        const layerIndex = Math.floor(Math.random() * (layers.length - 1));
        const layer = layers[layerIndex];
        const angle = Math.random() * Math.PI * 2;
        const radius = layer.radius * (0.5 + Math.random() * 0.4);
        
        const ornament = createSimpleOrnament(ornamentColors[Math.floor(Math.random() * ornamentColors.length)]);
        ornament.position.set(
            Math.cos(angle) * radius,
            layer.y + (Math.random() - 0.5) * layer.height * 0.6,
            Math.sin(angle) * radius
        );
        ornament.scale.setScalar(0.15 + Math.random() * 0.1);
        group.add(ornament);
    }

    // Simple ribbon
    const ribbon = createSimpleRibbon(layers);
    group.add(ribbon);

    // Lights - REDUCED
    const lights = createSimpleLights(layers);
    group.add(lights);

    return group;
}

// Simplified star
function createSimpleStar() {
    const group = new THREE.Group();
    
    const starMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.gold,
        emissive: CONFIG.colors.gold,
        emissiveIntensity: 0.5,
        metalness: 0.9,
        roughness: 0.1
    });
    
    // Simple octahedron star
    const starGeometry = new THREE.OctahedronGeometry(0.8);
    const star = new THREE.Mesh(starGeometry, starMaterial);
    group.add(star);
    
    // Simple glow
    const glowGeometry = new THREE.SphereGeometry(1.2, 8, 8);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: CONFIG.colors.gold,
        transparent: true,
        opacity: 0.15
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glow);
    
    return group;
}

// Simplified ornament
function createSimpleOrnament(color) {
    const group = new THREE.Group();
    
    const material = new THREE.MeshStandardMaterial({ 
        color: color,
        metalness: 0.8,
        roughness: 0.2
    });
    
    const geometry = new THREE.SphereGeometry(1, 12, 12);
    const sphere = new THREE.Mesh(geometry, material);
    group.add(sphere);
    
    // Simple cap
    const capGeometry = new THREE.CylinderGeometry(0.1, 0.15, 0.1, 6);
    const capMaterial = new THREE.MeshStandardMaterial({ color: 0xC0C0C0 });
    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.position.y = 1.05;
    group.add(cap);
    
    return group;
}

// Simplified ribbon
function createSimpleRibbon(layers) {
    const group = new THREE.Group();
    
    const ribbonMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.red,
        roughness: 0.3,
        metalness: 0.3
    });
    
    // Simple torus rings instead of spiral
    for (let i = 0; i < 3; i++) {
        const layer = layers[i + 1];
        const torusGeometry = new THREE.TorusGeometry(layer.radius * 0.9, 0.12, 6, 24);
        const torus = new THREE.Mesh(torusGeometry, ribbonMaterial);
        torus.position.y = layer.y;
        torus.rotation.x = Math.PI / 2;
        group.add(torus);
    }
    
    return group;
}

// Simplified lights
function createSimpleLights(layers) {
    const group = new THREE.Group();
    
    const lightColors = [0xFF0000, 0x00FF00, 0x0088FF, 0xFFFF00];
    
    layers.forEach((layer, layerIndex) => {
        const lightCount = 4; // Reduced from 12
        for (let i = 0; i < lightCount; i++) {
            const angle = (i / lightCount) * Math.PI * 2;
            const radius = layer.radius * 0.85;
            
            const lightGeometry = new THREE.SphereGeometry(0.08, 6, 6);
            const lightColor = lightColors[Math.floor(Math.random() * lightColors.length)];
            const lightMaterial = new THREE.MeshBasicMaterial({ color: lightColor });
            
            const light = new THREE.Mesh(lightGeometry, lightMaterial);
            light.position.set(
                Math.cos(angle) * radius,
                layer.y,
                Math.sin(angle) * radius
            );
            group.add(light);
        }
    });
    
    return group;
}

// REMOVED: Heavy functions for performance

// Create gift box (OPTIMIZED)
function createUltraGift() {
    const group = new THREE.Group();
    
    const width = 3;
    const height = 2.5;
    const depth = 3;
    
    const boxMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.chrome,
        metalness: 0.9,
        roughness: 0.1
    });
    
    const ribbonMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.red,
        roughness: 0.2,
        metalness: 0.4
    });

    // Simple box
    const boxGeometry = new THREE.BoxGeometry(width, height, depth);
    const box = new THREE.Mesh(boxGeometry, boxMaterial);
    box.position.y = height / 2;
    box.castShadow = CONFIG.enableShadows;
    group.add(box);

    // Ribbon - simple
    const ribbonVGeometry = new THREE.BoxGeometry(0.5, height + 0.1, depth + 0.1);
    const ribbonV = new THREE.Mesh(ribbonVGeometry, ribbonMaterial);
    ribbonV.position.y = height / 2;
    group.add(ribbonV);

    const ribbonHGeometry = new THREE.BoxGeometry(width + 0.1, height + 0.1, 0.5);
    const ribbonH = new THREE.Mesh(ribbonHGeometry, ribbonMaterial);
    ribbonH.position.y = height / 2;
    group.add(ribbonH);

    // Simple bow
    const bow = createSimpleBow();
    bow.position.y = height + 0.3;
    group.add(bow);

    return group;
}

// Simple bow for gift
function createSimpleBow() {
    const group = new THREE.Group();
    
    const bowMaterial = new THREE.MeshStandardMaterial({ 
        color: CONFIG.colors.red,
        roughness: 0.2,
        metalness: 0.4
    });
    
    // Simple loops
    const leftLoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.15, 6, 12, Math.PI),
        bowMaterial
    );
    leftLoop.position.x = -0.4;
    leftLoop.rotation.z = Math.PI / 2;
    group.add(leftLoop);
    
    const rightLoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.15, 6, 12, Math.PI),
        bowMaterial
    );
    rightLoop.position.x = 0.4;
    rightLoop.rotation.z = -Math.PI / 2;
    group.add(rightLoop);
    
    // Knot
    const knot = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 8, 8),
        bowMaterial
    );
    group.add(knot);
    
    return group;
}

// Create floating ornament (OPTIMIZED)
function createFloatingOrnament() {
    const group = new THREE.Group();
    
    const type = Math.floor(Math.random() * 3);
    let color, material;
    
    switch(type) {
        case 0:
            color = CONFIG.colors.red;
            material = new THREE.MeshStandardMaterial({ color: color, roughness: 0.4, metalness: 0.2 });
            break;
        case 1:
            color = CONFIG.colors.chrome;
            material = new THREE.MeshStandardMaterial({ color: color, roughness: 0.1, metalness: 0.9 });
            break;
        default:
            color = CONFIG.colors.gold;
            material = new THREE.MeshStandardMaterial({ color: color, roughness: 0.15, metalness: 0.85 });
    }
    
    // Simple sphere
    const geometry = new THREE.SphereGeometry(0.4, 12, 12);
    const ornament = new THREE.Mesh(geometry, material);
    group.add(ornament);
    
    // Simple cap
    const capGeometry = new THREE.CylinderGeometry(0.08, 0.1, 0.08, 6);
    const capMaterial = new THREE.MeshStandardMaterial({ color: 0xC0C0C0 });
    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.position.y = 0.45;
    group.add(cap);
    
    group.userData = {
        speed: Math.random() * 0.3 + 0.1,
        offset: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02
    };
    
    return group;
}

// Create enhanced snow with wind
function createEnhancedSnow(count) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 100;
        positions[i * 3 + 1] = Math.random() * 60;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.04,
            y: -Math.random() * 0.1 - 0.04,
            z: (Math.random() - 0.5) * 0.04,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.03 + 0.015,
            wobbleAmp: Math.random() * 0.03 + 0.01
        });
        
        sizes[i] = Math.random() * 0.25 + 0.08;
        opacities[i] = Math.random() * 0.7 + 0.3;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

    const material = new THREE.PointsMaterial({
        color: CONFIG.colors.snow,
        size: 0.2,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    particles.userData = { velocities };
    return particles;
}

// Create dust particles for atmosphere
function createDustParticles(count) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 60;
        positions[i * 3 + 1] = Math.random() * 30;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0xAAAAAA,
        size: 0.05,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });
    
    return new THREE.Points(geometry, material);
}

// ============================================
// HERO 3D SCENE
// ============================================
let heroScene, heroCamera, heroRenderer, heroTree, heroGift, heroOrnaments = [], heroSnow, heroDust;
let heroClock;

function initHeroScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) {
        console.error('Hero canvas not found!');
        return;
    }
    
    console.log('Hero canvas found, initializing...');

    heroClock = new THREE.Clock();
    
    // Initialize textures
    initTextures();

    // Scene
    heroScene = new THREE.Scene();
    heroScene.background = new THREE.Color(CONFIG.colors.bg);
    heroScene.fog = new THREE.FogExp2(CONFIG.colors.bg, 0.012);

    // Camera
    heroCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    heroCamera.position.set(0, 8, 28);

    // Renderer with OPTIMIZED settings
    heroRenderer = new THREE.WebGLRenderer({ 
        canvas, 
        antialias: false,  // Disabled for performance
        alpha: true,
        powerPreference: "high-performance"
    });
    heroRenderer.setSize(window.innerWidth, window.innerHeight);
    heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, CONFIG.maxPixelRatio));
    heroRenderer.shadowMap.enabled = CONFIG.enableShadows;
    heroRenderer.shadowMap.type = THREE.PCFShadowMap; // Faster than PCFSoftShadowMap
    heroRenderer.outputEncoding = THREE.sRGBEncoding;
    heroRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    heroRenderer.toneMappingExposure = 1.2;

    // Lighting - REDUCED
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    heroScene.add(ambientLight);

    // Single main light with shadows
    const mainLight = new THREE.DirectionalLight(0xE6F3FF, 0.6);
    mainLight.position.set(15, 25, 15);
    mainLight.castShadow = CONFIG.enableShadows;
    mainLight.shadow.mapSize.width = CONFIG.shadowMapSize;
    mainLight.shadow.mapSize.height = CONFIG.shadowMapSize;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 100;
    mainLight.shadow.camera.left = -30;
    mainLight.shadow.camera.right = 30;
    mainLight.shadow.camera.top = 30;
    mainLight.shadow.camera.bottom = -30;
    heroScene.add(mainLight);

    // Single accent light
    const accentLight = new THREE.PointLight(CONFIG.colors.red, 1, 40);
    accentLight.position.set(-10, 8, 10);
    heroScene.add(accentLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(150, 150);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x060610,
        roughness: 0.1,
        metalness: 0.9,
        envMap: envMap,
        envMapIntensity: 0.5
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    heroScene.add(ground);

    // Mountains - REDUCED count
    createMountains();

    // Ultra Tree
    heroTree = createUltraTree();
    heroTree.position.set(0, 0, -10);
    heroScene.add(heroTree);

    // Ultra Gift
    heroGift = createUltraGift();
    heroGift.position.set(0, 0, 8);
    heroScene.add(heroGift);

    // Floating Ornaments - REDUCED
    for (let i = 0; i < 10; i++) {
        const ornament = createFloatingOrnament();
        ornament.position.set(
            (Math.random() - 0.5) * 40,
            Math.random() * 20 + 5,
            (Math.random() - 0.5) * 30
        );
        heroOrnaments.push(ornament);
        heroScene.add(ornament);
    }

    // Snow
    heroSnow = createEnhancedSnow(CONFIG.heroSnowCount);
    heroScene.add(heroSnow);
    
    // Dust - REDUCED
    heroDust = createDustParticles(CONFIG.dustCount);
    heroScene.add(heroDust);

    // Animation
    animateHero();
}

function createMountains() {
    const mountainMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x080810,
        roughness: 0.95,
        metalness: 0.05
    });
    
    const snowMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xE8E8F0,
        roughness: 0.4,
        metalness: 0.0
    });
    
    // REDUCED from 7 to 3 mountains, positioned away from camera
    for (let i = 0; i < 3; i++) {
        const height = 15 + Math.random() * 20;
        const radius = 12 + Math.random() * 15;
        const geometry = new THREE.ConeGeometry(radius, height, 6);
        const mountain = new THREE.Mesh(geometry, mountainMaterial);
        
        // Position mountains behind the tree, away from camera
        const angle = (i / 3) * Math.PI * 2 + Math.PI / 6; // Offset to avoid front
        const distance = 60 + Math.random() * 30;
        mountain.position.set(
            Math.cos(angle) * distance,
            height / 2 - 5,
            Math.sin(angle) * distance - 50 // Further back
        );
        
        heroScene.add(mountain);
        
        // Snow cap
        const snowGeometry = new THREE.ConeGeometry(radius * 0.5, height * 0.3, 6);
        const snow = new THREE.Mesh(snowGeometry, snowMaterial);
        snow.position.set(
            mountain.position.x,
            mountain.position.y + height * 0.35,
            mountain.position.z
        );
        heroScene.add(snow);
    }
}

// Performance: Pause rendering when tab is not visible
let isTabVisible = true;
document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
});

// Performance: Limit FPS
let lastFrameTime = 0;
const targetFPS = 30;
const frameInterval = 1000 / targetFPS;

function animateHero() {
    requestAnimationFrame(animateHero);
    
    // Skip if tab not visible
    if (!isTabVisible) return;
    
    // Limit FPS
    const now = performance.now();
    if (now - lastFrameTime < frameInterval) return;
    lastFrameTime = now;

    const time = heroClock.getElapsedTime();

    // Smooth mouse
    state.mouseX += (state.targetMouseX - state.mouseX) * 0.025;
    state.mouseY += (state.targetMouseY - state.mouseY) * 0.025;

    // Cinematic camera
    heroCamera.position.x = state.mouseX * 8 + Math.sin(time * 0.08) * 3;
    heroCamera.position.y = 8 + state.mouseY * 4 + Math.sin(time * 0.12) * 0.8;
    heroCamera.position.z = 28 + Math.cos(time * 0.06) * 4;
    heroCamera.lookAt(0, 8, 0);

    // Animate tree
    if (heroTree) {
        heroTree.rotation.y = Math.sin(time * 0.04) * 0.02;
    }

    // Animate gift
    if (heroGift) {
        heroGift.rotation.y = time * 0.12;
        heroGift.position.y = Math.sin(time * 0.35) * 0.2;
    }

    // Animate ornaments
    heroOrnaments.forEach((ornament, i) => {
        const data = ornament.userData;
        if (data && data.floatSpeed) {
            ornament.position.y += Math.sin(time * data.floatSpeed + data.offset) * 0.01;
            ornament.rotation.y += data.rotationSpeed;
            ornament.rotation.x = Math.sin(time * 0.15 + i) * 0.08;
        }
    });

    // Animate snow
    if (heroSnow && heroSnow.geometry && heroSnow.geometry.attributes.position) {
        const positions = heroSnow.geometry.attributes.position.array;
        const velocities = heroSnow.userData.velocities;

        if (velocities && velocities.length > 0) {
            for (let i = 0; i < positions.length / 3; i++) {
                const v = velocities[i];
                if (!v) continue;
                v.wobble += v.wobbleSpeed;
                
                positions[i * 3] += v.x + Math.sin(v.wobble) * v.wobbleAmp + state.mouseX * 0.025;
                positions[i * 3 + 1] += v.y;
                positions[i * 3 + 2] += v.z + Math.cos(v.wobble * 0.7) * v.wobbleAmp;

                if (positions[i * 3 + 1] < 0) {
                    positions[i * 3 + 1] = 60;
                    positions[i * 3] = (Math.random() - 0.5) * 100;
                    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
                }
            }
            heroSnow.geometry.attributes.position.needsUpdate = true;
        }
    }
    
    // Animate dust
    if (heroDust) {
        heroDust.rotation.y = time * 0.01;
    }

    heroRenderer.render(heroScene, heroCamera);
}

// ============================================
// EXPERIENCE 3D SCENE
// ============================================
let expScene, expCamera, expRenderer, expTree, expGifts = [], expSnow;
let expClock;

function initExperienceScene() {
    const canvas = document.getElementById('experience-canvas');
    if (!canvas) {
        console.error('Experience canvas not found!');
        return;
    }
    
    console.log('Experience canvas found, initializing...');

    expClock = new THREE.Clock();

    expScene = new THREE.Scene();
    expScene.background = new THREE.Color(CONFIG.colors.bg);

    expCamera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    expCamera.position.set(0, 12, 35);

    expRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    expRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    expRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    expRenderer.shadowMap.enabled = true;
    expRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lighting - REDUCED
    const ambient = new THREE.AmbientLight(0xffffff, 0.2);
    expScene.add(ambient);

    const main = new THREE.DirectionalLight(0xffffff, 0.5);
    main.position.set(12, 25, 12);
    main.castShadow = CONFIG.enableShadows;
    expScene.add(main);

    const accent = new THREE.PointLight(CONFIG.colors.red, 1.2, 40);
    accent.position.set(-15, 10, 10);
    expScene.add(accent);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(120, 120);
    const groundMat = new THREE.MeshStandardMaterial({ 
        color: 0x050510,
        roughness: 0.08,
        metalness: 0.95,
        envMap: envMap
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    expScene.add(ground);

    // Ultra Tree
    expTree = createUltraTree();
    expTree.scale.set(1.4, 1.4, 1.4);
    expScene.add(expTree);

    // Gifts - REDUCED count
    const giftPositions = [
        { x: -8, z: 6 }, { x: 8, z: 6 },
        { x: -6, z: -8 }, { x: 6, z: -8 },
        { x: 0, z: 10 }
    ];

    giftPositions.forEach((pos, i) => {
        const gift = createUltraGift();
        gift.position.set(pos.x, 0, pos.z);
        gift.scale.set(0.6, 0.6, 0.6);
        gift.userData = { index: i, opened: false };
        expGifts.push(gift);
        expScene.add(gift);
    });

    // Snow
    expSnow = createEnhancedSnow(CONFIG.experienceSnowCount);
    expScene.add(expSnow);

    // Click handler
    canvas.addEventListener('click', onExperienceClick);

    animateExperience();
}

function onExperienceClick(event) {
    const rect = event.target.getBoundingClientRect();
    const mouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, expCamera);

    const intersects = raycaster.intersectObjects(expGifts, true);
    if (intersects.length > 0) {
        let gift = intersects[0].object;
        while (gift.parent && !expGifts.includes(gift)) {
            gift = gift.parent;
        }
        if (gift && !gift.userData.opened) {
            openGift(gift);
        }
    }
}

function openGift(gift) {
    gift.userData.opened = true;
    
    gsap.to(gift.scale, {
        x: 0.8, y: 0.8, z: 0.8,
        duration: 0.3,
        yoyo: true,
        repeat: 1
    });

    gsap.to(gift.rotation, {
        y: gift.rotation.y + Math.PI * 2,
        duration: 1.5,
        ease: 'power2.out'
    });

    createBurst(gift.position);
}

function createBurst(position) {
    const particleCount = 100;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const colorOptions = [
        new THREE.Color(CONFIG.colors.red),
        new THREE.Color(CONFIG.colors.gold),
        new THREE.Color(CONFIG.colors.chrome),
        new THREE.Color(CONFIG.colors.ice),
        new THREE.Color(CONFIG.colors.purple)
    ];
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = position.x;
        positions[i * 3 + 1] = position.y + 3;
        positions[i * 3 + 2] = position.z;
        
        const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.3,
        vertexColors: true,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(geometry, material);
    expScene.add(particles);
    
    const velocities = [];
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const speed = Math.random() * 0.5 + 0.3;
        
        velocities.push({
            x: Math.sin(phi) * Math.cos(theta) * speed,
            y: Math.cos(phi) * speed + 0.4,
            z: Math.sin(phi) * Math.sin(theta) * speed
        });
    }
    
    let frame = 0;
    function animateBurst() {
        frame++;
        const pos = particles.geometry.attributes.position.array;
        
        for (let i = 0; i < particleCount; i++) {
            pos[i * 3] += velocities[i].x;
            pos[i * 3 + 1] += velocities[i].y;
            pos[i * 3 + 2] += velocities[i].z;
            velocities[i].y -= 0.02;
        }
        
        particles.geometry.attributes.position.needsUpdate = true;
        material.opacity = 1 - frame / 100;
        
        if (frame < 100) {
            requestAnimationFrame(animateBurst);
        } else {
            expScene.remove(particles);
        }
    }
    animateBurst();
}

function animateExperience() {
    requestAnimationFrame(animateExperience);
    
    // Skip if tab not visible
    if (!isTabVisible) return;

    const time = expClock.getElapsedTime();

    // Camera
    expCamera.position.x = Math.sin(time * 0.06) * 8 + state.mouseX * 5;
    expCamera.position.y = 12 + state.mouseY * 4 + Math.sin(time * 0.08) * 1.5;
    expCamera.position.z = 35 + Math.cos(time * 0.05) * 5;
    expCamera.lookAt(0, 8, 0);

    // Tree
    if (expTree) {
        expTree.rotation.y = time * 0.025;
    }

    // Gifts
    expGifts.forEach((gift, i) => {
        if (!gift.userData.opened) {
            gift.position.y = Math.sin(time * 0.35 + i * 0.4) * 0.2;
            gift.rotation.y = time * 0.08 + i;
        }
    });

    // Snow
    if (expSnow && expSnow.geometry && expSnow.geometry.attributes.position) {
        const positions = expSnow.geometry.attributes.position.array;
        const velocities = expSnow.userData.velocities;

        if (velocities && velocities.length > 0) {
            for (let i = 0; i < positions.length / 3; i++) {
                const v = velocities[i];
                if (!v) continue;
                v.wobble += v.wobbleSpeed;
                
                positions[i * 3] += v.x + Math.sin(v.wobble) * v.wobbleAmp + state.mouseX * 0.02;
                positions[i * 3 + 1] += v.y;
                positions[i * 3 + 2] += v.z + Math.cos(v.wobble) * v.wobbleAmp;

                if (positions[i * 3 + 1] < 0) {
                    positions[i * 3 + 1] = 60;
                }
            }
            expSnow.geometry.attributes.position.needsUpdate = true;
        }
    }

    expRenderer.render(expScene, expCamera);
}

// ============================================
// COMMUNITY 3D SCENE
// ============================================
let commScene, commCamera, commRenderer, commSnow;
let commClock;

function initCommunityScene() {
    const canvas = document.getElementById('community-canvas');
    if (!canvas) {
        console.error('Community canvas not found!');
        return;
    }
    
    console.log('Community canvas found, initializing...');

    commClock = new THREE.Clock();

    commScene = new THREE.Scene();
    commScene.background = new THREE.Color(CONFIG.colors.bg);

    commCamera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    commCamera.position.set(0, 0, 30);

    commRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    commRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    commRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting - REDUCED
    const ambient = new THREE.AmbientLight(0xffffff, 0.15);
    commScene.add(ambient);

    const mainLight = new THREE.PointLight(CONFIG.colors.red, 1.5, 50);
    mainLight.position.set(0, 15, 15);
    commScene.add(mainLight);

    // Snow
    commSnow = createEnhancedSnow(CONFIG.communitySnowCount);
    commScene.add(commSnow);

    animateCommunity();
}

function animateCommunity() {
    requestAnimationFrame(animateCommunity);
    
    // Skip if tab not visible
    if (!isTabVisible) return;

    const time = commClock.getElapsedTime();

    if (commSnow && commSnow.geometry && commSnow.geometry.attributes.position) {
        const positions = commSnow.geometry.attributes.position.array;
        const velocities = commSnow.userData.velocities;

        if (velocities && velocities.length > 0) {
            for (let i = 0; i < positions.length / 3; i++) {
                const v = velocities[i];
                if (!v) continue;
                v.wobble += v.wobbleSpeed;
                
                positions[i * 3] += v.x + Math.sin(v.wobble) * v.wobbleAmp;
                positions[i * 3 + 1] += v.y;
                positions[i * 3 + 2] += v.z + Math.cos(v.wobble) * v.wobbleAmp;

                if (positions[i * 3 + 1] < -30) {
                    positions[i * 3 + 1] = 30;
                }
            }
            commSnow.geometry.attributes.position.needsUpdate = true;
        }
    }

    commRenderer.render(commScene, commCamera);
}

// ============================================
// COUNTDOWN
// ============================================
class Countdown {
    constructor() {
        this.daysEl = document.getElementById('days');
        this.hoursEl = document.getElementById('hours');
        this.minutesEl = document.getElementById('minutes');
        this.secondsEl = document.getElementById('seconds');
        this.init();
    }

    init() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const now = new Date().getTime();
        const distance = CONFIG.countdownTarget - now;

        if (distance < 0) {
            this.celebrate();
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        this.daysEl.textContent = String(days).padStart(3, '0');
        this.hoursEl.textContent = String(hours).padStart(2, '0');
        this.minutesEl.textContent = String(minutes).padStart(2, '0');
        this.secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    celebrate() {
        document.querySelector('.countdown-title').textContent = 'MERRY CHRISTMAS!';
    }
}

// ============================================
// GIFT CARDS INTERACTION
// ============================================
class GiftCards {
    constructor() {
        this.cards = document.querySelectorAll('.gift-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('click', () => {
                card.classList.toggle('opened');
            });
        });
    }
}

// ============================================
// CONTRACT COPY
// ============================================
class ContractCopy {
    constructor() {
        this.btn = document.getElementById('copy-contract');
        this.address = document.getElementById('contract-address');
        this.notification = document.getElementById('copy-notification');
        this.init();
    }

    init() {
        this.btn.addEventListener('click', () => this.copy());
    }

    copy() {
        const text = this.address.textContent;
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification();
        });
    }

    showNotification() {
        this.notification.classList.add('show');
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 2000);
    }
}

// ============================================
// SOUND TOGGLE
// ============================================
class SoundToggle {
    constructor() {
        this.btn = document.getElementById('sound-toggle');
        this.init();
    }

    init() {
        this.btn.addEventListener('click', () => {
            state.soundEnabled = !state.soundEnabled;
            this.btn.classList.toggle('playing', state.soundEnabled);
        });
    }
}

// ============================================
// NAVIGATION
// ============================================
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        this.navLinks = document.querySelector('.nav-links');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        if (this.mobileMenuBtn && this.navLinks) {
            this.mobileMenuBtn.addEventListener('click', () => {
                this.mobileMenuBtn.classList.toggle('active');
                this.navLinks.classList.toggle('active');
            });
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    // Close mobile menu after click
                    if (this.mobileMenuBtn && this.navLinks) {
                        this.mobileMenuBtn.classList.remove('active');
                        this.navLinks.classList.remove('active');
                    }
                }
            });
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: header,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out'
            });
        });

        gsap.from('.gift-card', {
            scrollTrigger: {
                trigger: '.gifts-grid',
                start: 'top 80%'
            },
            opacity: 0,
            y: 50,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.gallery-item', {
            scrollTrigger: {
                trigger: '.gallery-grid',
                start: 'top 80%'
            },
            opacity: 0,
            scale: 0.9,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
}

// ============================================
// MOUSE TRACKING
// ============================================
class MouseTracker {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            state.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            state.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });
    }
}

// ============================================
// RESIZE HANDLER
// ============================================
class ResizeHandler {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('resize', () => {
            if (heroCamera && heroRenderer) {
                heroCamera.aspect = window.innerWidth / window.innerHeight;
                heroCamera.updateProjectionMatrix();
                heroRenderer.setSize(window.innerWidth, window.innerHeight);
            }

            const expCanvas = document.getElementById('experience-canvas');
            if (expCanvas && expCamera && expRenderer) {
                expCamera.aspect = expCanvas.clientWidth / expCanvas.clientHeight;
                expCamera.updateProjectionMatrix();
                expRenderer.setSize(expCanvas.clientWidth, expCanvas.clientHeight);
            }

            const commCanvas = document.getElementById('community-canvas');
            if (commCanvas && commCamera && commRenderer) {
                commCamera.aspect = commCanvas.clientWidth / commCanvas.clientHeight;
                commCamera.updateProjectionMatrix();
                commRenderer.setSize(commCanvas.clientWidth, commCanvas.clientHeight);
            }
        });
    }
}

// ============================================
// INITIALIZATION
// ============================================
function initApp() {
    // Check if THREE is loaded
    if (typeof THREE === 'undefined') {
        console.error('THREE.js not loaded!');
        setTimeout(initApp, 100);
        return;
    }
    
    console.log('Initializing MISTLEMASS...');
    
    new SnowSystem();
    new Countdown();
    new GiftCards();
    new ContractCopy();
    new SoundToggle();
    new Navigation();
    new ScrollAnimations();
    new MouseTracker();
    new ResizeHandler();
    
    // Initialize 3D scenes
    try {
        initHeroScene();
        console.log('Hero scene initialized');
    } catch (e) {
        console.error('Hero scene error:', e);
    }
    
    try {
        initExperienceScene();
        console.log('Experience scene initialized');
    } catch (e) {
        console.error('Experience scene error:', e);
    }
    
    try {
        initCommunityScene();
        console.log('Community scene initialized');
    } catch (e) {
        console.error('Community scene error:', e);
    }
}

// Wait for DOM and THREE.js
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause if needed
    }
});
