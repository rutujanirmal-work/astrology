// Paints the Moon and planets as lit globes. One hidden WebGL canvas does the
// work and the result is copied into ordinary canvases, so there is no
// animation loop: something is drawn only when it changes.
import moonMap from '../../../assets/moon-map.webp'

export const MAX = 720

const VERTEX = `#version 300 es
in vec2 a; out vec2 v;
void main() { v = a; gl_Position = vec4(a, 0., 1.); }`

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D map;
uniform float phase, radius, px;
uniform int kind;
uniform vec3 tint;

void main() {
  vec2 p = v / radius;
  float r = length(p);
  float disc = clamp((1. - r) / px + .5, 0., 1.);
  vec2 q = r > .995 ? p * .995 / r : p;
  vec3 globe = vec3(q, sqrt(1. - dot(q, q)));
  vec3 t = texture(map, vec2(q.x, -q.y) * .5 + .5).rgb;
  vec3 n = normalize(vec3(t.rg * 2. - 1., globe.z));
  vec3 colour = vec3(0.);
  float alpha = disc;

  if (kind == 0) {
    // Moon, lit from the real Sun angle; the dark side keeps a little earthshine
    vec3 sun = vec3(sin(phase), 0., -cos(phase));
    float mu = max(dot(n, sun), 0.) * smoothstep(-.02, .16, dot(globe, sun));
    float lit = mu / (mu + max(globe.z, .06)) * 2.;
    float glow = pow(lit * t.b, 1.12) * 1.04;
    colour = vec3(1., .945, .87) * glow + vec3(.03, .15, .18) * (.35 + .5 * t.b) * (1. - min(1., glow * 1.15));
  } else if (kind == 3) {
    // Sun: its own light, with a soft corona
    colour = mix(vec3(1., .46, .05), vec3(1., .86, .45), pow(globe.z, .7)) * (.88 + .16 * t.b);
    float glow = exp(-max(r - 1., 0.) * 7.) * .6 * smoothstep(1.5, 1.15, r);
    colour = mix(vec3(1., .55, .1), colour, disc);
    alpha = max(disc, glow);
  } else if (kind == 4) {
    // Rahu and Ketu are not bodies but the points where eclipses happen
    float around = .75 + .25 * sin(atan(p.y, p.x) * 3. + tint.b * 9.);
    float glow = exp(-abs(r - 1.) * 9.) * around * smoothstep(1.5, 1.2, r);
    colour = mix(tint, vec3(.07, .02, .10), disc * smoothstep(1., .9, r));
    alpha = max(disc, glow);
  } else {
    vec3 sun = normalize(vec3(-.55, .5, .62));
    vec3 face = kind == 1 ? n : globe;
    float light = max(dot(face, sun), 0.) * 1.12 + .07;
    float y = globe.y * .96 + globe.x * .22;
    float mark = kind == 1 ? .55 + .6 * t.b
      : kind == 2 ? .80 + .16 * sin(y * 17. + t.b * 1.3) + .08 * sin(y * 41.)
      : .92 + .10 * sin(y * 6. + t.b * 3.);
    colour = tint * mark * light;
    if (kind == 5) {
      vec2 e = vec2(p.x * .94 + p.y * .34, (p.y * .94 - p.x * .34) / .27);
      float d = length(e);
      float ring = smoothstep(1.16, 1.2, d) * smoothstep(1.5, 1.46, d) * (d > 1.32 && d < 1.35 ? .25 : .9);
      if (e.y > 0.) ring *= 1. - disc;
      colour = mix(colour * (.86 + .12 * sin(y * 15.)), vec3(.93, .82, .62) * .92, ring);
      alpha = max(disc, ring);
    }
  }
  o = vec4(clamp(colour, 0., 1.) * alpha, alpha);
}`

// kind picks the surface above; tint is the planet's own colour.
const LOOKS = {
  chandra: { kind: 0, tint: [1, 1, 1], radius: 0.985 },
  surya: { kind: 3, tint: [1, 1, 1] },
  mangal: { kind: 1, tint: [0.95, 0.42, 0.22] },
  budh: { kind: 1, tint: [0.80, 0.76, 0.72] },
  shukra: { kind: 6, tint: [1, 0.87, 0.66] },
  guru: { kind: 2, tint: [1, 0.80, 0.58] },
  shani: { kind: 5, tint: [0.95, 0.80, 0.54] },
  rahu: { kind: 4, tint: [1, 0.66, 0.24] },
  ketu: { kind: 4, tint: [1, 0.40, 0.34] },
}

let painter

async function start() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = MAX
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false })
  if (!gl) return null

  const image = new Image()
  image.src = moonMap
  await image.decode()

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)

  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  const at = Object.fromEntries(['phase', 'radius', 'px', 'kind', 'tint'].map((n) => [n, gl.getUniformLocation(program, n)]))
  return { canvas, gl, at }
}

/** Resolves when drawing is possible. */
export const painterReady = () => (painter ??= start().catch(() => null))

/** Draws a body into a 2D canvas, filling it. `phase` in degrees (Moon only). */
export async function paintBody(target, id, phase = 180) {
  const ready = await painterReady()
  const ctx = target.getContext('2d')
  const size = Math.min(target.width, MAX)
  const look = LOOKS[id]
  const radius = look.radius ?? 0.64

  if (!ready) {
    // No WebGL: a plain disc still marks the place
    ctx.clearRect(0, 0, size, size)
    ctx.fillStyle = `rgb(${look.tint.map((c) => c * 235).join(' ')})`
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, (size / 2) * radius, 0, 7)
    ctx.fill()
    return
  }

  const { canvas, gl, at } = ready
  gl.viewport(0, 0, size, size)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform1f(at.phase, (phase * Math.PI) / 180)
  gl.uniform1f(at.radius, radius)
  gl.uniform1f(at.px, 2 / size / radius)
  gl.uniform1i(at.kind, look.kind)
  gl.uniform3fv(at.tint, look.tint)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  ctx.clearRect(0, 0, target.width, target.height)
  ctx.drawImage(canvas, 0, MAX - size, size, size, 0, 0, target.width, target.height)
}
