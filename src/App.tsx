import {Provider, atom, useAtomValue, useAtom} from 'jotai'





const selectedTenantId = "123"





type TenantToKumis1 = {tenantId: string, kumis: string[]}
const tenantToKumisOption1: TenantToKumis1[] = [
    {tenantId: "123", kumis: ["456"]}
]
const myTenantKumis1 = tenantToKumisOption1
    .find((it) => it.tenantId === selectedTenantId)

type TenantToKumis2 = {[key: string]: string[]}
const tenantToKumisOption2: TenantToKumis2 = {"123": ["456"]}
const myTenantKumis2 = tenantToKumisOption2[selectedTenantId]






const dateAtom = atom<Date|null>(new Date())
const DateInput = () => {
    const [date, setDate] = useAtom(dateAtom)
    const dateAsText = date ? date.toISOString() : ""
    return <div style={{display: "flex", flexDirection: "column"}}>
        <input value={dateAsText}
               type="date"
               onChange={(e) => setDate(new Date(e.target.value))}
        />
        <button onClick={()=> setDate(new Date())}>Set to today</button>
        <button onClick={()=> setDate(null)}>Reset</button>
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
