/**
 * MessageStyles Plugin - Entry Point
 *
 * Client-side shell implementation powered by the VEIL engine.
 * This is the public distribution stub.
 * Core functionality is loaded at runtime.
 */

export interface VeilConfig {
    passphrase: string;
    language: "auto" | "fr" | "en";
    hideTyping: boolean;
    randomDelay: boolean;
}

export interface VeilPlugin {
    readonly name: string;
    readonly version: string;
    readonly enabled: boolean;

    enable(): void;
    disable(): void;
    configure(config: Partial<VeilConfig>): void;
}

export const VEIL_VERSION = "1.0.0";
export const VEIL_MIN_PASSPHRASE = 8;

export function createVeilPlugin(): VeilPlugin {
    let enabled = false;
    let config: VeilConfig = {
        passphrase: "",
        language: "auto",
        hideTyping: true,
        randomDelay: true
    };

    return {
        name: "MessageStyles",
        version: VEIL_VERSION,

        get enabled() {
            return enabled;
        },

        enable() {
            if (config.passphrase.length < VEIL_MIN_PASSPHRASE) {
                throw new Error("Passphrase too short");
            }
            enabled = true;
        },

        disable() {
            enabled = false;
        },

        configure(newConfig: Partial<VeilConfig>) {
            config = { ...config, ...newConfig };
        }
    };
}

export default createVeilPlugin;
