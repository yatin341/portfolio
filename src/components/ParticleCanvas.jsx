import React, { useEffect, useRef } from 'react';
import {
  generateOrbitingIconParticles,
  generatePortraitParticles,
} from './particleSampler';

const VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aColor;
layout(location = 2) in float aAlpha;
layout(location = 3) in float aSize;
layout(location = 4) in float aPhase;
layout(location = 5) in vec4 aIconData; // xyz = orbit center, w = iconIndex (-1 for portrait)

uniform float uTime;
uniform float uDpr;
uniform vec2 uResolution;
uniform vec2 uMouseNdc;     // -1..1
uniform float uMouseActive; // 0..1
uniform vec2 uTilt;         // smooth tilt X, Y
uniform float uScroll;      // 0..1 scroll progress

out vec3 vColor;
out float vAlpha;
out float vHover;
out float vAngle;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec3 pos = aPosition;
  float isIcon = step(0.0, aIconData.w);

  // Portrait vs orbiting 3D icon motion
  if (isIcon > 0.5) {
    float idx = aIconData.w;
    float spinY = uTime * (0.35 + mod(idx, 3.0) * 0.12) + idx * 1.1;
    float spinX = sin(uTime * 0.45 + idx) * 0.25;
    pos.xz = rot2(spinY) * pos.xz;
    pos.yz = rot2(spinX) * pos.yz;

    vec3 center = aIconData.xyz;
    center.y += sin(uTime * 0.85 + idx * 1.4) * 0.025;
    center.x += cos(uTime * 0.65 + idx * 0.9) * 0.015;

    // Push icons radially outward during scroll zoom
    float spread = 1.0 + uScroll * 2.8;
    pos = pos + vec3(center.x * spread, center.y * spread, center.z);
  } else {
    // Subtle organic shimmer on portrait particles
    pos.x += sin(uTime * 0.9 + aPhase) * 0.0022;
    pos.y += cos(uTime * 0.8 + aPhase * 1.3) * 0.0022;
    pos.z += sin(uTime * 0.7 + aPhase * 0.7) * 0.003;
  }

  // Subtle 3D mouse parallax tilt
  pos.xz = rot2(uTilt.x * 0.18) * pos.xz;
  pos.yz = rot2(uTilt.y * 0.12) * pos.yz;

  // Deep, silky exponential zoom-in straight into the center particles (1.0x -> 4.45x)
  float zoomEase = pow(smoothstep(0.0, 0.88, uScroll), 1.35);
  float zoom = mix(1.0, 4.45, zoomEase);
  // Subtle centering toward eyes/bridge of nose during zoom
  float yShift = mix(-0.01, -0.075, smoothstep(0.0, 0.80, uScroll));

  vec3 viewPos = pos;
  viewPos.xy *= zoom;
  viewPos.y += yShift * zoom;

  // Slightly larger heroic portrait scale matching the video framing
  float aspect = uResolution.x / max(1.0, uResolution.y);
  float baseScale = aspect >= 1.0 ? 2.22 : 1.38;

  // Perspective projection
  float camDist = 2.65;
  float depth = max(0.35, camDist - viewPos.z * 0.75);
  float persp = 1.85 / depth;

  vec2 ndc;
  ndc.x = (viewPos.x * persp * baseScale) / aspect;
  ndc.y = viewPos.y * persp * baseScale;

  // Mouse interactive chromatic RGB dispersion & luminous lens flare
  vec2 aspectVec = vec2(aspect, 1.0);
  vec2 delta = (ndc - uMouseNdc) * aspectVec;
  float dist = length(delta);
  float hoverRadius = 0.21;
  float hover = (1.0 - smoothstep(0.0, hoverRadius, dist)) * uMouseActive * (1.0 - smoothstep(0.25, 0.6, uScroll));

  vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0, 1.0);
  vec2 swirl = vec2(-dir.y, dir.x);
  // Real per-particle RGB optical channel split around cursor + gentle wave scatter
  float channel = mod(float(gl_VertexID), 3.0);
  float splitAmt = (channel - 1.0) * hover * 0.011;
  float ripple = hover * 0.012 * sin(aPhase * 1.7 + uTime * 2.4);
  float push = hover * 0.009 * (0.3 + 0.7 * cos(aPhase));
  ndc += ((dir * (push + ripple + splitAmt)) + (swirl * hover * 0.011 * sin(aPhase + uTime * 1.5))) / aspectVec;

  gl_Position = vec4(ndc, 0.0, 1.0);

  // Micro-particles expand smoothly as the camera flies deep into the portrait
  float scrollPointGrow = mix(1.0, 2.45, zoomEase);
  float ptSize = aSize * uDpr * (0.95 + viewPos.z * 0.22) * scrollPointGrow;
  ptSize *= (1.0 + hover * 0.55);
  gl_PointSize = clamp(ptSize, 0.9, 9.5);

  // Alpha calculation: icons fade out early (00:01); portrait lingers as soft white silhouette (00:04-00:05) then fades
  float alpha = aAlpha * 1.28;
  if (isIcon > 0.5) {
    alpha *= (1.0 - smoothstep(0.04, 0.30, uScroll));
  } else {
    alpha *= (1.0 - smoothstep(0.74, 0.99, uScroll));
  }

  // Prismatic optical dispersion + pure white watermark dissolve (00:03 -> 00:05)
  vec3 prism = aColor;
  if (hover > 0.01) {
    vec3 warm = vec3(1.0, 0.68, 0.26);
    vec3 mid = vec3(1.0, 0.97, 0.92);
    vec3 cool = vec3(0.24, 0.88, 1.0);
    vec3 mag = vec3(0.95, 0.40, 1.0);

    vec3 chanCol = channel < 0.5 ? warm : (channel < 1.5 ? mid : cool);
    float rimMix = smoothstep(0.02, 0.18, dist);
    chanCol = mix(vec3(1.0, 0.96, 0.88), mix(chanCol, mag, 0.28 * (0.5 + 0.5 * sin(aPhase + uTime))), rimMix);
    prism = mix(aColor, chanCol, hover * 0.95);
  }

  // Particles turn crisp luminous white as background sweeps grey -> off-white
  float dissolveWhite = smoothstep(0.42, 0.72, uScroll);
  prism = mix(prism, vec3(1.0, 1.0, 1.0), dissolveWhite);

  vColor = prism + vec3(0.38, 0.32, 0.42) * pow(hover, 1.35);
  vAlpha = clamp(alpha * (1.0 + hover * 1.25), 0.0, 1.0);
  vHover = hover;
  vAngle = atan(delta.y, delta.x);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vColor;
