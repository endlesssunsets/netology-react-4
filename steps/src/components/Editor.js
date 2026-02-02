import EditorInput from "./EditorInput";

export default function Editor({ history, editorMode, editEntryIndex, setHistory }) {
    function submitHandler(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const date = formData.get("date");
        const km = parseFloat(formData.get("km"));
        let hist = history.slice();
        if(editorMode == "create") {
            if(hist.find((value) => value[0] == date) != undefined) {
                const index = hist.findIndex((value) => value[0] == date);
                hist[index] = [date, hist[index][1] + km];
            } else {
                hist.push([date, km]);
            }
        } else {
            const index = hist.findIndex((value) => value[0] == date);
            hist[index] = [date, km];
        }

        setHistory(hist.sort((a, b) => ((new Date(b[0])) - (new Date(a[0])))));
    }

    return (
        <form className="editor" onSubmit={submitHandler}>
            <EditorInput
                name="date"
                type="date"
                label="Дата"
                defaultValue={editorMode == "edit" ? history[editEntryIndex][0] : undefined}
                disabled={editorMode == "edit"} />
            <EditorInput
                name="km"
                type="number"
                label="Пройдено км"
                defaultValue={editorMode == "edit" ? history[editEntryIndex][1] : undefined} />
            <button type="submit">ОК</button>
        </form>
    );
}