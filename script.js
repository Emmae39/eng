// === 1. БАЗА СЛОВ ===
let words = []; // Изменил на let вместо const
let currentWordIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;

// === 2. ЗАГРУЗКА И СОХРАНЕНИЕ СЛОВ ===
function loadWords() {
    const savedWords = localStorage.getItem('englishWords');
    if (savedWords) {
        words = JSON.parse(savedWords);
        console.log('Слова загружены из LocalStorage:', words);
    } else {
        // Начальные слова, если в localStorage ничего нет
        words = [
            { english: "apple", russian: "яблоко" },
            { english: "book", russian: "книга" },
            { english: "cat", russian: "кошка" },
        ];
        saveWords();
        console.log('Используются начальные слова:', words);
    }
}

function saveWords() {
    localStorage.setItem('englishWords', JSON.stringify(words));
    console.log('Слова сохранены в LocalStorage');
}

// === 3. ЗАПУСК ===
function startApp() {
    console.log("Приложение запущено!");

    const englishWordElement = document.getElementById('english-word');
    if (!englishWordElement) {
        console.log("Элемент #english-word не найден (возможно, это страница управления словами)");
        return;
    }

    setupTrainer();
}

// === 4. НАСТРОЙКА ТРЕНАЖЕРА ===
function setupTrainer() {
    const currentElement = document.getElementById('current');
    const totalElement = document.getElementById('total');

    const counterTrueElement = document.getElementById('counter_true');
    const counterFalseElement = document.getElementById('counter_false');
    const totalTrueElement = document.getElementById('total_true');
    const totalFalseElement = document.getElementById('total_false');

    const englishWordElement = document.getElementById('english-word');
    const inputElement = document.getElementById('translation-input');
    const checkButton = document.getElementById('check-btn');

    if (!englishWordElement || !inputElement || !checkButton) {
        console.error("Элементы интерфейса не найдены!");
        return;
    }

    const totalWords = words.length;

    totalElement.textContent = totalWords;
    totalTrueElement.textContent = totalWords;
    totalFalseElement.textContent = totalWords;
    currentElement.textContent = 1;
    counterTrueElement.textContent = 0;
    counterFalseElement.textContent = 0;

    englishWordElement.textContent = words[0].english;
    inputElement.focus();

    checkButton.addEventListener('click', function(event) {
        event.preventDefault();

        const userTranslation = inputElement.value.trim().toLowerCase();

        if (!userTranslation) {
            alert("Введите перевод!");
            inputElement.focus();
            return;
        }

        const correctTranslation = words[currentWordIndex].russian.toLowerCase();

        if (userTranslation === correctTranslation) {
            correctAnswers++;
            counterTrueElement.textContent = correctAnswers;
            currentWordIndex++;

            if (currentWordIndex < words.length) {
                currentElement.textContent = currentWordIndex + 1;
                englishWordElement.textContent = words[currentWordIndex].english;
                inputElement.value = '';
                inputElement.focus();
            } else {
                englishWordElement.textContent = "🎉 Поздравляем! Вы все запомнили!";
                inputElement.style.display = 'none';
                checkButton.style.display = 'none';
            }
        } else {
            wrongAnswers++;
            counterFalseElement.textContent = wrongAnswers;

            alert("❌ Неправильно! Попробуйте еще раз.");
            inputElement.value = '';
            inputElement.focus();
        }
    });

    inputElement.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            checkButton.click();
        }
    });
}