in float vAlpha;
in float vHover;
in float vAngle;

out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float d = length(c);
  if (d > 0.5) discard;

  // Crisp glowing stipple dot with soft anti-aliased edge
  float core = smoothstep(0.5, 0.04, d);
  float hot = smoothstep(0.32, 0.0, d) * vHover * 0.5;
  vec3 col = vColor + vec3(hot);

  fragColor = vec4(col, vAlpha * core);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${info}`);
  }
  return shader;
}

export default function ParticleCanvas({ scrollProgress = 0, onReady }) {
  const canvasRef = useRef(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    let animationId = 0;
    let disposed = false;

    const program = gl.createProgram();
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    const uniforms = {
      uTime: gl.getUniformLocation(program, 'uTime'),
      uDpr: gl.getUniformLocation(program, 'uDpr'),
      uResolution: gl.getUniformLocation(program, 'uResolution'),
      uMouseNdc: gl.getUniformLocation(program, 'uMouseNdc'),
      uMouseActive: gl.getUniformLocation(program, 'uMouseActive'),
      uTilt: gl.getUniformLocation(program, 'uTilt'),
      uScroll: gl.getUniformLocation(program, 'uScroll'),
    };

    const mouse = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      targetActive: 0,
      active: 0,
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = 1 - ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2;
      mouse.targetX = nx;
      mouse.targetY = ny;
      mouse.targetActive = 1;
    };

    const handlePointerLeave = () => {
      mouse.targetActive = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let vao = null;
    let vbo = null;
    let vertexCount = 0;

    Promise.all([
      generatePortraitParticles('/portrait.jpg'),
      Promise.resolve(generateOrbitingIconParticles()),
    ]).then(([portraitPts, iconPts]) => {
      if (disposed) return;

      const allPts = portraitPts.concat(iconPts);
      vertexCount = allPts.length;

      // 13 floats per particle: pos(3), color(3), alpha(1), size(1), phase(1), iconData(4)
      const strideFloats = 13;
      const buffer = new Float32Array(vertexCount * strideFloats);

      for (let i = 0; i < vertexCount; i++) {
        const p = allPts[i];
        const o = i * strideFloats;
        buffer[o] = p.x;
        buffer[o + 1] = p.y;
        buffer[o + 2] = p.z;
        buffer[o + 3] = p.r;
        buffer[o + 4] = p.g;
        buffer[o + 5] = p.b;
        buffer[o + 6] = p.alpha;
        buffer[o + 7] = p.size;
        buffer[o + 8] = p.phase;
        buffer[o + 9] = p.cx ?? 0;
        buffer[o + 10] = p.cy ?? 0;
        buffer[o + 11] = p.cz ?? 0;
        buffer[o + 12] = p.iconIndex;
      }

      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.STATIC_DRAW);

      const byteStride = strideFloats * 4;
      const enableAttr = (loc, size, offsetFloats) => {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, byteStride, offsetFloats * 4);
      };

      enableAttr(0, 3, 0);  // aPosition
      enableAttr(1, 3, 3);  // aColor
      enableAttr(2, 1, 6);  // aAlpha
      enableAttr(3, 1, 7);  // aSize
      enableAttr(4, 1, 8);  // aPhase
      enableAttr(5, 4, 9);  // aIconData

      gl.bindVertexArray(null);

      if (onReady) onReady(vertexCount);

      const startTime = performance.now();
      let smoothScroll = scrollRef.current;

      const render = (now) => {
        if (disposed) return;

        const t = (now - startTime) * 0.001;
        mouse.x += (mouse.targetX - mouse.x) * 0.12;
        mouse.y += (mouse.targetY - mouse.y) * 0.12;
        mouse.active += (mouse.targetActive - mouse.active) * 0.08;
        smoothScroll += (scrollRef.current - smoothScroll) * 0.14;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(program);
        gl.bindVertexArray(vao);

        gl.uniform1f(uniforms.uTime, t);
        gl.uniform1f(uniforms.uDpr, dpr);
        gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uMouseNdc, mouse.x, mouse.y);
        gl.uniform1f(uniforms.uMouseActive, mouse.active);
        gl.uniform2f(uniforms.uTilt, mouse.x * 0.85, mouse.y * 0.85);
        gl.uniform1f(uniforms.uScroll, smoothScroll);

        gl.drawArrays(gl.POINTS, 0, vertexCount);
        animationId = requestAnimationFrame(render);
      };

      animationId = requestAnimationFrame(render);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
      if (vbo) gl.deleteBuffer(vbo);
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [onReady]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  );
}
