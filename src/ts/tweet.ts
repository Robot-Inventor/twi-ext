import { type BasicTweetProps, isMenubarGrandparentReactProps, isMenubarReactProps } from "../types/reactProps.js";
import { asyncQuerySelector, asyncQuerySelectorAll } from "async-query";
import { enterTweetText, openTweetComposerInNewTab } from "./util.js";
import { getInitialState, getReactProps } from "./internal/utility.js";
import type { TweetData } from "../types/data.js";
import { getWebClient } from "./internal/webClient.js";
import { readXwebTweet } from "./internal/xweb.js";

interface TweetMetadata {
    isFocalMode: boolean;
    isPostedByCurrentUser: boolean;
}

/**
 * Represents a tweet.
 */
class Tweet {
    private readonly tweetElement: HTMLElement;

    /**
     * Represents a tweet.
     * @param tweet The tweet element.
     */
    public constructor(tweet: HTMLElement) {
        this.tweetElement = tweet;
    }

    /**
     * Get the menu bar of the tweet.
     * @returns Menu bar of the tweet.
     */
    private getMenuBar(): HTMLElement {
        const menuBar = this.tweetElement.querySelector<HTMLElement>("div[role='group'][id]");
        if (!menuBar) throw new Error("[twi-ext] Failed to get menu bar of tweet");

        return menuBar;
    }

    /**
     * Get the tweet element.
     * @returns The tweet element.
     */
    public get element(): HTMLElement {
        return this.tweetElement;
    }

    /**
     * Get the React props of the tweet element.
     * @returns The React props of the tweet element.
     */
    public get props(): BasicTweetProps {
        const props = getReactProps(this.getMenuBar());
        if (!isMenubarReactProps(props)) throw new Error("[twi-ext] Failed to get React props of tweet");

        return props.children[1].props.retweetWithCommentLink.state.quotedStatus;
    }

    /**
     * Read the tweet data using the web client that rendered it.
     * @returns Tweet data tagged with the web client.
     */
    public get data(): TweetData {
        if (getWebClient() === "xweb") {
            const data = readXwebTweet(this.tweetElement);
            if (!data) throw new Error("[twi-ext] Failed to get xweb tweet data");

            return data;
        }

        return {
            client: "rweb",
            props: this.props
        };
    }

    /**
     * Get metadata of the tweet.
     * @returns Metadata of the tweet.
     */
    public get metadata(): TweetMetadata {
        const tweetAuthorScreenName = this.props.user.screen_name;

        const grandparentOfMenuBar = this.getMenuBar().parentElement?.parentElement;
        if (!grandparentOfMenuBar) throw new Error("[twi-ext] Failed to get grandparent of menu bar of tweet");

        const grandparentProps = getReactProps(grandparentOfMenuBar);
        if (!isMenubarGrandparentReactProps(grandparentProps)) {
            throw new Error(
                "[twi-ext] Failed to determine whether it is in focal mode. There may have been a change in X's specifications."
            );
        }

        const loggedInUserScreenName = getInitialState().settings.remote.settings.screen_name;
        const isFocalMode = grandparentProps.children[0].props.isFocalTweet;

        const result: TweetMetadata = {
            isFocalMode,
            isPostedByCurrentUser: tweetAuthorScreenName === loggedInUserScreenName
        } as const;

        return result;
    }

    /**
     * Click the retweet button of the specified tweet.
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
     */
    private async clickRetweetButton(timeoutMs: number): Promise<void> {
        const retweetButton = await asyncQuerySelector<HTMLElement>(
            "[data-testid='unretweet'], [data-testid='retweet']",
            this.tweetElement,
            timeoutMs
        );

        if (!retweetButton) throw new Error("[twi-ext] Failed to get retweet button of tweet");

        retweetButton.click();
    }

    /**
     * Click the quote button.
     * **This method should be called after {@link clickRetweetButton}.**
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
     */
    private static async clickQuoteButton(timeoutMs: number): Promise<void> {
        const quoteButton = await asyncQuerySelector<HTMLElement>(
            [
                // PC
                "[data-testid='Dropdown'] [href='/compose/post']",
                // Mobile
                "[data-testid='sheetDialog'] [href='/compose/post']"
            ].join(","),
            document,
            timeoutMs
        );

        if (!quoteButton) throw new Error("[twi-ext] Failed to get quote button of tweet");

        quoteButton.click();
    }

