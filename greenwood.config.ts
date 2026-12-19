import type { VercelAdapterOptions } from '@greenwood/plugin-adapter-vercel';
import type { Config } from '@greenwood/cli';
import { greenwoodPluginAdapterVercel } from '@greenwood/plugin-adapter-vercel';
import { greenwoodPluginCssModules } from '@greenwood/plugin-css-modules';
import { greenwoodPluginImportText } from '@greenwood/plugin-import-text';
import { customExternalSourcePlugin } from "./external-content-source-plugin.ts";

const port: number = 8181;
const options: VercelAdapterOptions = {
  runtime: "nodejs24.x"
};

const config: Config = {
  devServer: {
    port
  },
  port,
  prerender: true,
  staticExport: true,
  plugins: [
    greenwoodPluginAdapterVercel(options),
    greenwoodPluginCssModules(),
    greenwoodPluginImportText(),
    customExternalSourcePlugin()
  ]
}

export default config;