// === 5. МОДАЛЬНОЕ ОКНО ДОБАВЛЕНИЯ СЛОВ ===
function setupModal() {
    console.log('=== НАСТРОЙКА МОДАЛЬНОГО ОКНА ===');

    const addWordBtn = document.getElementById('add_btn');
    const modal = document.getElementById('add_modal');
    const closeBtn = document.querySelector('.close');
    const cancelBtn = document.getElementById('cancel-add');
    const submitBtn = document.getElementById('submit-word');
    const englishInput = document.getElementById('new-english-word');
    const russianInput = document.getElementById('new-russian-word');

    console.log('Найденные элементы:', {
        addWordBtn: !!addWordBtn,
        modal: !!modal,
        closeBtn: !!closeBtn,
        cancelBtn: !!cancelBtn,
        submitBtn: !!submitBtn,
        englishInput: !!englishInput,
        russianInput: !!russianInput
    });

    // Если элементы не найдены, это нормально (может быть другая страница)
    if (!addWordBtn || !modal) {
        console.log('Элементы модального окна не найдены (возможно, это страница тренажера)');
        return;
    }

    // Функции управления модальным окном
    function openModal() {
        console.log('Открываем модальное окно');
        modal.style.display = 'block';
        if (englishInput) englishInput.focus();
    }

    function closeModal() {
        console.log('Закрываем модальное окно');
        modal.style.display = 'none';
        if (englishInput) englishInput.value = '';
        if (russianInput) russianInput.value = '';
    }

    // Функция добавления слова
    function addNewWord() {
        const english = englishInput.value.trim();
        const russian = russianInput.value.trim();
        
        console.log('Добавляем слово:', english, russian);
        
        if (!english || !russian) {
            alert('Пожалуйста, заполните оба поля!');
            return;
        }
        
        // Добавляем новое слово в массив
        words.push({
            english: english,
            russian: russian
        });
        
        // СОХРАНЯЕМ В LOCALSTORAGE
        saveWords();
        
        console.log('Массив words после:', words);
        
        // Обновляем интерфейс
        updateWordsList();
        
        // Закрываем окно
        closeModal();
        alert('Слово "' + english + '" успешно добавлено!');
    }

    // Обработчики событий
    addWordBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (submitBtn) submitBtn.addEventListener('click', addNewWord);

    // Закрытие по клику вне окна
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Отправка по Enter
    if (englishInput) {
        englishInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                if (russianInput) russianInput.focus();
            }
        });
    }

    if (russianInput) {
        russianInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addNewWord();
            }
        });
    }

    console.log('Модальное окно настроено!');
}

// === 6. ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ===
function updateWordsList() {
    console.log('Обновляем список слов...');
    
    // Обновляем счетчики в тренажере (если они есть)
    const totalElement = document.getElementById('total');
    const totalTrueElement = document.getElementById('total_true');
    const totalFalseElement = document.getElementById('total_false');
    
    if (totalElement) {
        totalElement.textContent = words.length;
        if (totalTrueElement) totalTrueElement.textContent = words.length;
        if (totalFalseElement) totalFalseElement.textContent = words.length;
    }
    
    // Обновляем список слов на странице управления (если он есть)
    const wordsListContainer = document.querySelector('.list_word ol');
    if (wordsListContainer) {
        wordsListContainer.innerHTML = '';
        words.forEach((word, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <label style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" class="flags"/>
                    <span><strong>${word.english}</strong> — ${word.russian}</span>
                </label>
            `;
            wordsListContainer.appendChild(li);
        });
        console.log('Список слов на странице обновлен');
    }
    
    // Если тренировка закончилась, показываем новое слово
    const englishWordElement = document.getElementById('english-word');
    const inputElement = document.getElementById('translation-input');
    const checkButton = document.getElementById('check-btn');
    
    if (currentWordIndex >= words.length) {
        // Сбрасываем тренировку
        currentWordIndex = 0;
        correctAnswers = 0;
        wrongAnswers = 0;
        
        if (englishWordElement) {
            englishWordElement.textContent = words[0].english;
        }
        if (inputElement) {
            inputElement.style.display = 'block';
            inputElement.value = '';
        }
        if (checkButton) {
            checkButton.style.display = 'block';
        }
        
        // Обновляем счетчики
        const currentElement = document.getElementById('current');
        const counterTrueElement = document.getElementById('counter_true');
        const counterFalseElement = document.getElementById('counter_false');
        
        if (currentElement) currentElement.textContent = 1;
        if (counterTrueElement) counterTrueElement.textContent = 0;
        if (counterFalseElement) counterFalseElement.textContent = 0;
    }
    
    console.log('Список слов обновлен. Всего слов:', words.length);
}

// === 7. ЗАПУСК ПРИЛОЖЕНИЯ ===
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен!');
    
    // Загружаем слова из LocalStorage
    loadWords();
    
    // Запускаем тренажер (если есть элементы тренажера)
    startApp();
    
    // Настраиваем модальное окно (если есть элементы управления словами)
    setupModal();
    
    // Обновляем отображение списка слов
    updateWordsList();
});


