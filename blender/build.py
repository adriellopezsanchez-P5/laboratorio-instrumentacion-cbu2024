import bpy, math, random, sys, os
from mathutils import Vector
random.seed(7)
TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else '/home/claude/scene/room.png'
SAMPLES = int(sys.argv[sys.argv.index('--samples') + 1]) if '--samples' in sys.argv else 64
RES = sys.argv[sys.argv.index('--res') + 1] if '--res' in sys.argv else '1920x1200'
CAM = sys.argv[sys.argv.index('--cam') + 1] if '--cam' in sys.argv else 'main'

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def hexc(h, a=1):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*c, a)

MATS = {}
def mat(name, color='#888888', rough=0.5, metal=0.0, emit=None, es=0.0, alpha=1.0, img=None, img_emit=0.0, coat=0.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(color)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat: b.inputs['Coat Weight'].default_value = coat
    if emit:
        b.inputs['Emission Color'].default_value = hexc(emit); b.inputs['Emission Strength'].default_value = es
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
    if img:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(TEX, img))
        nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
        if img_emit:
            nt.links.new(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = img_emit
    MATS[name] = m; return m

def wood_floor():
    m = bpy.data.materials.new('floor'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.0, 1.0, 1)
    br = nt.nodes.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = 1.6
    br.inputs['Color1'].default_value = hexc('#9A6A43'); br.inputs['Color2'].default_value = hexc('#7A5233'); br.inputs['Mortar'].default_value = hexc('#4A3020')
    br.inputs['Mortar Size'].default_value = 0.008; br.inputs['Brick Width'].default_value = 0.9; br.inputs['Row Height'].default_value = 0.18
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 40; nz.inputs['Detail'].default_value = 6
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs['Factor'].default_value = 0.25
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], br.inputs['Vector']); nt.links.new(mp.outputs['Vector'], nz.inputs['Vector'])
    nt.links.new(br.outputs['Color'], mix.inputs['A']); nt.links.new(nz.outputs['Color'], mix.inputs['B'])
    nt.links.new(mix.outputs['Result'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.62; b.inputs['Coat Weight'].default_value = 0.0
    return m

def box(name, loc, size, m, bevel=0.015, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        bv = o.modifiers.new('bv', 'BEVEL'); bv.width = bevel; bv.segments = 2
    o.data.materials.append(m); return o

def cyl(name, loc, r, h, m, verts=32, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.data.materials.append(m)
    if bevel:
        bv = o.modifiers.new('bv', 'BEVEL'); bv.width = bevel; bv.segments = 2
    bpy.ops.object.shade_smooth(); return o

def sph(name, loc, r, m, sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=loc)
    o = bpy.context.object; o.name = name; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

def plane(name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_plane_add(location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = (size[0] / 2, size[1] / 2, 1); bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(m); return o

def torus(name, loc, R, r, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot, major_segments=64, minor_segments=12)
    o = bpy.context.object; o.name = name; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

# ---------------- materiales ----------------
M_slab = mat('slab', '#C9CFDD', 0.6)
M_slabside = mat('slabside', '#9AA3B8', 0.7)
M_wallL = mat('wallL', '#2E3550', 0.8)
M_wallR = mat('wallR', '#343C5A', 0.8)
M_cap = mat('cap', '#E6E9F2', 0.6)
M_wain = mat('wain', '#6B4630', 0.45, coat=0.2)
M_wood = mat('wood', '#7A4E30', 0.4, coat=0.3)
M_wood2 = mat('wood2', '#5C3A24', 0.45, coat=0.2)
M_metal = mat('metal', '#B9C2D6', 0.25, 0.9)
M_dark = mat('dark', '#1A1F2E', 0.4, 0.3)
M_cyan = mat('cyan', '#38BDF8', 0.2, emit='#38BDF8', es=9)
M_violet = mat('violet', '#8B5CF6', 0.2, emit='#A78BFA', es=9)
M_coral = mat('coral', '#FB7185', 0.2, emit='#FB7185', es=5)
M_amber = mat('amber', '#F59E0B', 0.2, emit='#F59E0B', es=5)
def holo_mat(name, col, strength, fac):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = hexc(col); em.inputs['Strength'].default_value = strength
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.35
    mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lw.outputs['Facing'], mx.inputs['Fac']); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs['Surface']); return m
M_holo = holo_mat('holo', '#7DD3FC', 4.0, 0.5)
M_holoV = holo_mat('holoV', '#C4B5FD', 4.0, 0.5)
M_glass = mat('glass', '#9FD3FF', 0.05, emit='#9FD3FF', es=1.4, alpha=0.75)
M_fabric = mat('fabric', '#D9614C', 0.9)
M_fabric2 = mat('fabric2', '#2F6F73', 0.95)
M_rug = mat('rug', '#2A3352', 0.95)
M_rug2 = mat('rug2', '#3B4570', 0.95)
M_paper = mat('paper', '#F4EEDC', 0.8)
M_plant = mat('plant', '#3E8E5A', 0.6)
M_plant2 = mat('plant2', '#5DB075', 0.6)
M_pot = mat('pot', '#E8E2D6', 0.5)
M_lamp = mat('lampshade', '#FFE9C2', 0.6, emit='#FFD08A', es=6)
M_bp = mat('blueprint', img='blueprint.png', img_emit=1.6, rough=0.4)
M_screen = mat('screen', img='screen.png', img_emit=2.2, rough=0.3)
M_pe = mat('poster_emo', img='poster_emo.png', rough=0.7)
M_pl = mat('poster_lid', img='poster_lid.png', rough=0.7)
M_jr = mat('journal', img='journal.png', rough=0.7)
M_floor = wood_floor()

# ---------------- estructura ----------------
L, H, T = 10.0, 4.2, 0.35  # lado, altura muros, grosor
box('slab', (L / 2, L / 2, -0.25), (L + T, L + T, 0.5), M_slabside, 0.02)
box('floor', (L / 2, L / 2, 0.005), (L, L, 0.02), M_floor, 0)
# muro izquierdo (x=0)
box('wallL', (-T / 2, L / 2, H / 2), (T, L + T, H), M_wallL, 0.01)
box('capL', (-T / 2, L / 2, H + 0.02), (T + 0.02, L + T + 0.02, 0.04), M_cap, 0.005)
box('wainL', (0.03, L / 2, 0.6), (0.06, L, 1.2), M_wain, 0.01)
box('railL', (0.06, L / 2, 1.22), (0.1, L, 0.06), M_wood2, 0.01)
# muro derecho (y=L) con ventana
wx0, wx1, wz0, wz1 = 6.2, 8.6, 1.3, 3.5
def wallR(name, x0, x1, z0, z1):
    box(name, ((x0 + x1) / 2, L + T / 2, (z0 + z1) / 2), (x1 - x0, T, z1 - z0), M_wallR, 0.01)
wallR('wR1', -T, wx0, 0, H); wallR('wR2', wx1, L, 0, H); wallR('wR3', wx0, wx1, 0, wz0); wallR('wR4', wx0, wx1, wz1, H)
box('capR', ((L - T) / 2, L + T / 2, H + 0.02), (L + T + 0.02, T + 0.02, 0.04), M_cap, 0.005)
box('wainR1', (wx0 / 2, L - 0.03, 0.6), (wx0, 0.06, 1.2), M_wain, 0.01)
box('wainR2', ((wx1 + L) / 2, L - 0.03, 0.6), (L - wx1, 0.06, 1.2), M_wain, 0.01)
box('railR', (L / 2, L - 0.06, 1.22), (L, 0.1, 0.06), M_wood2, 0.01)
# marco de ventana y vidrio
for nm, loc, sz in [('wf1', ((wx0 + wx1) / 2, L, wz0), (wx1 - wx0 + 0.2, T + 0.1, 0.12)), ('wf2', ((wx0 + wx1) / 2, L, wz1), (wx1 - wx0 + 0.2, T + 0.1, 0.12)),
                    ('wf3', (wx0, L, (wz0 + wz1) / 2), (0.12, T + 0.1, wz1 - wz0)), ('wf4', (wx1, L, (wz0 + wz1) / 2), (0.12, T + 0.1, wz1 - wz0)),
                    ('wf5', ((wx0 + wx1) / 2, L, (wz0 + wz1) / 2), (0.06, T + 0.06, wz1 - wz0)), ('wf6', ((wx0 + wx1) / 2, L, (wz0 + wz1) / 2), (wx1 - wx0, T + 0.06, 0.06))]:
    box(nm, loc, sz, M_cap, 0.01)
plane('glassW', ((wx0 + wx1) / 2, L + 0.02, (wz0 + wz1) / 2), (wx1 - wx0, wz1 - wz0), M_glass, rot=(math.radians(90), 0, 0))

box('ledL', (0.09, L / 2, 0.05), (0.03, L - 0.2, 0.03), M_cyan, 0)
box('ledR', (L / 2, L - 0.09, 0.05), (L - 0.2, 0.03, 0.03), M_violet, 0)
box('ledTopL', (0.04, L / 2, H - 0.25), (0.03, L - 0.2, 0.03), M_cyan, 0)
box('ledTopR', (L / 2, L - 0.04, H - 0.25), (L - 0.2, 0.03, 0.03), M_violet, 0)
# ---------------- alfombra ----------------
box('rug', (5.0, 4.6, 0.025), (4.6, 3.4, 0.03), M_rug, 0.01)
box('rug2', (5.0, 4.6, 0.03), (4.2, 3.0, 0.03), M_rug2, 0.01)

# ---------------- ESTACIÓN 01 · Bóveda (terminal holográfica) ----------------
sx, sy = 2.3, 3.9
cyl('pedestal', (sx, sy, 0.45), 0.75, 0.9, M_dark, 48, bevel=0.03)
torus('pring', (sx, sy, 0.92), 0.75, 0.035, M_cyan)
cyl('ptop', (sx, sy, 0.93), 0.62, 0.04, M_metal, 48)
cyl('beam', (sx, sy, 1.55), 0.55, 1.2, holo_mat('holoW', '#7DD3FC', 2.2, 0.5), 64)
cyl('beam2', (sx, sy, 1.55), 0.3, 1.2, M_holoV, 48)
for i in range(7):
    a = i / 7 * math.tau; r = 0.95; z = 1.35 + 0.35 * math.sin(i * 1.7)
    c = [mat('kc','#38BDF8',0.3,emit='#38BDF8',es=2.2), mat('kv','#8B5CF6',0.3,emit='#8B5CF6',es=2.2), mat('kr','#FB7185',0.3,emit='#FB7185',es=2.0), mat('ka','#F59E0B',0.3,emit='#F59E0B',es=2.0)][i % 4]
    o = box(f'card{i}', (sx + r * math.cos(a), sy + r * math.sin(a), z), (0.36, 0.02, 0.5), c, 0.01, rot=(0, math.radians(8 * math.sin(i)), a + math.pi / 2))
torus('orbit1', (sx, sy, 1.5), 0.95, 0.008, M_cyan, rot=(math.radians(12), 0, 0))
torus('orbit2', (sx, sy, 1.7), 1.15, 0.006, M_violet, rot=(math.radians(-10), math.radians(8), 0))
sph('core', (sx, sy, 1.75), 0.18, mat('corem','#A78BFA',0.2,emit='#A78BFA',es=3))

# pantalla y pósters muro izquierdo
box('screenframe', (0.06, 3.6, 2.75), (0.08, 2.9, 1.8), M_dark, 0.02)
plane('screen', (0.115, 3.6, 2.75), (2.7, 1.62), M_screen, rot=(math.radians(90), 0, math.radians(90)))
box('pf1', (0.05, 6.4, 2.75), (0.06, 1.1, 1.45), M_wood2, 0.01)
plane('poster1', (0.085, 6.4, 2.75), (0.95, 1.3), M_pe, rot=(math.radians(90), 0, math.radians(90)))
box('pf2', (0.05, 1.3, 2.75), (0.06, 1.1, 1.45), M_wood2, 0.01)
plane('poster2', (0.085, 1.3, 2.75), (0.95, 1.3), M_pl, rot=(math.radians(90), 0, math.radians(90)))
# lámpara de pared
cyl('wl1', (0.2, 5.15, 3.3), 0.05, 0.3, M_metal, rot=(0, math.radians(90), 0))
cyl('wl2', (0.38, 5.15, 3.25), 0.12, 0.18, M_lamp)

# ---------------- librero (muro derecho, izquierda de la ventana) ----------------
bx0, bx1 = 1.2, 4.6
box('shelfback', ((bx0 + bx1) / 2, L - 0.1, 1.75), (bx1 - bx0, 0.06, 3.5), M_wood2, 0.01)
for x in (bx0, bx1, (bx0 + bx1) / 2):
    box('shelfside', (x, L - 0.4, 1.75), (0.08, 0.6, 3.5), M_wood, 0.01)
for z in (0.1, 0.95, 1.8, 2.65, 3.5):
    box('shelf', ((bx0 + bx1) / 2, L - 0.4, z), (bx1 - bx0 + 0.08, 0.62, 0.06), M_wood, 0.01)
bookcols = ['#C2410C', '#1E3A8A', '#047857', '#B91C1C', '#6D28D9', '#0E7490', '#CA8A04', '#9F1239', '#334155', '#E2E8F0']
for zi, z in enumerate((0.13, 0.98, 1.83, 2.68)):
    for seg in ((bx0 + 0.06, (bx0 + bx1) / 2 - 0.06), ((bx0 + bx1) / 2 + 0.06, bx1 - 0.06)):
        x = seg[0]
        while x < seg[1] - 0.1:
            w = random.uniform(0.06, 0.12); h = random.uniform(0.5, 0.75)
            if random.random() < 0.12: x += 0.2; continue
            tilt = math.radians(random.choice([0, 0, 0, 0, 8])) if x + w < seg[1] - 0.2 else 0
            box('book', (x + w / 2, L - 0.4, z + h / 2), (w, random.uniform(0.38, 0.5), h), mat('b' + str(random.randint(0, 9)), random.choice(bookcols), 0.6), 0.005, rot=(0, tilt, 0))
            x += w + 0.005
sph('globe', ((bx0 + bx1) / 2 + 0.9, L - 0.4, 3.75), 0.22, mat('globe', '#2563EB', 0.3, emit='#38BDF8', es=0.6))
box('trophy', (bx0 + 0.5, L - 0.4, 3.72), (0.18, 0.18, 0.4), M_amber, 0.03)
# escalera del librero
box('lad1', (bx1 - 0.6, L - 0.95, 1.9), (0.06, 0.06, 3.9), M_wood, 0.01, rot=(math.radians(-12), 0, 0))
box('lad2', (bx1 - 0.1, L - 0.95, 1.9), (0.06, 0.06, 3.9), M_wood, 0.01, rot=(math.radians(-12), 0, 0))
for k in range(7):
    z = 0.4 + k * 0.5; yoff = -0.95 + (z - 1.9) * math.tan(math.radians(12)) * -1
    box('rung', (bx1 - 0.35, L + yoff, z), (0.5, 0.04, 0.04), M_wood, 0.005)

# ---------------- ESTACIÓN 02 · mesa de diseño (secuencias) ----------------
dx, dy = 6.6, 7.0
for ox, oy in ((-1.1, -0.55), (1.1, -0.55), (-1.1, 0.55), (1.1, 0.55)):
    box('dleg', (dx + ox, dy + oy, 0.45), (0.08, 0.08, 0.9), M_metal, 0.01)
box('dtop', (dx, dy, 0.93), (2.5, 1.3, 0.06), M_wood, 0.015)
board = box('board', (dx, dy - 0.05, 1.35), (2.3, 0.05, 1.3), M_dark, 0.02, rot=(math.radians(-62), 0, 0))
bp = plane('bp', (dx, dy - 0.08, 1.37), (2.15, 1.18), M_bp, rot=(math.radians(28), 0, 0))
# holograma sobre la mesa (tres bloques)
for i, c in enumerate([mat('kc','#38BDF8'), mat('kv','#8B5CF6'), mat('kr','#FB7185')]):
    box(f'holoblk{i}', (dx - 0.7 + i * 0.7, dy + 0.1, 2.35 + 0.08 * i), (0.5, 0.04, 0.32), c, 0.01, rot=(math.radians(90 - 15), 0, 0))
cyl('dbeam', (dx, dy + 0.1, 1.98), 0.035, 0.5, M_cyan, 16)
torus('dring', (dx, dy + 0.1, 2.25), 0.85, 0.01, M_cyan)
# silla
box('cseat', (dx, dy - 1.35, 0.55), (0.55, 0.55, 0.08), M_fabric2, 0.03)
box('cback', (dx, dy - 1.62, 0.95), (0.55, 0.06, 0.7), M_fabric2, 0.03)
cyl('cpole', (dx, dy - 1.35, 0.28), 0.03, 0.5, M_metal, 12)
cyl('cbase', (dx, dy - 1.35, 0.04), 0.3, 0.05, M_metal, 24)
# lámpara de escritorio
cyl('dl1', (dx + 1.0, dy + 0.4, 1.2), 0.02, 0.55, M_metal, 12, rot=(math.radians(-20), 0, 0))
cyl('dl2', (dx + 1.0, dy + 0.25, 1.48), 0.12, 0.14, M_lamp, 24, rot=(math.radians(-40), 0, 0))
# planta junto a la ventana
cyl('pot', (9.2, 9.2, 0.35), 0.32, 0.7, M_pot, 32, bevel=0.02)
for k in range(14):
    a = random.uniform(0, math.tau); r = random.uniform(0.05, 0.35); z = random.uniform(0.9, 1.9)
    sph('leaf', (9.2 + r * math.cos(a), 9.2 + r * math.sin(a), z), random.uniform(0.16, 0.26), random.choice([M_plant, M_plant2]), 2)

# ---------------- ESTACIÓN 03 · rincón de reflexión ----------------
ax, ay = 7.6, 2.6
box('rugc', (ax, ay, 0.03), (2.6, 2.2, 0.03), mat('rugc', '#E9D8B8', 0.95), 0.02)
box('aseat', (ax, ay, 0.45), (1.2, 1.1, 0.35), M_fabric, 0.08)
box('aback', (ax + 0.0, ay + 0.55, 0.95), (1.2, 0.25, 0.9), M_fabric, 0.08)
box('aarm1', (ax - 0.62, ay, 0.7), (0.22, 1.1, 0.55), M_fabric, 0.08)
box('aarm2', (ax + 0.62, ay, 0.7), (0.22, 1.1, 0.55), M_fabric, 0.08)
for ox in (-0.5, 0.5):
    for oy in (-0.45, 0.45):
        cyl('aleg', (ax + ox, ay + oy, 0.12), 0.04, 0.24, M_wood2, 12)
box('pillow', (ax + 0.1, ay + 0.3, 0.8), (0.45, 0.15, 0.4), mat('pillow', '#F5D0A9', 0.95), 0.07, rot=(math.radians(-15), 0, math.radians(8)))
# mesita, diario y taza
cyl('stable', (ax - 1.25, ay - 0.6, 0.55), 0.35, 0.05, M_wood, 32)
cyl('sleg', (ax - 1.25, ay - 0.6, 0.28), 0.04, 0.55, M_metal, 12)
box('journal', (ax - 1.25, ay - 0.6, 0.61), (0.36, 0.26, 0.06), mat('jcover', '#7C3AED', 0.5), 0.01, rot=(0, 0, math.radians(20)))
plane('jpage', (ax - 1.25, ay - 0.6, 0.645), (0.32, 0.22), M_jr, rot=(0, 0, math.radians(20)))
cyl('mug', (ax - 1.05, ay - 0.82, 0.66), 0.06, 0.13, mat('mug', '#F8FAFC', 0.4), 24)
# lámpara de piso
cyl('flpole', (ax + 1.2, ay + 0.75, 0.9), 0.025, 1.8, M_metal, 12)
cyl('flbase', (ax + 1.2, ay + 0.75, 0.03), 0.22, 0.04, M_metal, 24)
cyl('flshade', (ax + 1.2, ay + 0.75, 1.85), 0.28, 0.35, M_lamp, 32)
# burbuja holográfica de pensamiento
sph('thought', (ax, ay + 0.1, 2.25), 0.32, M_holo)
sph('thought2', (ax - 0.35, ay + 0.05, 1.8), 0.1, M_holo)
torus('heartring', (ax, ay + 0.1, 2.25), 0.42, 0.012, M_coral, rot=(math.radians(70), 0, 0))
# corazón (dos esferas + cono) dentro de la burbuja
sph('h1', (ax - 0.06, ay + 0.1, 2.29), 0.08, M_coral); sph('h2', (ax + 0.06, ay + 0.1, 2.29), 0.08, M_coral)
bpy.ops.mesh.primitive_cone_add(radius1=0.13, depth=0.18, location=(ax, ay + 0.1, 2.17), rotation=(math.radians(180), 0, 0)); o = bpy.context.object; o.data.materials.append(M_coral)

# ---------------- luces ----------------
bpy.ops.object.light_add(type='SUN', location=(8, 20, 12)); sun = bpy.context.object
sun.data.energy = 7.0; sun.data.angle = math.radians(3); sun.data.color = (1.0, 0.86, 0.68)
sun.rotation_euler = (math.radians(55), 0, math.radians(200))
bpy.ops.object.light_add(type='AREA', location=(6, 3, 7)); a = bpy.context.object; a.data.energy = 380; a.data.size = 8; a.data.color = (0.75, 0.82, 1.0)
bpy.ops.object.light_add(type='AREA', location=(14, -4, 6)); a = bpy.context.object; a.data.energy = 650; a.data.size = 6; a.data.color = (0.95, 0.9, 1.0)
a.rotation_euler = (math.radians(60), 0, math.radians(50))
bpy.ops.object.light_add(type='POINT', location=(ax + 1.2, ay + 0.75, 1.75)); p = bpy.context.object; p.data.energy = 60; p.data.color = (1, 0.78, 0.5); p.data.shadow_soft_size = 0.3
bpy.ops.object.light_add(type='POINT', location=(sx, sy, 1.7)); p = bpy.context.object; p.data.energy = 80; p.data.color = (0.35, 0.75, 1); p.data.shadow_soft_size = 0.5

w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = hexc('#141A2E'); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.35

# ---------------- cámara ----------------
bpy.ops.object.camera_add(); cam = bpy.context.object; sc.camera = cam
cam.data.type = 'ORTHO'
cams = {'main': ((5, 5, 2.1), 18.6, 0), 'a1': ((sx, sy, 1.4), 4.6, 0), 'a2': ((dx, dy, 1.4), 4.6, 0), 'a3': ((ax - 0.3, ay, 1.1), 4.6, 0)}
tgt, scale, _ = cams.get(CAM, cams['main'])
cam.data.ortho_scale = scale
cam.rotation_euler = (math.radians(58), 0, math.radians(45))
d = cam.rotation_euler.to_matrix() @ Vector((0, 0, 1))
cam.location = Vector(tgt) + d * 40
cam.data.clip_end = 200

# ---------------- tomas en perspectiva (inmersión) ----------------
PCAMS = {'pa1': ((6.0, 0.4, 1.7), (2.2, 4.3, 1.15)), 'pa2': ((7.7, 4.4, 1.75), (6.3, 8.2, 0.95)), 'pa3': ((9.7, -0.4, 1.55), (7.4, 2.9, 0.9)), 'pin': ((11.5, -1.5, 3.2), (4.5, 5.8, 1.0))}
if CAM in PCAMS:
    loc, tg = PCAMS[CAM]
    cam.data.type = 'PERSP'; cam.data.lens = float(sys.argv[sys.argv.index('--lens') + 1]) if '--lens' in sys.argv else 22
    cam.location = Vector(loc); cam.rotation_euler = (Vector(tg) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
# ---------------- modo diorama por estación ----------------
if CAM in ('a1', 'a2', 'a3'):
    cx, cy = {'a1': (sx, sy), 'a2': (dx, dy - 0.3), 'a3': (ax - 0.2, ay)}[CAM]
    R = 2.0
    keep_names = ()
    for o in list(bpy.data.objects):
        if o.type in ('LIGHT', 'CAMERA'): continue
        bc = sum((o.matrix_world @ Vector(c) for c in o.bound_box), Vector()) / 8; x, y = bc.x, bc.y
        far = math.hypot(x - cx, y - cy) > R
        structural = any(o.name.startswith(k) for k in ('slab', 'floor', 'wall', 'cap', 'wain', 'rail', 'led', 'rug', 'glass', 'wf', 'w', 'screen', 'pf', 'poster', 'shelf', 'book', 'lad', 'rung', 'globe', 'trophy', 'pot', 'leaf'))
        if far or structural:
            bpy.data.objects.remove(o, do_unlink=True)
    cyl('plat', (cx, cy, -0.18), 2.0, 0.36, mat('platm', '#1A2340', 0.5, 0.2), 96, bevel=0.03)
    cyl('plattop', (cx, cy, 0.005), 1.94, 0.02, M_floor, 96)
    torus('platring', (cx, cy, 0.0), 2.0, 0.03, {'a1': M_cyan, 'a2': M_violet, 'a3': M_coral}[CAM])
    if CAM == 'a3':
        box('rugc2', (ax, ay, 0.03), (2.2, 1.9, 0.03), mat('rugc', '#E9D8B8', 0.95), 0.02)
    cams[CAM] = ((cx, cy, 1.15), 5.6, 0)
    tgt, scale, _ = cams[CAM]
    cam.data.ortho_scale = scale
    d = cam.rotation_euler.to_matrix() @ Vector((0, 0, 1))
    cam.location = Vector(tgt) + d * 40
# ---------------- proyección de estaciones ----------------
if '--project' in sys.argv:
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update()
    rx, ry = map(int, RES.split('x')); sc.render.resolution_x = rx; sc.render.resolution_y = ry
    for nm, pt in [('a1', (sx, sy, 2.4)), ('a2', (dx, dy, 2.6)), ('a3', (ax, ay, 2.8))]:
        v = world_to_camera_view(sc, cam, Vector(pt)); print('PROJ', nm, round(v.x * 100, 1), round((1 - v.y) * 100, 1))
    sys.exit(0)
# ---------------- render ----------------
rx, ry = map(int, RES.split('x'))
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.resolution_x = rx; sc.render.resolution_y = ry; sc.render.resolution_percentage = 100
sc.render.film_transparent = CAM not in PCAMS
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
try:
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception as e:
    print('look', e)
sc.cycles.max_bounces = 6; sc.cycles.transparent_max_bounces = 8
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('DONE', OUT)
