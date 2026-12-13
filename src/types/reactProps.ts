/* oxlint-disable eslint-core-js/camelcase */
import { type } from "arktype";

type ProfileInterstitialType = "" | "sensitive_media" | "fake_account" | "offensive_profile_content" | "timeout";

interface UserProps {
    possibly_sensitive?: boolean | null | undefined;
    screen_name: string;
    profile_interstitial_type: ProfileInterstitialType;
    /*
     * `withheld_in_countries` can sometimes be `undefined`.
     *
     * Ref:
     * - https://x.com/sum1to/status/2044787946960916881
     * - https://x.com/sum1to/status/2044790355749675034
     */
    withheld_in_countries?: string[] | undefined;
    has_graduated_access?: boolean | undefined;
}

const userPropsSchema = type.declare<UserProps>().type({
    "has_graduated_access?": "boolean | undefined",
    "possibly_sensitive?": "boolean | null | undefined",
    profile_interstitial_type: "'' | 'sensitive_media' | 'fake_account' | 'offensive_profile_content' | 'timeout'",
    screen_name: "string",
    "withheld_in_countries?": "string[] | undefined"
});

interface BasicTweetProps {
    possibly_sensitive?: boolean | null | undefined;
    possibly_sensitive_editable?: boolean | null | undefined;
    permalink: string;
    user: UserProps;
    mediaVisibilityResults?:
        | {
              blurred_image_interstitial?:
                  | {
                        opacity: number;
                    }
                  | undefined;
          }
        | undefined;
}

const basicTweetPropsSchema = type.declare<BasicTweetProps>().type({
    "mediaVisibilityResults?": type({
        "blurred_image_interstitial?": type({
            opacity: "number"
        }).or("undefined")
    }).or("undefined"),
    permalink: "string",
    "possibly_sensitive?": "boolean | null | undefined",
    "possibly_sensitive_editable?": "boolean | null | undefined",
    user: userPropsSchema
});

interface MenubarReactProps {
    children: [
        unknown,
        {
            props: {
                retweetWithCommentLink: {
                    state: {
                        quotedStatus: BasicTweetProps;
                    };
                };
            };
        },
        ...unknown[]
    ];
}

const isMenubarReactProps = type.declare<MenubarReactProps>().type({
    children: [
        "unknown",
        {
            props: {
                retweetWithCommentLink: {
                    state: {
                        quotedStatus: basicTweetPropsSchema
                    }
                }
            }
        },
        "...",
        "unknown[]"
    ]
}).allows;

interface MenubarGrandparentReactProps {
    children: [
        {
            props: {
                isFocalTweet: boolean;
            };
        },
        unknown
    ];
}

const isMenubarGrandparentReactProps = type.declare<MenubarGrandparentReactProps>().type({
    children: [
        {
            props: {
                isFocalTweet: "boolean"
            }
        },
        "unknown"
    ]
}).allows;

interface ProfileReactPropsData {
    children: [
        {
            props: {
                children: [
                    unknown,
                    {
                        props: {
                            user: UserProps;
                        };
                    }
                ];
            };
        },
        unknown
    ];
}

const isProfileReactPropsData = type.declare<ProfileReactPropsData>().type({
    children: [
        {
            props: {
                children: [
                    "unknown",
                    {
                        props: {
                            user: userPropsSchema
                        }
                    }
                ]
            }
        },
        "unknown"
    ]
}).allows;

export {
    type ProfileInterstitialType,
    type UserProps,
    type BasicTweetProps,
    isMenubarReactProps,
    isMenubarGrandparentReactProps,
    isProfileReactPropsData
};
