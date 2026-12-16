[**twi-ext v2.0.0**](../README.md)

***

[twi-ext](../README.md) / Timeline

# Class: Timeline

Defined in: [ts/timeline.ts:21](https://github.com/Robot-Inventor/twi-ext/blob/a925bea248521b15c4e82033d46af34878ff5339/src/ts/timeline.ts#L21)

A class that observes the timeline and calls a callback when a new tweet is added.

## Constructors

### Constructor

> **new Timeline**(`options?`): `Timeline`

Defined in: [ts/timeline.ts:43](https://github.com/Robot-Inventor/twi-ext/blob/a925bea248521b15c4e82033d46af34878ff5339/src/ts/timeline.ts#L43)

A class that observes the timeline and calls a callback when a new tweet is added.

#### Parameters

##### options?

`Partial`\<[`TimelineOptions`](../interfaces/TimelineOptions.md)\>

Options for the timeline observer.

#### Returns

`Timeline`

## Methods

### onNewProfile()

> **onNewProfile**(`callback`): `void`

Defined in: [ts/timeline.ts:131](https://github.com/Robot-Inventor/twi-ext/blob/a925bea248521b15c4e82033d46af34878ff5339/src/ts/timeline.ts#L131)

Set a callback that is called when a new profile is added.

#### Parameters

##### callback

(`profile`) => `void`

A callback that is called when a new profile is added.

#### Returns

`void`

***

### onNewTweet()

> **onNewTweet**(`callback`): `void`

Defined in: [ts/timeline.ts:118](https://github.com/Robot-Inventor/twi-ext/blob/a925bea248521b15c4e82033d46af34878ff5339/src/ts/timeline.ts#L118)

Set a callback that is called when a new tweet is added.

#### Parameters

##### callback

(`tweet`) => `void`

A callback that is called when a new tweet is added.

#### Returns

`void`
