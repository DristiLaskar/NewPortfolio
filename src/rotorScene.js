// Orthographic projection of the end rings, shaft and skewed bars of a cage rotor.
// The illustration explains the class labels. Geometry is not test-rig data.
import { Matrix4, Vector3, Euler } from 'three'

export function createRotor() {
  const rotation = new Matrix4().makeRotationFromEuler(new Euler(0, -0.52, 0.22, 'ZXY'))
  const v = new Vector3()
  const vertex = ([x, y, z]) => {
    v.set(x, y, z).applyMatrix4(rotation)
    return [230 + v.x, 109 - v.y, v.z]
  }
  return (angle, damage) => {
    const polygons = []
    const surface = (points, fill) => {
      const verts = points.map(vertex)
      const depth = 0
      const path =
        'M' +
        verts
          .map((p) =>
            p
              .slice(0, 2)
              .map((n) => n.toFixed(1))
              .join(','),
          )
          .join('L') +
        'Z'
      polygons.push({ path, depth, fill })
    }
    const radial = (x, r, a) => [x, r * Math.sin(a), r * Math.cos(a)]
    const ring = (x, r) => Array.from({ length: 48 }, (_, i) => radial(x, r, (Math.PI * i) / 24))
    function cylinder(x, end, r, color) {
      const start = polygons.length
      const left = ring(x, r),
        right = ring(end, r)
      surface(left, color)
      for (let i = 0; i < 48; i++) {
        const j = (i + 1) % 48
        surface([left[i], left[j], right[j], right[i]], i < 12 ? '#ffe1ae' : color)
      }
      surface(right, color)
      // Keep each end cap in front of its own shell, and the shaft between the bars.
      for (let k = start; k < polygons.length; k++) {
        polygons[k].depth = (x + end) / 4 + (k - start) * 0.005
      }
    }
    cylinder(-190, -121, 13, '#e2c0a2')
    cylinder(-121, -106, 67, '#cf926b')
    cylinder(-106, 106, 13, '#e2c0a2')
    const bad = new Set([1, 15, 3, 13].slice(0, damage))
    for (let i = 0; i < 16; i++) {
      const theta = (i * Math.PI) / 8 + angle
      const bar = (start, end, fill) => {
        const at = (x, w) => radial(x, 62, theta + w + x * 0.0009)
        surface([at(start, -0.102), at(end, -0.102), at(end, 0.102), at(start, 0.102)], fill)
      }
      const first = polygons.length
      if (bad.has(i)) {
        const x = ((i % 5) - 2) * 18
        bar(-106, x - 8, '#ff4e1b')
        bar(x + 8, 106, '#ff4e1b')
      } else bar(-106, 106, '#f6b963')
      for (let k = first; k < polygons.length; k++) polygons[k].depth = Math.cos(theta) * 40 + 0.5
    }
    cylinder(106, 121, 67, '#cf926b')
    cylinder(121, 190, 13, '#e2c0a2')
    return polygons.sort((a, b) => a.depth - b.depth)
  }
}
