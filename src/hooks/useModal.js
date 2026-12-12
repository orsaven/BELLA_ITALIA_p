import { useEffect, useEffectEvent, useRef } from 'react';

const openDialogs = [];
let restoreScroll;

function focusableElements(dialog) {
  return [...dialog.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter(
    (element) => element.tabIndex >= 0 && !element.matches(':disabled')
      && !element.closest('[inert]') && element.getClientRects().length > 0
      && getComputedStyle(element).visibility === 'visible',
  );
}

export default function useModal(isOpen, onClose) {
  const ref = useRef(null);
  const close = useEffectEvent(onClose);

  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return undefined;

    const trigger = document.activeElement;
    if (openDialogs.length === 0) {
      const { body, documentElement } = document;
      const pageOverflow = documentElement.style.overflow;
      const bodyOverflow = body.style.overflow;
      documentElement.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      restoreScroll = () => {
        documentElement.style.overflow = pageOverflow;
        body.style.overflow = bodyOverflow;
      };
    }
    openDialogs.push(dialog);
    (focusableElements(dialog)[0] ?? dialog).focus({ preventScroll: true });

    function handleKeyDown(event) {
      if (event.defaultPrevented || openDialogs.at(-1) !== dialog) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab') return;

      const controls = focusableElements(dialog);
      const activeIndex = controls.indexOf(document.activeElement);
      const boundary = event.shiftKey ? 0 : controls.length - 1;
      if (activeIndex !== -1 && activeIndex !== boundary) return;

      event.preventDefault();
      const next = event.shiftKey ? controls.at(-1) : controls[0];
      (next ?? dialog).focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      const wasTop = openDialogs.at(-1) === dialog;
      openDialogs.splice(openDialogs.indexOf(dialog), 1);
      document.removeEventListener('keydown', handleKeyDown);

      const nextDialog = openDialogs.at(-1);
      if (!nextDialog) {
        restoreScroll();
        restoreScroll = undefined;
      }
      if (!wasTop) return;

      if (trigger instanceof HTMLElement && trigger.isConnected && trigger.getClientRects().length > 0
          && (!nextDialog || nextDialog.contains(trigger))) {
        trigger.focus({ preventScroll: true });
      } else if (nextDialog) {
        (focusableElements(nextDialog)[0] ?? nextDialog).focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return ref;
}
