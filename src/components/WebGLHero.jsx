import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Lenis from 'lenis';

export default function WebGLHero() {
  const canvasRef = useRef(null);
  const scrollContentRef = useRef(null);
  const centerTitleRef = useRef(null);
  const cursorLabelRef = useRef(null); // Ref for floating custom cursor label

  useEffect(() => {
    // 1. Lenis Smooth Scroll Global Init
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    let lenisRafId;
    function rafLenis(time) {
      lenis.raf(time);
      lenisRafId = requestAnimationFrame(rafLenis);
    }
    lenisRafId = requestAnimationFrame(rafLenis);

    // 2. Three.js Setup
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      window.innerWidth / -2, window.innerWidth / 2,
      window.innerHeight / 2, window.innerHeight / -2,
      1, 1000
    );
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D uTexture;
      uniform float uHoverState;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
        // Resolusi normal: 2000 | Hover pixelation dinaikkan (Bit lebih kecil, tekstur lebih halus)
        float res = mix(2000.0, 80.0, uHoverState);
        
        if (uHoverState > 0.05) {
          uv = floor(uv * res) / res;
        }

        vec4 texColor = texture2D(uTexture, uv);
        gl_FragColor = texColor; 
      }
    `;

    const meshes = [];
    const textureLoader = new THREE.TextureLoader();
    const hitboxElements = scrollContentRef.current.querySelectorAll('.img-hitbox');

    hitboxElements.forEach((item) => {
      const url = item.getAttribute('data-src');
      const desc = item.getAttribute('data-desc');
      const texture = textureLoader.load(url);

      const geometry = new THREE.PlaneGeometry(1, 1, 32, 32);
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTexture: { value: texture },
          uHoverState: { value: 0.0 }
        },
        transparent: true
      });

      const mesh = new THREE.Mesh(geometry, material);
      
      mesh.customScaleData = { target: 1.0, current: 1.0 };
      
      meshes.push({ dom: item, mesh: mesh });
      scene.add(mesh);

      // Event Listeners for Hover
      const onEnter = () => { 
        item.setAttribute('data-hover', 'true'); 
        mesh.customScaleData.target = 1.02; 
        
        // Show floating description string
        if(cursorLabelRef.current) {
          cursorLabelRef.current.innerText = desc || 'Karya Interior';
          cursorLabelRef.current.style.opacity = '1';
          cursorLabelRef.current.style.transform = `scale(1) translate(0, 0)`;
        }
      };
      
      const onLeave = () => { 
        item.setAttribute('data-hover', 'false'); 
        mesh.customScaleData.target = 1.0; 
        
        // Hide floating description string
        if(cursorLabelRef.current) {
          cursorLabelRef.current.style.opacity = '0';
          cursorLabelRef.current.style.transform = `scale(0.8) translate(0, 0)`;
        }
      };
      
      item.addEventListener('mouseenter', onEnter);
      item.addEventListener('mouseleave', onLeave);
      
      item._cleanup = () => {
         item.removeEventListener('mouseenter', onEnter);
         item.removeEventListener('mouseleave', onLeave);
      };
    });

    // Tracking variables for Parallax and Floating Cursor Label
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let normMouseX = 0; let normMouseY = 0;
    
    let currentPanX = 0; let currentPanY = 0;
    const parallaxRangeX = 30; const parallaxRangeY = 30;

    let cursorLabelX = mouseX; let cursorLabelY = mouseY;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      normMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      normMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      camera.left = window.innerWidth / -2;
      camera.right = window.innerWidth / 2;
      camera.top = window.innerHeight / 2;
      camera.bottom = window.innerHeight / -2;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // 3. Render Loop Map Sync
    let appRafId;
    const renderApp = () => {
      // 3.A: Parallax the background typography
      const targetPanX = -(normMouseX * parallaxRangeX);
      const targetPanY = -(normMouseY * parallaxRangeY);

      currentPanX += (targetPanX - currentPanX) * 0.05;
      currentPanY += (targetPanY - currentPanY) * 0.05;

      if(centerTitleRef.current) {
        centerTitleRef.current.style.transform = `translate(calc(-50% - ${currentPanX * 0.5}px), calc(-50% - ${currentPanY * 0.5}px))`;
      }

      // 3.B: Lerp Smooth Following Cursor Label
      if(cursorLabelRef.current) {
        // Interpolate current label position smoothly towards raw mouse position
        cursorLabelX += (mouseX - cursorLabelX) * 0.15;
        cursorLabelY += (mouseY - cursorLabelY) * 0.15;
        
        // Push it slightly downside-right of actual mouse tip
        cursorLabelRef.current.style.left = `${cursorLabelX + 15}px`;
        cursorLabelRef.current.style.top = `${cursorLabelY + 15}px`;
      }

      // 3.C: Update WebGL Meshes
      meshes.forEach(obj => {
        obj.dom.style.transform = `translate(${currentPanX}px, ${currentPanY}px)`;
        
        const bounds = obj.dom.getBoundingClientRect();
        
        // Frustum Culling Manual: Sembunyikan dan skip rendering jika gambar WebGL berada penuh diluar layar
        if (bounds.top > window.innerHeight || bounds.bottom < 0) {
            obj.mesh.visible = false;
        } else {
            obj.mesh.visible = true;
            
            obj.mesh.customScaleData.current += (obj.mesh.customScaleData.target - obj.mesh.customScaleData.current) * 0.1;
            const currentScale = obj.mesh.customScaleData.current;

            obj.mesh.scale.set(bounds.width * currentScale, bounds.height * currentScale, 1);
            obj.mesh.position.x = bounds.left + bounds.width / 2 - window.innerWidth / 2;
            obj.mesh.position.y = -(bounds.top + bounds.height / 2 - window.innerHeight / 2);
        }

        const isHovered = obj.dom.getAttribute('data-hover') === 'true';
        const uniforms = obj.mesh.material.uniforms;
        
        // Transisi Dipercepat (Dari pelan 0.12, ditingkatkan menjadi responsivitas tinggi 0.28)
        if (isHovered) {
          uniforms.uHoverState.value += (1.0 - uniforms.uHoverState.value) * 0.28; 
        } else {
          uniforms.uHoverState.value += (0.0 - uniforms.uHoverState.value) * 0.28;
        }
      });

      renderer.render(scene, camera);
      appRafId = requestAnimationFrame(renderApp);
    };
    
    appRafId = requestAnimationFrame(renderApp);

    // 4. Memory Cleanup on Unmount
    return () => {
       cancelAnimationFrame(lenisRafId);
       cancelAnimationFrame(appRafId);
       lenis.destroy();
       window.removeEventListener('mousemove', onMouseMove);
       window.removeEventListener('resize', onResize);
       
       hitboxElements.forEach(item => {
         if(item._cleanup) item._cleanup();
       });

       meshes.forEach(obj => {
         scene.remove(obj.mesh);
         obj.mesh.geometry.dispose();
         obj.mesh.material.dispose();
       });
       if(renderer) renderer.dispose();
    };

  }, []);

  const imgUrls1 = [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80'
  ];

  const descriptions1 = [
    'Residensial Skandinavia',
    'Interior Kamar Tidur',
    'Fasad Eksterior Tropis',
    'Pantry Marmer & Kayu',
    'Ruang Keluarga Modern',
    'Ruang Tamu Estetik',
    'Detail Material Kayu'
  ];

  const imgUrls2 = [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1502005097973-15618baad226?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80'
  ];

  const descriptions2 = [
    'Kamar Utama Mewah',
    'Kamar Mandi Minimalis',
    'Tata Ruang Natural',
    'Kitchen Set Anti-Gores',
    'Lobi Apartemen Eksklusif',
    'Arsitektur Villa Modern',
    'Kabinet Custom HPL'
  ];

  const positions = [
    // Menggunakan aspectRatio agar kotak tidak penyok/pincang saat layar disempitkan
    { top: '6%', left: '32%', width: '38%', aspectRatio: '16 / 10' }, 
    { top: '10%', left: '5%', width: '11%', aspectRatio: '3 / 4' },
    { top: '0', right: '4%', width: '12%', aspectRatio: '4 / 3' },
    { top: '30%', right: '4%', width: '16%', aspectRatio: '2 / 3' },
    { bottom: '10%', right: '18%', width: '18%', aspectRatio: '4 / 5' },
    { bottom: '-5%', left: '5%', width: '24%', aspectRatio: '16 / 9' },
    { top: '50%', left: '14%', width: '12%', aspectRatio: '2 / 3' }
  ];

  return (
    <section className="relative w-full text-black">
      {/* 1. FIXED BACKGROUND LAYER & WEBGL OVERLAY (Zero-Double-Translation Architecture) */}
      <div className="fixed inset-0 bg-[#ebebeb] z-0"></div>

      <div className="fixed inset-0 z-[1] pointer-events-none">
         {/* Background Typography - Simple, Minimalist, Mungil, Tersentralisasi */}
         <div 
           ref={centerTitleRef}
           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl md:text-5xl lg:text-7xl font-sans font-medium tracking-tight text-black/90 will-change-transform whitespace-nowrap"
         >
           Berkah Jaya.
         </div>
      </div>

      {/* WebGL Rendering Platform FIXED TO VIEWPORT */}
      <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[10]" 
      />

      {/* NEW: FLOATING CUSTOM CURSOR LABEL */}
      <div 
        ref={cursorLabelRef}
        className="fixed top-0 left-0 z-[50] pointer-events-none opacity-0 bg-black/80 text-white font-sans text-xs tracking-widest uppercase px-3 py-1.5 rounded-full whitespace-nowrap will-change-transform transition-opacity duration-300"
      >
        Project Description
      </div>

      {/* 2. SCROLLING HITBOX FOREGROUND LAYER */}
      <div 
        ref={scrollContentRef}
        className="relative w-full z-[20] pointer-events-auto"
      >
        {/* Loop Rendering 4 Tumpukan Section dengan Tata Letak Berulang */}
        {[
          {urls: imgUrls1, descs: descriptions1}, 
          {urls: imgUrls2, descs: descriptions2}, 
          {urls: imgUrls1, descs: descriptions1}, 
          {urls: imgUrls2, descs: descriptions2}
        ].map(({urls, descs}, sectionIndex) => (
          <div key={sectionIndex} className="relative w-full h-[100vh] md:h-[110vh]">
            {urls.map((url, i) => (
              <div 
                key={i}
                className="img-hitbox absolute bg-transparent cursor-pointer will-change-transform"
                style={positions[i]}
                // Attribute Data SRC & DESC untuk dibaca oleh Hook / DOM
                data-src={url}
                data-desc={descs[i]}
              ></div>
            ))}
          </div>
        ))}
        {/* Jarak bernapas putih di dasar WebGL Canvas sblm next section agar smooth */}
        <div className="w-full h-[20vh]"></div>
      </div>
    </section>
  );
}
