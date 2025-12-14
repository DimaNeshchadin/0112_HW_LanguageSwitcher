import { useState } from "react"
import LanguageContext from "../context/LanguageContext"


const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('ru')

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'ru' ? 'en' : 'ru'))
    }

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage }}>
        { children }
        </LanguageContext.Provider>
    )
}

export default LanguageProvider