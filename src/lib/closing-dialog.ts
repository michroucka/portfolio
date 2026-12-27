// The dialog plays its closing transition (styled by [data-closing]) while it is still open and
// only then closes. Safari cannot keep a closed dialog on the screen for a transition (it does
// not support "overlay").
export function setUpClosingTransition(dialog: HTMLDialogElement): () => void {
	const close = async (): Promise<void> => {
		if (!dialog.open || "closing" in dialog.dataset) return;
		dialog.dataset.closing = "";
		await Promise.allSettled(
			dialog
				.getAnimations({ subtree: true })
				.map((animation) => animation.finished),
		);
		dialog.close();
	};

	// Esc would close the dialog at once.
	dialog.addEventListener("cancel", (event) => {
		event.preventDefault();
		void close();
	});

	dialog.addEventListener("close", () => {
		delete dialog.dataset.closing;
	});

	return () => void close();
}
