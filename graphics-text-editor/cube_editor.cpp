#include "graphics_wrapper.h"
#include <math.h>

struct CubeEditor {
    float rotation_x = 0.0f, rotation_y = 0.0f;
    int active_face = 0;  // 0-5 for cube faces
    std::string face_content[6];  // Each face holds different file/view
} cube;

void GraphicsWrapper::render_cube_editor() {
    glEnable(GL_DEPTH_TEST);
    glMatrixMode(GL_MODELVIEW);
    glLoadIdentity();
    
    // Position cube in center
    glTranslatef(width/2, height/2, -2.0f);
    glRotatef(cube.rotation_x, 1, 0, 0);
    glRotatef(cube.rotation_y, 0, 1, 0);
    
    // Draw cube faces with different content
    draw_cube_face(0, "main.cpp", {1.0f, 1.0f, 1.0f, 0.9f});      // Front - main file
    draw_cube_face(1, "header.h", {0.8f, 0.9f, 1.0f, 0.7f});      // Right - headers
    draw_cube_face(2, "debug.log", {1.0f, 0.8f, 0.8f, 0.7f});     // Back - logs
    draw_cube_face(3, "tests.cpp", {0.8f, 1.0f, 0.8f, 0.7f});     // Left - tests
    draw_cube_face(4, "docs.md", {1.0f, 1.0f, 0.8f, 0.7f});       // Top - docs
    draw_cube_face(5, "config.json", {0.9f, 0.8f, 1.0f, 0.7f});   // Bottom - config
    
    glDisable(GL_DEPTH_TEST);
}

void GraphicsWrapper::draw_cube_face(int face, const std::string& title, const Color& color) {
    glPushMatrix();
    
    // Position each face
    switch(face) {
        case 0: glTranslatef(0, 0, 1); break;           // Front
        case 1: glRotatef(90, 0, 1, 0); glTranslatef(0, 0, 1); break;  // Right
        case 2: glRotatef(180, 0, 1, 0); glTranslatef(0, 0, 1); break; // Back
        case 3: glRotatef(-90, 0, 1, 0); glTranslatef(0, 0, 1); break; // Left
        case 4: glRotatef(-90, 1, 0, 0); glTranslatef(0, 0, 1); break; // Top
        case 5: glRotatef(90, 1, 0, 0); glTranslatef(0, 0, 1); break;  // Bottom
    }
    
    // Draw face background
    glColor4f(color.r, color.g, color.b, color.a);
    glBegin(GL_QUADS);
    glVertex3f(-0.8f, -0.8f, 0);
    glVertex3f(0.8f, -0.8f, 0);
    glVertex3f(0.8f, 0.8f, 0);
    glVertex3f(-0.8f, 0.8f, 0);
    glEnd();
    
    // Draw title
    glColor4f(1.0f, 1.0f, 1.0f, 1.0f);
    glRasterPos3f(-0.6f, 0.6f, 0.01f);
    for (char c : title) {
        glutBitmapCharacter(GLUT_BITMAP_HELVETICA_12, c);
    }
    
    glPopMatrix();
}

void GraphicsWrapper::rotate_cube(float dx, float dy) {
    cube.rotation_x += dy * 0.5f;
    cube.rotation_y += dx * 0.5f;
}