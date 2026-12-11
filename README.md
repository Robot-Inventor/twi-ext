# twi-ext

Unofficial utility to develop browser extensions for Twitter / X.

This package provides a simple API to interact with the X web interface. It allows you to listen to events such as new posts being added to the timeline, and provides access to the React props of the posts or user profiles.

It is used to develop [Shadowban Scanner](https://github.com/Robot-Inventor/shadowban-scanner/), a browser extension that helps you detect shadowbans on X, and other extensions.

> [!IMPORTANT]
> This utility works only within page scripts. Running it within a content script may result in an error.

> [!WARNING]
> This package is under development and some features are not yet implemented.

## Installation

```bash
npm install twi-ext
```

## Usage

```typescript
import { Timeline, Tweet } from "twi-ext";

const onNewTweet = (tweet: Tweet): void => {
    // Get the tweet element.
    const tweetElement = tweet.element;
    // Read data from either X web client.
    const data = tweet.data;
    if (data.client === "xweb") {
        // New client
        console.log(data.props.possibly_sensitive);
    } else {
        // Legacy client
        console.log(data.props.possibly_sensitive, data.props.possibly_sensitive_editable);
    }
};

const timeline = new Timeline();
timeline.onNewTweet((tweet) => {
    // Do something when a new tweet is added to the timeline.
    onNewTweet(tweet);
});
```

See the [documentation](./docs/README.md) for more information.

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

## Development

```bash
bun install
```

### Build

To build the project and generate the documentation:

```bash
bun run build
```

### Format

To format the code:

```bash
bun run format
```

### Lint

To lint the code:

```bash
bun run lint
```

### Pull Requests

This repository uses [Changesets](https://github.com/changesets/changesets) to manage versioning and releases. When creating a pull request, please run the Changesets CLI and commit the changeset file.

```bash
bunx changeset
```
