(() => {
  const THREE = window.THREE;
  const host = document.querySelector('.bloom-flower');
  if (!THREE || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'bloom-three-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 3), 3.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.append(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0, 7.5);

    scene.add(new THREE.HemisphereLight(0xfff9ed, 0x58765d, 2.15));
    const key = new THREE.DirectionalLight(0xfff6e8, 3.2);
    key.position.set(-3.5, 4.5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc6efd2, 1.6);
    rim.position.set(4, -2, 3);
    scene.add(rim);

    const flower = new THREE.Group();
    scene.add(flower);
    const petalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfffdf5,
      roughness: 0.34,
      metalness: 0,
      clearcoat: 0.2,
      clearcoatRoughness: 0.45,
      side: THREE.DoubleSide,
      vertexColors: true
    });

    function makePetal() {
      const lengthSegments = 28;
      const widthSegments = 14;
      const positions = [];
      const colors = [];
      const indices = [];
      const base = new THREE.Color(0xffe9c8);
      const ivory = new THREE.Color(0xfffdf6);
      for (let i = 0; i <= lengthSegments; i += 1) {
        const u = i / lengthSegments;
        const flare = Math.pow(Math.sin(Math.PI * u), 0.72);
        const halfWidth = 0.075 + 0.46 * flare * (1 - 0.14 * u);
        for (let j = 0; j <= widthSegments; j += 1) {
          const v = (j / widthSegments) * 2 - 1;
          positions.push(
            0.18 + u * 1.46,
            v * halfWidth,
            0.13 + Math.sin(Math.PI * u) * 0.21 + (1 - v * v) * 0.08 - u * u * 0.1
          );
          const tint = base.clone().lerp(ivory, Math.min(1, 0.12 + u * 0.88));
          colors.push(tint.r, tint.g, tint.b);
          if (i < lengthSegments && j < widthSegments) {
            const a = i * (widthSegments + 1) + j;
            const b = a + widthSegments + 1;
            indices.push(a, b, a + 1, b, b + 1, a + 1);
          }
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      return geometry;
    }

    const petalGeometry = makePetal();
    const petalCount = 8;
    for (let i = 0; i < petalCount; i += 1) {
      const petal = new THREE.Mesh(petalGeometry, petalMaterial);
      petal.rotation.z = (i / petalCount) * Math.PI * 2;
      petal.rotation.x = (i % 2 ? 1 : -1) * 0.025;
      petal.position.z = (i % 2 ? 0.018 : -0.018);
      flower.add(petal);
    }

    const center = new THREE.Mesh(
      new THREE.SphereGeometry(0.29, 32, 24),
      new THREE.MeshPhysicalMaterial({ color: 0xf6d982, roughness: 0.52, clearcoat: 0.1 })
    );
    center.position.set(0, 0, 0.3);
    center.scale.set(1, 0.78, 0.62);
    flower.add(center);

    const stamenMaterial = new THREE.MeshStandardMaterial({ color: 0xeabf62, roughness: 0.58 });
    const stamenTipMaterial = new THREE.MeshStandardMaterial({ color: 0xffdf8b, roughness: 0.48 });
    for (let i = 0; i < 19; i += 1) {
      const angle = i * 2.399;
      const radius = 0.08 + (i % 4) * 0.045;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.78;
      const height = 0.12 + (i % 3) * 0.035;
      const filament = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, height, 7), stamenMaterial);
      filament.position.set(x, y, 0.46 + height * 0.45);
      flower.add(filament);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), stamenTipMaterial);
      tip.position.set(x, y, 0.46 + height);
      flower.add(tip);
    }

    const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x437b50, roughness: 0.68 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.75, 12), stemMaterial);
    stem.position.set(0.08, -1.48, -0.12);
    stem.rotation.z = -0.06;
    flower.add(stem);

    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.5, 0.48, 1.04, 0.12);
    leafShape.quadraticCurveTo(0.5, -0.3, 0, 0);
    const leafGeometry = new THREE.ShapeGeometry(leafShape, 18);
    const leaf = new THREE.Mesh(leafGeometry, new THREE.MeshStandardMaterial({ color: 0x4e9560, roughness: 0.7, side: THREE.DoubleSide }));
    leaf.position.set(0.02, -1.35, 0.02);
    leaf.rotation.z = 0.38;
    flower.add(leaf);

    function resize() {
      const width = host.clientWidth || 250;
      const height = host.clientHeight || 250;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    host.classList.add('has-webgl');
    const clock = new THREE.Clock();
    function render() {
      const t = clock.getElapsedTime();
      flower.rotation.y = Math.sin(t * 0.34) * 0.16;
      flower.rotation.x = Math.sin(t * 0.46) * 0.035;
      flower.position.y = Math.sin(t * 0.62) * 0.035;
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    }
    render();
  } catch (error) {
    console.warn('The 3D flower could not start; keeping the illustrated flower.', error);
    canvas.remove();
  }
})();
