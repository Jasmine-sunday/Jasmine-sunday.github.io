(() => {
  const host = document.querySelector('.bloom-flower');
  if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const initialize = () => {
    const THREE = window.THREE;
    if (!THREE) return;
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
    const petalMaterial = new THREE.MeshStandardMaterial({
      color: 0xfffcf7,
      roughness: 0.52,
      side: THREE.DoubleSide,
      vertexColors: true
    });

    function makePetal() {
      const lengthSegments = 28;
      const widthSegments = 14;
      const positions = [];
      const colors = [];
      const indices = [];
      const base = new THREE.Color(0xffeddb);
      const ivory = new THREE.Color(0xfffefa);
      for (let i = 0; i <= lengthSegments; i += 1) {
        const u = i / lengthSegments;
        const flare = Math.pow(Math.sin(Math.PI * u), 0.58);
        const halfWidth = 0.045 + 0.37 * flare;
        for (let j = 0; j <= widthSegments; j += 1) {
          const v = (j / widthSegments) * 2 - 1;
          positions.push(
            0.18 + u * 1.42 - 0.13 * v * v * Math.pow(u, 5),
            v * halfWidth,
            0.11 + Math.sin(Math.PI * u) * 0.2 + (1 - v * v) * 0.075 - u * u * 0.08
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
    const petalCount = 5;
    for (let i = 0; i < petalCount; i += 1) {
      const petal = new THREE.Mesh(petalGeometry, petalMaterial);
      petal.rotation.z = Math.PI / 2 + (i / petalCount) * Math.PI * 2;
      petal.rotation.x = (i % 2 ? 1 : -1) * 0.018;
      petal.position.z = (i % 2 ? 0.012 : -0.012);
      flower.add(petal);
    }

    const faceRadius = 0.5;
    const faceCenterZ = 0.27;
    const faceDepth = 0.68;
    const center = new THREE.Mesh(
      new THREE.SphereGeometry(faceRadius, 48, 36),
      new THREE.MeshStandardMaterial({ color: 0xffd363, roughness: 0.48 })
    );
    center.position.set(0, 0, faceCenterZ);
    center.scale.set(1, 0.92, faceDepth);
    flower.add(center);

    const faceSurfaceZ = (x, y) => faceCenterZ + faceRadius * faceDepth * Math.sqrt(Math.max(0.08, 1 - (x * x) / (faceRadius * faceRadius) - (y * y) / ((faceRadius * 0.92) ** 2)));
    const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0x26342c, roughness: 0.62 });
    for (const x of [-0.17, 0.17]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 16), eyeMaterial);
      eye.position.set(x, 0.1, faceSurfaceZ(x, 0.1) + 0.025);
      flower.add(eye);
    }

    const smilePoints = [-0.205, -0.12, 0, 0.12, 0.205].map((x, index) => {
      const y = [-0.095, -0.165, -0.19, -0.165, -0.095][index];
      return new THREE.Vector3(x, y, faceSurfaceZ(x, y) + 0.026);
    });
    const smile = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(smilePoints), 32, 0.022, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xec7184, roughness: 0.58 })
    );
    flower.add(smile);

    const cheekMaterial = new THREE.MeshStandardMaterial({ color: 0xf39aa1, transparent: true, opacity: 0.7, roughness: 0.75 });
    for (const x of [-0.3, 0.3]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), cheekMaterial);
      cheek.scale.set(1.35, 0.72, 0.22);
      cheek.position.set(x, -0.105, faceSurfaceZ(x, -0.105) + 0.012);
      flower.add(cheek);
    }

    const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x438453, roughness: 0.7 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 1.55, 16), stemMaterial);
    stem.position.set(0.08, -1.42, -0.1);
    stem.rotation.z = -0.06;
    flower.add(stem);

    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.5, 0.46, 0.98, 0.12);
    leafShape.quadraticCurveTo(0.52, -0.27, 0, 0);
    const leafGeometry = new THREE.ShapeGeometry(leafShape, 24);
    const leaf = new THREE.Mesh(leafGeometry, new THREE.MeshStandardMaterial({ color: 0x4e9560, roughness: 0.68, side: THREE.DoubleSide }));
    leaf.position.set(0.02, -1.34, 0.025);
    leaf.rotation.z = 0.32;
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
      flower.rotation.y = Math.sin(t * 0.34) * 0.045;
      flower.rotation.x = Math.sin(t * 0.46) * 0.02;
      flower.rotation.z = Math.sin(t * 0.38) * 0.035;
      flower.position.y = Math.sin(t * 0.62) * 0.035;
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    }
    render();
    } catch (error) {
      console.warn('The 3D flower could not start; keeping the illustrated flower.', error);
      canvas.remove();
    }
  };

  if (window.THREE) initialize();
  else document.querySelector('#three-library')?.addEventListener('load', initialize, { once: true });
})();
