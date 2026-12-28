// The shared data files use colours made for a light background. These are
// their partners for the dark graph panels.
const ON_DARK = {
    '#1f3a2d': '#eef0e2', '#9a5522': '#e6b07c', '#4a7350': '#a5d6a0', '#4f6b82': '#9dc3e0',
    '#8f4f42': '#e0a3bd', '#7d6526': '#dcc472', '#6f6a58': '#c4bfa8', '#a3271b': '#f59a87',
    '#66752f': '#bccd76', '#3f6f7c': '#8ccbd6', '#7d5569': '#d6a5bf', '#3d7566': '#8fd3bf',
    '#6b5b80': '#bfaedb', '#6e4a3c': '#c9a08c',
};
export const onDark = (color) => {
    if (!ON_DARK[color]) throw new Error(`Add a dark-panel partner for ${color} to src/data/colors.js`);
    return ON_DARK[color];
};
