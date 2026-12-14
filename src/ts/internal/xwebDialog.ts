const XWEB_DIALOG_SELECTOR = '[role="dialog"][data-slot="xds-modal-surface"]';

const observeXwebDialogs = (onDialog: (dialog: Element) => void): void => {
    const observer = new MutationObserver((records) => {
        const dialogs = new Set<Element>();

        for (const record of records) {
            const target = record.target instanceof Element ? record.target : record.target.parentElement;
            const ancestor = target?.closest(XWEB_DIALOG_SELECTOR);
            if (ancestor) {
                dialogs.add(ancestor);
            }

            for (const node of record.addedNodes) {
                if (node instanceof Element && node.isConnected) {
                    if (node.matches(XWEB_DIALOG_SELECTOR)) {
                        dialogs.add(node);
                    }

                    node.querySelectorAll(XWEB_DIALOG_SELECTOR).forEach((dialog) => {
                        dialogs.add(dialog);
                    });
                }
            }
        }

        for (const dialog of dialogs) {
            if (dialog.isConnected) {
                onDialog(dialog);
            }
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    document.body.querySelectorAll(XWEB_DIALOG_SELECTOR).forEach(onDialog);
};

export { XWEB_DIALOG_SELECTOR, observeXwebDialogs };
