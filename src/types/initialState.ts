import { type } from "arktype";

interface InitialState {
    settings: {
        remote: {
            settings: {
                screen_name: string;
            };
        };
    };
}

const initialStateJsonSchema = type("string.json.parse").to(
    type.declare<InitialState>().type({
        settings: {
            remote: {
                settings: {
                    // oxlint-disable-next-line eslint-core-js/camelcase
                    screen_name: "string"
                }
            }
        }
    })
);

const parseInitialStateJson = (text: string): InitialState => {
    const initialState = initialStateJsonSchema(text);
    if (initialState instanceof type.errors) throw new Error("[twi-ext] Failed to parse initial state.");

    return initialState;
};

export { type InitialState, parseInitialStateJson };
