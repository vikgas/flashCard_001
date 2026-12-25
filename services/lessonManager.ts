import type { SavedLessonMeta, LessonTask } from '../types';
import { LANGUAGES, DIFFICULTIES } from '../constants';

const LESSON_INDEX_KEY = 'nyelvi-villamkartyak-lesson-index';

const slugify = (text: string): string => {
    if (!text) return 'altalanos';
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '')
        .substring(0, 20);
};

// Segédfüggvény a nehézségi szint kódjának (pl. 'A2') kinyeréséhez a leírásból
const getDifficultyLevelByDescription = (description: string): string => {
    const difficulty = DIFFICULTIES.find(d => d.description === description);
    return difficulty ? difficulty.level : 'ismeretlen';
};

export const generateFilename = (topic: string, knownLangCode: string, targetLangCode: string, difficultyDescription: string): string => {
    const date = new Date().toISOString().split('T')[0];
    const topicSlug = slugify(topic);
    const difficultyLevel = getDifficultyLevelByDescription(difficultyDescription);
    return `lecke_${date}_${topicSlug}_${difficultyLevel}_${knownLangCode}-${targetLangCode}.json`;
};

export const getSavedLessons = (): SavedLessonMeta[] => {
    try {
        const indexJson = localStorage.getItem(LESSON_INDEX_KEY);
        if (!indexJson) return [];
        const index = JSON.parse(indexJson) as SavedLessonMeta[];
        return index.sort((a, b) => b.date.localeCompare(a.date)); // Dátum szerint csökkenő sorrend
    } catch (error) {
        console.error("Error loading lesson index:", error);
        return [];
    }
};

export const saveLesson = (tasks: LessonTask[], knownLanguage: string, targetLanguage: string, difficulty: string, topic: string): void => {
    try {
        const filename = generateFilename(topic, knownLanguage, targetLanguage, difficulty);
        const meta: SavedLessonMeta = {
            filename,
            date: new Date().toISOString(),
            topic: topic || 'Általános',
            knownLanguage,
            targetLanguage,
            difficulty,
            taskCount: tasks.length
        };

        const index = getSavedLessons();
        // Eltávolítjuk a korábbi bejegyzést, ha létezik ilyen nevű fájl, hogy elkerüljük a duplikációt.
        const filteredIndex = index.filter(item => item.filename !== filename);
        const newIndex = [meta, ...filteredIndex];
        
        localStorage.setItem(LESSON_INDEX_KEY, JSON.stringify(newIndex));
        localStorage.setItem(filename, JSON.stringify(tasks));
        console.log(`Lesson saved as ${filename}`);
    } catch (error) {
        console.error("Error saving lesson:", error);
    }
};

export const loadLesson = (filename: string): LessonTask[] | null => {
    try {
        const lessonJson = localStorage.getItem(filename);
        if (!lessonJson) return null;
        return JSON.parse(lessonJson) as LessonTask[];
    } catch (error) {
        console.error(`Error loading lesson ${filename}:`, error);
        return null;
    }
};

export const deleteLesson = (filename: string): void => {
    try {
        localStorage.removeItem(filename);
        const index = getSavedLessons();
        const newIndex = index.filter(meta => meta.filename !== filename);
        localStorage.setItem(LESSON_INDEX_KEY, JSON.stringify(newIndex));
    } catch (error) {
        console.error(`Error deleting lesson ${filename}:`, error);
    }
};

export const getLanguageNameByCode = (code: string): string => {
    return LANGUAGES.find(l => l.code === code)?.name || code;
}

export const getDifficultyNameByDescription = (description: string): string => {
    return DIFFICULTIES.find(d => d.description === description)?.name || description;
}

export const downloadLesson = (filename: string): void => {
    const lessonJson = localStorage.getItem(filename);
    if (!lessonJson) {
        console.error("Lesson not found for download");
        return;
    }
    
    const blob = new Blob([lessonJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

export const importLesson = async (file: File): Promise<void> => {
    const text = await file.text();
    let tasks: LessonTask[];
    try {
        tasks = JSON.parse(text);
    } catch (e) {
        throw new Error("Hibás fájlformátum. Érvényes JSON fájl szükséges.");
    }

    if (!Array.isArray(tasks) || tasks.length === 0) {
        throw new Error("A fájl nem tartalmaz érvényes lecke adatokat.");
    }

    // Alapértelmezett metaadatok
    let topic = "Importált lecke";
    let date = new Date();
    let knownLanguage = "hu";
    let targetLanguage = "en";
    let difficulty = DIFFICULTIES[1].description; // Alapértelmezett A2

    // Fájlnév elemzése: lecke_YYYY-MM-DD_topic-slug_LEVEL_LANG-LANG.json
    const parts = file.name.replace('.json', '').split('_');
    if (parts.length >= 5 && parts[0] === 'lecke') {
        // parts[1] dátum
        const dateStr = parts[1];
        if (!isNaN(Date.parse(dateStr))) {
            date = new Date(dateStr);
        }
        
        // parts[2] téma slug -> formázás
        topic = parts[2].replace(/-/g, ' ');
        topic = topic.charAt(0).toUpperCase() + topic.slice(1);

        // parts[3] szint (A1..) -> leírás keresése
        const level = parts[3];
        const diffObj = DIFFICULTIES.find(d => d.level === level);
        if (diffObj) difficulty = diffObj.description;

        // parts[4] nyelvek (hu-en)
        const langs = parts[4].split('-');
        if (langs.length === 2) {
            knownLanguage = langs[0];
            targetLanguage = langs[1];
        }
    }

    const filename = file.name; 
    const meta: SavedLessonMeta = {
        filename,
        date: date.toISOString(),
        topic,
        knownLanguage,
        targetLanguage,
        difficulty,
        taskCount: tasks.length
    };

    // Mentés
    localStorage.setItem(filename, JSON.stringify(tasks));
    
    const index = getSavedLessons();
    // Ha már létezik, frissítjük
    const filteredIndex = index.filter(i => i.filename !== filename);
    const newIndex = [meta, ...filteredIndex];
    localStorage.setItem(LESSON_INDEX_KEY, JSON.stringify(newIndex));
};