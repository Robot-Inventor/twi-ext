import { defineConfig } from "tsdown";
import { precompile } from "@ark/aot/unplugin";

const entry = {
    "ts/index": "src/ts/index.ts"
} as const;

export default defineConfig([
    {
        deps: {
            alwaysBundle: ["arktype"]
        },
        dts: false,
        entry,
        platform: "browser",
        plugins: [
            precompile.rolldown({
                config: false,
                creationChecks: "none",
                errors: "none",
                freeze: false,
                preset: "smallest",
                prune: true
            })
        ]
    },
    {
        clean: false,
        deps: {
            neverBundle: ["arktype"]
        },
        dts: {
            dtsOnly: true
        },
        entry,
        platform: "browser"
    }
]);
