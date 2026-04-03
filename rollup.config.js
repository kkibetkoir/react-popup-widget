import babel from "@rollup/plugin-babel";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import terser from "@rollup/plugin-terser";
import postcss from "rollup-plugin-postcss";

export default {
  input: "src/index.js",
  output: [
    {
      file: "dist/index.js",
      format: "cjs",
      exports: "named",
      sourcemap: true,
    },
    {
      file: "dist/index.esm.js",
      format: "esm",
      exports: "named",
      sourcemap: true,
    },
  ],
  external: ["react", "react-dom", "@paypal/react-paypal-js"],
  plugins: [
    postcss({
      extract: true,
      minimize: true,
      sourceMap: true,
    }),
    resolve({
      extensions: [".js", ".jsx", ".json"],
      preferBuiltins: true,
    }),
    commonjs({
      include: /node_modules/,
      extensions: [".js", ".jsx"],
    }),
    babel({
      babelHelpers: "bundled",
      exclude: "node_modules/**",
      extensions: [".js", ".jsx"],
      presets: [
        ["@babel/preset-env", { modules: false }],
        ["@babel/preset-react", { runtime: "automatic" }],
      ],
    }),
    terser(),
  ],
};
