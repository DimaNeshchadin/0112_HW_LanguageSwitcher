import { useContext } from "react"
import LanguageContext from "../../context/LanguageContext"
import style from './LanguageSwitcher.module.css'


const LanguageSwitcher = () => {
    const { language, toggleLanguage } = useContext(LanguageContext)
    
    return (
        <button onClick={toggleLanguage} className={style.btn}>
            {language === 'ru' ? 'Switch to English' : 'Переключить на русский'}
        </button>
    )
}

export default LanguageSwitcher