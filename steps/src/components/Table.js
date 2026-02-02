export default function Table({ history, setHistory, setEditorMode, setEditEntryIndex }) {
    function getEntryIndex(target) {
        const tr = target.parentNode.parentNode;
        const dateInRussianFormat = tr.querySelectorAll("td")[0].innerText.split(".");
        const date = dateInRussianFormat[2] + "-" + dateInRussianFormat[1] + "-" + dateInRussianFormat[0];
        return history.findIndex((value) => value[0] == date);
    }

    function editHistoryEntry({target}) {
        const index = getEntryIndex(target);

        setEditorMode("edit");
        setEditEntryIndex(index);
    }

    function deleteHistoryEntry({target}) {
        const hist = history.slice();
        const index = getEntryIndex(target);

        hist.splice(index, 1);
        setHistory(hist);
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>Дата (ДД.ММ.ГГ)</th>
                    <th>Пройдено км</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                {history.map((value) => {
                    const date = value[0].split("-");

                    return (
                        <tr key={value[0]}>
                            <td>{date[2]}.{date[1]}.{date[0]}</td>
                            <td>{value[1]}</td>
                            <td className="actions">
                                <span className="action" onClick={editHistoryEntry}>✎</span>
                                <span className="action" onClick={deleteHistoryEntry}>✘</span>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}