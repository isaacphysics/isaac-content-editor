import {siteSpecific} from "./site";

export const LocalServer = "http://localhost:8080";

export const StagingServer = siteSpecific(
    "https://staging.isaacscience.org",
    "https://staging.adacomputerscience.org"
);

export const LiveServer = siteSpecific(
    "https://isaacscience.org",
    "https://adacomputerscience.org",
);

// Staging only allow CORS from the deployed editor, so when running locally we go
// through the Vite dev-server proxy instead (see server.proxy in config/vite.config.ts).
const isLocalDev = document.location.hostname === "localhost";

function makeFetcher(server: string) {
    const remoteBase = isLocalDev ? `/proxy/${new URL(server).host}` : server;
    return async function apiFetcher(path: string, options?: RequestInit) {
        const fullPath = server.includes("localhost") ? `${server}/isaac-api/api/${path}` : `${remoteBase}/api/any/api/${path}`;

        const fullOptions: RequestInit = {
            ...options,
            mode: "cors",
        };
        const result = await fetch(fullPath, fullOptions);
        if (result.ok) {
            return result.json();
        } else {
            throw await result.json();
        }
    };
}

export const localFetcher = makeFetcher(LocalServer);
export const stagingFetcher = makeFetcher(StagingServer);
export const liveFetcher = makeFetcher(LiveServer);
