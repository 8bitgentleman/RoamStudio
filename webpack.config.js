const ThemeDiscoveryPlugin = require('./scripts/theme-discovery-plugin');
const CSSInlinePlugin = require('./build/css-inline-plugin');

module.exports = {
  entry: "./src/index.ts",
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: "raw-loader",
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  externals: {
    react: "React",
    "chrono-node": "ChronoNode",
  },
  externalsType: "window",
  output: {
    filename: "extension.js",
    path: __dirname,
    library: {
      type: "module",
    },
  },
  experiments: {
    outputModule: true,
  },
  mode: "production",
  // turns off warning about file size
  performance: {
    hints: false,
  },
  plugins: [
    new ThemeDiscoveryPlugin({
      verbose: process.env.NODE_ENV === 'development'
    }),
    // Temporarily disabled CSS inline plugin to implement proper CSS imports
    // new CSSInlinePlugin({
    //   minifyCSS: true
    // })
  ],
};
