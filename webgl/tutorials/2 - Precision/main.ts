// precision is used on line 6

const fragShaderSrc = `#version 300 es
#pragma vscode_glsllint_stage: frag

precision mediump float;

float dimmingFactor = 1.0;

uniform vec4 uColors[3];
uniform int uColorIndex;

out vec4 fragColor;

void main() {
    fragColor = uColors[uColorIndex] * dimmingFactor;
}`;

// lowp = low precision
// mediump = mediump precision
// highp = high precision

// low precision:
// good fps
// bad quality

// high precision:
// bad fps
// good quality

// definitions:
// performance = fps
// rendering = quality

// lowp / mediump:
// faster / smoother on mobile

// highp:
// slow / laggy on mobile


// if removed the declaration on line 6, youd have to individually add precision to these:
//  mediump float dimmingFactor = 1.0;
//  uniform mediump vec4 uColors[3];
//  out highp vec4 fragColor;
// these are on lines 8, 10 and 13


// mediump by default, highp by detail