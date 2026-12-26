"use strict";

import "../core/index.js";

//#region File
declare global {
	export interface File {
		/**
		 * Offers the file to the user as a download under its own name.
		 */
		download(): void;
	}
}

File.prototype.download = function (): void {
	const url = URL.createObjectURL(this);
	try {
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = this.name;
		anchor.click();
	} finally {
		URL.revokeObjectURL(url);
	}
};
//#endregion
