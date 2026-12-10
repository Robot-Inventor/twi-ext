const XWEB_DIALOG_SELECTOR = '[role="dialog"][data-slot="xds-modal-surface"]';

const observeXwebDialogs = (options: MutationObserverInit, onDialog: (dialog: Element) => void): void => {
    const observed = new WeakSet<Element>();
    const observe = (dialog: Element): void => {
        if (!observed.has(dialog)) {
            observed.add(dialog);
            new MutationObserver(() => {
                if (dialog.isConnected) {
                    onDialog(dialog);
                }
            }).observe(dialog, options);
        }

        onDialog(dialog);
    };

    const observer = new MutationObserver((records) => {
        for (const record of records) {
            for (const node of record.addedNodes) {
                if (node instanceof Element && node.isConnected) {
                    if (node.matches(XWEB_DIALOG_SELECTOR)) {
                        observe(node);
                    }

                    node.querySelectorAll(XWEB_DIALOG_SELECTOR).forEach(observe);
                }
            }
        }
    });

    observer.observe(document.body, options);

    document.body.querySelectorAll(XWEB_DIALOG_SELECTOR).forEach(observe);
};

export { XWEB_DIALOG_SELECTOR, observeXwebDialogs };
