/**
 * Progressive-enhancement light-dismiss helper for native <dialog closedby="any">
 * where HTMLDialogElement.prototype.closedBy is not yet supported (e.g. Safari).
 * Checks pointerdown and pointerup outside the dialog box so text-selection drags
 * ending on the backdrop do not dismiss the dialog.
 */
export function attachDialogLightDismissFallback(dialog: HTMLDialogElement): () => void {
  if ('closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  let pressedOutside = false;

  const isOutside = (event: PointerEvent): boolean => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const onPointerDown = (event: PointerEvent) => {
    pressedOutside = isOutside(event);
  };

  const onPointerUp = (event: PointerEvent) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  };

  dialog.addEventListener('pointerdown', onPointerDown);
  dialog.addEventListener('pointerup', onPointerUp);

  return () => {
    dialog.removeEventListener('pointerdown', onPointerDown);
    dialog.removeEventListener('pointerup', onPointerUp);
  };
}