    /**
     * Click the repost button of the specified post on the new UI.
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
     */
    private async clickXwebRepostButton(timeoutMs: number): Promise<void> {
        const repostButton = await asyncQuerySelector<HTMLElement>(
            ".x-engagement-button[aria-haspopup]",
            this.tweetElement,
            timeoutMs
        );

        if (!repostButton) throw new Error("[twi-ext] Failed to get repost button of post");

        repostButton.click();
    }

    /**
     * Click the quote button of the specified post on the new UI.
     * **This method should be called after {@link clickXwebRepostButton}.**
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
     */
    private static async clickXwebQuoteButton(timeoutMs: number): Promise<void> {
        const menuItems = await asyncQuerySelectorAll<HTMLElement>(
            '[data-slot="xds-menu-content"] [data-slot="xds-menu-item"]',
            document,
            timeoutMs
        );

        const [, quoteButton] = menuItems;
        if (!quoteButton) throw new Error("[twi-ext] Failed to get quote button of post");

        quoteButton.click();
    }

    /**
     * Enter the specified text to the post composer on the new UI.
     * **This method should be called after {@link clickXwebQuoteButton}.**
     * @param text Text to post.
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it throws an error.
     */
    private static async enterXwebTweetText(text: string, timeoutMs: number): Promise<void> {
        const textBox = await asyncQuerySelector<HTMLTextAreaElement>(
            '[data-slot="xds-modal-body"] textarea',
            document,
            timeoutMs
        );

        if (!textBox) throw new Error("[twi-ext] Failed to get text box of post");

        textBox.value = text;
        textBox.dispatchEvent(new Event("input", { bubbles: true }));
    }

    /**
     * Quote the specified post on the new UI.
     * @param text Text to post.
     * @param timeoutMs Timeout in milliseconds. After the specified time has elapsed, it moves to fallback mode.
     * @param shouldOpenInNewTab Whether to open the compose screen in a new tab immediately.
     */
    private async quoteXwebTweet(text: string, timeoutMs: number, shouldOpenInNewTab: boolean): Promise<void> {
        const openComposeScreenInNewTab = (): void => {
            const data = readXwebTweet(this.tweetElement);
            if (!data) throw new Error("[twi-ext] Failed to get the quoted post ID");

            const search = {
                // oxlint-disable-next-line eslint-core-js/camelcase
                quote_tweet_id: data.props.id,
                text
            } as const;

            open(`https://x.com/compose/post?${new URLSearchParams(search)}`, "_blank", "noopener");
        };

        if (shouldOpenInNewTab) {
            openComposeScreenInNewTab();

            return;
        }

        try {
            await this.clickXwebRepostButton(timeoutMs);
            await Tweet.clickXwebQuoteButton(timeoutMs);
            await Tweet.enterXwebTweetText(text, timeoutMs);
        } catch {
            openComposeScreenInNewTab();
        }
    }

    /**
     * Quote specified tweet with specified text.
     * This function opens the compose screen and inputs text.
     * It does not click the submit button.
     *
     * If quoting fails, it opens the compose screen in a new tab so the user can finish the quote.
     * @param text Text to tweet.
     * @param timeoutMs
     * Timeout in milliseconds. After the specified time has elapsed, it moves to fallback mode.
     * @param shouldOpenInNewTab Whether to open the tweet composer in a new tab immediately.
     * @returns A promise that resolves after preparing the composer or requesting a new tab.
     */
    // oxlint-disable-next-line no-magic-numbers
    public async quoteTweet(text: string, timeoutMs = 1000, shouldOpenInNewTab = false): Promise<void> {
        if (getWebClient() === "xweb") {
            return this.quoteXwebTweet(text, timeoutMs, shouldOpenInNewTab);
        }

        const sourceTweetPermalink = this.props.permalink;
        const tweetTextWithSourceLink = `${text}\nhttps://x.com${sourceTweetPermalink}`;

        if (shouldOpenInNewTab) {
            openTweetComposerInNewTab(tweetTextWithSourceLink);

            return;
        }

        try {
            await this.clickRetweetButton(timeoutMs);
            await Tweet.clickQuoteButton(timeoutMs);

            await enterTweetText(text, timeoutMs);
        } catch {
            openTweetComposerInNewTab(tweetTextWithSourceLink);
        }
    }
}

export { type TweetMetadata, Tweet };
