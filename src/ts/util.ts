import { asyncQuerySelector, asyncQuerySelectorAll } from "async-query";
import { TWEETDECK_DOMAINS } from "./constants.js";
import { getWebClient } from "./internal/webClient.js";

const colorSchemes = ["light", "dark"] as const;
type KnownColorScheme = (typeof colorSchemes)[number];
type ColorScheme = KnownColorScheme | "unknown";

const isKnownColorScheme = (value: string | undefined): value is KnownColorScheme =>
    colorSchemes.some((scheme) => scheme === value);

/**
 * Get the current color scheme of the page.
 * @returns The color scheme of the page. The possible values are "light", "dark", and "unknown".
 */
const getColorScheme = (): ColorScheme => {
    const dataTheme = document.documentElement.dataset["theme"];
    if (isKnownColorScheme(dataTheme)) {
        return dataTheme;
    }

    const background = document.body.style.backgroundColor;
    switch (background) {
        case "rgb(255, 255, 255)":
            return "light";

        case "rgb(0, 0, 0)":
            return "dark";

        default:
            return "unknown";
    }
};

/**
 * Observe changes in the color scheme of the page and call the specified callback function when it changes.
 * @param callback Callback function to call when the color scheme changes.
 */
const onColorSchemeChange = (callback: (colorScheme: ColorScheme) => void): void => {
    let previousColorScheme = getColorScheme();

    const observer = new MutationObserver(() => {
        const colorScheme = getColorScheme();
        if (colorScheme === previousColorScheme) return;

        previousColorScheme = colorScheme;
        callback(colorScheme);
    });

    observer.observe(document.documentElement, { attributeFilter: ["data-theme"], attributes: true });
    observer.observe(document.body, { attributeFilter: ["style"], attributes: true });
};

/**
 * Check if the specified element is a text area.
 * @param element Element to check.
 * @returns True if the element is a text area, otherwise false.
 */
const isTextArea = (element: Element): element is HTMLTextAreaElement => element.tagName === "TEXTAREA";

/**
 * Get the text box element from the specified marker element.
 * @param marker Marker element of the text box.
 * @returns The text box element. If the text box element is not found, it returns null.
 */
const getTextBoxFromMarker = (marker: HTMLElement): HTMLElement | HTMLTextAreaElement | null =>
    isTextArea(marker) ? marker : marker.parentElement;

/**
 * Enter the specified text to the tweet composer.
 * @param text Text to tweet.
 * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
 */
const enterTweetText = async (text: string, timeoutMs: number): Promise<void> => {
    const isTweetDeck = TWEETDECK_DOMAINS.has(location.hostname);
    const selector = isTweetDeck
        ? "[role='dialog'] [data-text='true'], [role='dialog'] textarea[data-testid='tweetTextarea_0']"
        : "[role='dialog'] [data-text='true'], textarea[data-testid='tweetTextarea_0']";

    const textBoxMarkers = [...(await asyncQuerySelectorAll<HTMLElement>(selector, document, timeoutMs))] as const;
    if (!textBoxMarkers[0]) throw new Error("[twi-ext] Failed to get text box marker of tweet");

    // Clear existing text.
    for (let i = 0; i < textBoxMarkers.length; i++) {
        const textBoxMarker = textBoxMarkers[i];
        // oxlint-disable-next-line no-magic-numbers
        if (i !== 0 && textBoxMarker) {
            const textBox = getTextBoxFromMarker(textBoxMarker);
            if (textBox) {
                textBox.remove();
            }
        }
    }

    const textBox = getTextBoxFromMarker(textBoxMarkers[0]);
    if (!textBox) throw new Error("[twi-ext] Failed to get text box of tweet");

    textBox.innerHTML = text;
    textBox.dispatchEvent(new Event("input", { bubbles: true }));
};

/**
 * Enter the specified text into an open xweb post composer.
 * @param text Text to post.
 * @param timeoutMs Timeout in milliseconds.
 */
const enterXwebTweetText = async (text: string, timeoutMs: number): Promise<void> => {
    const textBox = await asyncQuerySelector<HTMLTextAreaElement>(
        '[data-slot="xds-modal-body"] textarea',
        document,
        timeoutMs
    );

    if (!textBox) throw new Error("[twi-ext] Failed to get text box of post");

    textBox.value = text;
    textBox.dispatchEvent(new Event("input", { bubbles: true }));
};

/**
 * Open the tweet composer in a new tab with the specified text.
 * @param text Text to tweet.
 */
const openTweetComposerInNewTab = (text: string): void => {
    open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
};

/**
 * Compose a new tweet with the specified text.
 * If the function fails to compose a tweet within the specified timeout, it opens a new tab with the tweet text and URL.
 * @param text Text to tweet.
 * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
 * @param shouldOpenInNewTab Whether to open the tweet composer in a new tab immediately.
 */
// oxlint-disable-next-line no-magic-numbers
const composeNewTweet = async (text: string, timeoutMs = 1000, shouldOpenInNewTab = false): Promise<void> => {
    if (shouldOpenInNewTab) {
        openTweetComposerInNewTab(text);

        return;
    }

    const isXweb = getWebClient() === "xweb";
    const keyboardEvent = isXweb
        ? new KeyboardEvent("keydown", {
              bubbles: true,
              cancelable: true,
              code: "KeyN",
              key: "n"
          })
        : new KeyboardEvent("keypress", {
              bubbles: true,
              // rweb and TweetDeck handle this shortcut through the deprecated legacy fields.
              // oxlint-disable-next-line typescript/no-deprecated
              keyCode: 78,
              // oxlint-disable-next-line typescript/no-deprecated
              which: 78
          });

    document.dispatchEvent(keyboardEvent);

    try {
        const enterText = isXweb ? enterXwebTweetText : enterTweetText;
        await enterText(text, timeoutMs);
    } catch {
        openTweetComposerInNewTab(text);
    }
};

export {
    type ColorScheme,
    getColorScheme,
    onColorSchemeChange,
    enterTweetText,
    enterXwebTweetText,
    openTweetComposerInNewTab,
    composeNewTweet
};
