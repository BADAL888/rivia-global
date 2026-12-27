import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/gsap';

interface HeroBreezeVisualProps {
  src: string;
  alt: string;
  className?: string;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2(a_position.x * 0.5 + 0.5, 1.0 - (a_position.y * 0.5 + 0.5));
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform vec2 u_imageSize;
  uniform float u_time;
  varying vec2 v_uv;

  vec2 getCoverUv(vec2 screenUv, vec2 res, vec2 imgSize) {
    float screenAspect = res.x / max(res.y, 1.0);
    float imgAspect = imgSize.x / max(imgSize.y, 1.0);
    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);

    if (screenAspect > imgAspect) {
      scale.y = imgAspect / screenAspect;
      offset.y = (1.0 - scale.y) * 0.5;
    } else {
      scale.x = screenAspect / imgAspect;
      // Anchor slightly toward the right lotus composition on narrower viewports
      offset.x = (1.0 - scale.x) * 0.72;
    }
    return screenUv * scale + offset;
  }

  void main() {
    vec2 baseUv = getCoverUv(v_uv, u_resolution, u_imageSize);
    vec4 baseSample = texture2D(u_texture, clamp(baseUv, 0.0, 1.0));

    // Keep left warm-ivory typography region stationary and anchor bottom stems
    float rightZone = smoothstep(0.50, 0.62, baseUv.x);
    float heightMask = smoothstep(0.98, 0.25, baseUv.y);

    // Exclude the small framed inset bud rectangle so its border remains rigid
    float insetX = smoothstep(0.39, 0.41, baseUv.x) * (1.0 - smoothstep(0.55, 0.57, baseUv.x));
    float insetY = smoothstep(0.66, 0.68, baseUv.y) * (1.0 - smoothstep(0.93, 0.95, baseUv.y));
    float insetMask = 1.0 - (insetX * insetY);

    // Color-weighted botanical mask: isolate purple/magenta lotus petals & green foliage
    // while holding warm ivory paper and the terracotta square backdrop steady
    float r = baseSample.r;
    float g = baseSample.g;
    float b = baseSample.b;

    float petalScore = smoothstep(0.03, 0.14, (r - g)) * smoothstep(0.01, 0.12, (b - g * 0.9));
    float foliageScore = smoothstep(0.015, 0.09, (g - r)) * smoothstep(0.01, 0.08, (g - b * 0.95));
    float terracottaMask = 1.0 - smoothstep(0.08, 0.22, max(0.0, (r - b)) * step(g, 0.42) * step(0.45, r));

    float botanicalMask = clamp(max(petalScore, foliageScore), 0.0, 1.0) * terracottaMask;
    float swayStrength = rightZone * heightMask * botanicalMask * insetMask;

    // Gentle multi-harmonic slow air breeze
    float waveA = sin(u_time * 0.95 + baseUv.y * 5.2 + baseUv.x * 3.1);
    float waveB = cos(u_time * 0.62 + baseUv.y * 8.4 - baseUv.x * 2.4);
    float dx = (waveA * 0.65 + waveB * 0.35) * 0.0052 * swayStrength;
    float dy = sin(u_time * 0.78 + baseUv.x * 6.0) * 0.0022 * swayStrength;

    vec2 displacedUv = clamp(baseUv + vec2(dx, dy), 0.001, 0.999);
    gl_FragColor = texture2D(u_texture, displacedUv);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroBreezeVisual({ src, alt, className = '' }: HeroBreezeVisualProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) {
      setFallbackActive(true);
      return;
    }

    let disposed = false;
    let rafId = 0;

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      if (mediaQuery?.matches) {
        disposed = true;
        window.cancelAnimationFrame(rafId);
        setFallbackActive(true);
        setWebglReady(false);
      }
    };
    mediaQuery?.addEventListener?.('change', handleMotionChange);

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      return () => {
        mediaQuery?.removeEventListener?.('change', handleMotionChange);
      };
    }

    let gl: WebGLRenderingContext | null = null;
    try {
      gl =
        canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' }) ??
        (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    if (!gl) {
      setFallbackActive(true);
      return () => {
        mediaQuery?.removeEventListener?.('change', handleMotionChange);
      };
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return () => {
        mediaQuery?.removeEventListener?.('change', handleMotionChange);
      };
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return () => {
        mediaQuery?.removeEventListener?.('change', handleMotionChange);
      };
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return () => {
        mediaQuery?.removeEventListener?.('change', handleMotionChange);
      };
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const imageSizeLoc = gl.getUniformLocation(program, 'u_imageSize');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const textureLoc = gl.getUniformLocation(program, 'u_texture');

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imageLoaded = false;
    let imgWidth = 1280;
    let imgHeight = 720;

    const resizeCanvas = () => {
      if (!container || !canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(container.clientWidth * dpr));
      const height = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    resizeObserver?.observe(container);
    resizeCanvas();

    const startMs = performance.now();

    const renderFrame = (now: number) => {
      if (disposed || !gl || !imageLoaded) {
        return;
      }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(positionLoc);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(textureLoc, 0);
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform2f(imageSizeLoc, imgWidth, imgHeight);
      gl.uniform1f(timeLoc, (now - startMs) * 0.001);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      window.cancelAnimationFrame(rafId);
      setWebglReady(false);
      setFallbackActive(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      if (disposed || !gl) return;
      imgWidth = image.naturalWidth || 1280;
      imgHeight = image.naturalHeight || 720;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      imageLoaded = true;
      resizeCanvas();
      setWebglReady(true);
      rafId = window.requestAnimationFrame(renderFrame);
    };
    image.onerror = () => {
      setWebglReady(false);
      setFallbackActive(true);
    };
    image.src = src;

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      if (gl) {
        gl.deleteTexture(texture);
        gl.deleteBuffer(positionBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
      }
      mediaQuery?.removeEventListener?.('change', handleMotionChange);
    };
  }, [src]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-ivory ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-[72%_center]"
        loading="eager"
        decoding="async"
      />
      {!fallbackActive && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
