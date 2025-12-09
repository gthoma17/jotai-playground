import {Provider, atom, useAtomValue, useAtom, useSetAtom} from 'jotai'

export const dateAsTextAtom = atom<string>("");
const dateAtom = atom(
    (get) => new Date(get(dateAsTextAtom)),
    (_get, set, newDate: Date) => set(dateAsTextAtom, newDate.toISOString().split("T")[0]),
)
const DateInput = () => {
    const [dateAsText, setDateAsText] = useAtom(dateAsTextAtom)
    const setDateAsDate = useSetAtom(dateAtom)
    return <div style={{display: "flex", flexDirection: "column"}}>
        <input value={dateAsText} type="date"
               onChange={(e) => setDateAsText(e.target.value)}
        />
        <button onClick={()=> setDateAsDate(new Date())}>Set to today</button>
        <button onClick={()=> setDateAsText("")}>Reset</button>
    </div>
}
const DateDisplay = () => {
    const date = useAtomValue(dateAtom)
    const locales = ["ja-JP", "ko-KR", "en-GB", "en-US", "ar-EG", "ja-JP-u-ca-japanese"]
    return <table>
        {locales.map(locale =>
            <tr><td>{locale}</td><td>{date?.toLocaleDateString(locale, {dateStyle: "full"})}</td></tr>
        )}
    </table>
}

const App = () => (
    <Provider>
        <DateInput/>
        <DateDisplay />
    </Provider>
)

export default App
