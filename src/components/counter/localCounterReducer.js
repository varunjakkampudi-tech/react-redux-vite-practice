// Unlike Context and Redux, this counter only belongs to the component instance.
export function localCounterReducer(count, action) {
    switch (action.type) {
        case "increment":
            return count + 1;
        case "decrement":
            return count - 1;
        default:
            return count;
    }
}
