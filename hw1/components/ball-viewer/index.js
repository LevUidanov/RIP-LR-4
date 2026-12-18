import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const ballUrl = new URL('../../models/spartak-ball.glb', import.meta.url);

function disposeModel(object) {
    object.traverse((part) => {
        part.geometry?.dispose();
        part.material?.dispose();
    });
}

export class BallViewer {
    constructor(container) {
        this.container = container;
    }

    mount() {
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({antialias: true});
        } catch {
            this.showStatus('Для просмотра 3D-модели включите WebGL в браузере.');
            return;
        }

        this.renderer = renderer;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x28282d);
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 30);
        camera.position.set(2.4, 1.55, 3.5);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.domElement.setAttribute('aria-label', 'Интерактивная 3D-модель футбольного мяча');
        this.container.prepend(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        this.controls = controls;
        controls.enablePan = false;
        controls.minDistance = 2.4;
        controls.maxDistance = 8;
        scene.add(new THREE.HemisphereLight(0xfffaf5, 0x59484a, 2.1));
        const light = new THREE.DirectionalLight(0xffffff, 3);
        light.position.set(4, 5, 3);
        scene.add(light);

        const render = () => renderer.render(scene, camera);
        controls.addEventListener('change', render);
        this.resize = new ResizeObserver(() => {
            const {clientWidth, clientHeight} = this.container;
            if (!clientWidth || !clientHeight) return;
            renderer.setSize(clientWidth, clientHeight, false);
            camera.aspect = clientWidth / clientHeight;
            camera.updateProjectionMatrix();
            render();
        });
        this.resize.observe(this.container);

        new GLTFLoader().load(ballUrl.href, (gltf) => {
            if (!this.renderer) {
                disposeModel(gltf.scene);
                return;
            }
            this.model = gltf.scene;
            scene.add(this.model);
            this.showStatus('');
            this.container.dataset.modelLoaded = 'true';
            render();
        }, undefined, () => {
            if (this.renderer) this.showStatus('Не удалось загрузить модель мяча.');
        });

        this.container.closest('.ball-panel').querySelector('.ball-reset')
            .addEventListener('click', () => controls.reset());
    }

    showStatus(message) {
        this.container.querySelector('[role="status"]').textContent = message;
    }

    dispose() {
        this.resize?.disconnect();
        this.controls?.dispose();
        if (this.model) disposeModel(this.model);
        this.renderer?.dispose();
        this.renderer?.domElement.remove();
        this.renderer = null;
    }
}
