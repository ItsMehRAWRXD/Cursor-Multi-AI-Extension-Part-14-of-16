#version 330 core
out vec4 FragColor;
in vec2 TexCoord;
uniform sampler2D uTex;
uniform vec4 uColor;
uniform float uTime;

void main() {
    vec2 d = min(TexCoord, 1.0 - TexCoord);
    float holo = (sin(uTime * 6.28) * 0.5 + 0.5) * smoothstep(0.02, 0.0, min(d.x, d.y));
    vec4 tex = texture(uTex, TexCoord);
    FragColor = tex * uColor + vec4(0.2, 0.8, 1.0, 0.0) * holo;
}
