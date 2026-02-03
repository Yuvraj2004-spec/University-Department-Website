// Silk Shader Background - Converted from React Three Fiber to vanilla WebGL
class SilkBackground {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Container with id "${containerId}" not found`);
      return;
    }

    // Default options
    this.options = {
      speed: options.speed || 5,
      scale: options.scale || 1,
      color: options.color || '#7B7481',
      noiseIntensity: options.noiseIntensity || 1.5,
      rotation: options.rotation || 0,
      ...options
    };

    this.time = 0;
    this.canvas = null;
    this.gl = null;
    this.program = null;
    this.animationId = null;

    this.init();
  }

  hexToNormalizedRGB(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    return [r, g, b];
  }

  init() {
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.zIndex = '0';
    this.canvas.style.pointerEvents = 'none';
    
    // Make container position relative if not already
    const computedStyle = window.getComputedStyle(this.container);
    if (computedStyle.position === 'static') {
      this.container.style.position = 'relative';
    }
    
    this.container.insertBefore(this.canvas, this.container.firstChild);

    // Get WebGL context
    this.gl = this.canvas.getContext('webgl') || this.canvas.getContext('experimental-webgl');
    if (!this.gl) {
      console.error('WebGL not supported');
      return;
    }

    // Set canvas size
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Initialize shaders and start animation
    this.initShaders();
    this.animate();
  }

  initShaders() {
    const gl = this.gl;

    // Vertex shader
    const vertexShaderSource = `
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec3 vPosition;

      void main() {
        vPosition = vec3(aPosition, 0.0);
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    // Fragment shader
    const fragmentShaderSource = `
      precision mediump float;
      
      varying vec2 vUv;
      varying vec3 vPosition;

      uniform float uTime;
      uniform vec3 uColor;
      uniform float uSpeed;
      uniform float uScale;
      uniform float uRotation;
      uniform float uNoiseIntensity;

      const float e = 2.71828182845904523536;

      float noise(vec2 texCoord) {
        float G = e;
        vec2 r = (G * sin(G * texCoord));
        return fract(r.x * r.y * (1.0 + texCoord.x));
      }

      vec2 rotateUvs(vec2 uv, float angle) {
        float c = cos(angle);
        float s = sin(angle);
        mat2 rot = mat2(c, -s, s, c);
        return rot * uv;
      }

      void main() {
        float rnd = noise(gl_FragCoord.xy);
        vec2 uv = rotateUvs(vUv * uScale, uRotation);
        vec2 tex = uv * uScale;
        float tOffset = uSpeed * uTime;

        tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

        float pattern = 0.6 +
                        0.4 * sin(5.0 * (tex.x + tex.y +
                                         cos(3.0 * tex.x + 5.0 * tex.y) +
                                         0.02 * tOffset) +
                                 sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

        vec4 col = vec4(uColor, 1.0) * vec4(pattern) - rnd / 15.0 * uNoiseIntensity;
        col.a = 1.0;
        gl_FragColor = col;
      }
    `;

    // Compile shaders
    const vertexShader = this.compileShader(gl, vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = this.compileShader(gl, fragmentShaderSource, gl.FRAGMENT_SHADER);

    // Create program
    this.program = gl.createProgram();
    gl.attachShader(this.program, vertexShader);
    gl.attachShader(this.program, fragmentShader);
    gl.linkProgram(this.program);

    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(this.program));
      return;
    }

    gl.useProgram(this.program);

    // Create buffer for a full-screen quad
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(this.program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    this.uniforms = {
      uTime: gl.getUniformLocation(this.program, 'uTime'),
      uSpeed: gl.getUniformLocation(this.program, 'uSpeed'),
      uScale: gl.getUniformLocation(this.program, 'uScale'),
      uNoiseIntensity: gl.getUniformLocation(this.program, 'uNoiseIntensity'),
      uColor: gl.getUniformLocation(this.program, 'uColor'),
      uRotation: gl.getUniformLocation(this.program, 'uRotation'),
    };

    // Set initial uniform values
    const colorRGB = this.hexToNormalizedRGB(this.options.color);
    gl.uniform1f(this.uniforms.uSpeed, this.options.speed);
    gl.uniform1f(this.uniforms.uScale, this.options.scale);
    gl.uniform1f(this.uniforms.uNoiseIntensity, this.options.noiseIntensity);
    gl.uniform3f(this.uniforms.uColor, colorRGB[0], colorRGB[1], colorRGB[2]);
    gl.uniform1f(this.uniforms.uRotation, this.options.rotation);
  }

  compileShader(gl, source, type) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }

    return shader;
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.width = width + 'px';
    this.canvas.style.height = height + 'px';

    if (this.gl) {
      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  animate() {
    if (!this.gl || !this.program) return;

    const gl = this.gl;
    
    // Update time
    this.time += 0.016; // Approximate 60fps delta
    gl.uniform1f(this.uniforms.uTime, this.time);

    // Clear and draw
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  updateOptions(newOptions) {
    this.options = { ...this.options, ...newOptions };
    
    if (!this.gl || !this.uniforms) return;

    const gl = this.gl;
    
    if (newOptions.speed !== undefined) {
      gl.uniform1f(this.uniforms.uSpeed, newOptions.speed);
    }
    if (newOptions.scale !== undefined) {
      gl.uniform1f(this.uniforms.uScale, newOptions.scale);
    }
    if (newOptions.noiseIntensity !== undefined) {
      gl.uniform1f(this.uniforms.uNoiseIntensity, newOptions.noiseIntensity);
    }
    if (newOptions.color !== undefined) {
      const colorRGB = this.hexToNormalizedRGB(newOptions.color);
      gl.uniform3f(this.uniforms.uColor, colorRGB[0], colorRGB[1], colorRGB[2]);
    }
    if (newOptions.rotation !== undefined) {
      gl.uniform1f(this.uniforms.uRotation, newOptions.rotation);
    }
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
    window.removeEventListener('resize', () => this.resize());
  }
}

// Auto-initialize on sections with silk-background class
document.addEventListener('DOMContentLoaded', () => {
  const silkSections = document.querySelectorAll('.silk-background');
  
  silkSections.forEach((section, index) => {
    // Generate unique ID if not present
    if (!section.id) {
      section.id = `silk-bg-${index}`;
    }
    
    // Get data attributes for customization
    const speed = parseFloat(section.dataset.silkSpeed) || 5;
    const scale = parseFloat(section.dataset.silkScale) || 1;
    const color = section.dataset.silkColor || '#7B7481';
    const noiseIntensity = parseFloat(section.dataset.silkNoise) || 1.5;
    const rotation = parseFloat(section.dataset.silkRotation) || 0;
    
    new SilkBackground(section.id, {
      speed,
      scale,
      color,
      noiseIntensity,
      rotation
    });
  });
});

// Export for manual usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SilkBackground;
}
