import logoDarkTheme from "../../brand/logo/mr-horizontal-negative.svg?raw";
import logoLightTheme from "../../brand/logo/mr-horizontal-positive.svg?raw";
import { toLogoSymbol } from "./logo-svg";

export const logoSymbols = [
	{ id: "logo-light", class: "hidden light:block", source: logoLightTheme },
	{ id: "logo-dark", class: "block light:hidden", source: logoDarkTheme },
].map(({ source, ...logo }) => ({ ...logo, ...toLogoSymbol(source, logo.id) }));
