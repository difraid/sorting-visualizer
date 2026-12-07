let array = [];
let originalArray = [];
let isRunning = false;
let isPaused = false;
let isCancelled = false;
let comparisons = 0;
let swaps = 0;


document.addEventListener('DOMContentLoaded', function () {
    generateArray();

    document.getElementById('generateBtn').addEventListener('click', function () {
        if (!isRunning || isPaused) generateArray();
    });

    document.getElementById('arraySize').addEventListener('input', function () {
        document.getElementById('sizeValue').textContent = this.value;
        if (!isRunning || isPaused) generateArray();
    });

    document.getElementById('speed').addEventListener('input', function () {
        document.getElementById('speedValue').textContent = this.value;
    });

    document.getElementById('resetBtn').addEventListener('click', function () {
        if (!isRunning || isPaused) resetArray();
    });

    document.getElementById('pauseBtn').addEventListener('click', function () {
        if (!isRunning) return;
        isPaused = !isPaused;
        this.textContent = isPaused ? '▶ Продолжить' : '⏸ Пауза';
    });

    document.querySelectorAll('.alg-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (!isRunning) {
                startSort(this.getAttribute('data-alg'));
            }
        });
    });
});


function renderBars(arr, highlighted = [], swapped = []) {
    const container = document.getElementById('barsContainer');
    container.innerHTML = '';
    const maxVal = Math.max(...arr);
    const minVal = Math.min(...arr);
    const range = maxVal - minVal;

    for (let i = 0; i < arr.length; i++) {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = (arr[i] / maxVal) * 100 + '%';

        if (swapped.includes(i)) {
            bar.style.backgroundColor = '#ff3737';
        } else if (highlighted.includes(i)) {
            bar.style.backgroundColor = '#ffd93d';
        } else {
            const t = (arr[i] - minVal) / range; 
            const color = Math.round(255 - t * 145); 
            bar.style.backgroundColor = `rgb(${color}, ${color}, ${color})`;
        }

        container.appendChild(bar);
    }
}


function generateArray() {
    isCancelled = true;
    isPaused = false;
    isRunning = false;

    const size = Math.floor(document.getElementById('arraySize').value);
    array = [];
    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * 270) + 30);
    }
    originalArray = [...array];
    renderBars(array);

    document.getElementById('infoPanel').innerHTML =
        '<div class="info-placeholder">Выберите алгоритм сортировки чтобы начать</div>';
    document.getElementById('counters').style.display = 'none';
    document.getElementById('pauseBtn').textContent = '⏸ Пауза';
}

function resetArray() {
    isCancelled = true;
    isPaused = false;
    isRunning = false;

    array = [...originalArray];
    renderBars(array);

    document.getElementById('infoPanel').innerHTML =
        '<div class="info-placeholder">Выберите алгоритм сортировки чтобы начать</div>';
    document.getElementById('counters').style.display = 'none';
    document.getElementById('pauseBtn').textContent = '⏸ Пауза';
}


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getDelay() {
    return 100 / Math.floor(document.getElementById('speed').value);
}

async function tick() {
    await sleep(getDelay());
    while (isPaused && !isCancelled) {
        await sleep(50);
    }
    return isCancelled;
}

function updateCounters() {
    document.getElementById('compCount').textContent = comparisons;
    document.getElementById('swapCount').textContent = swaps;
}

const algorithmInfo = {
    bubble: {
        name: "Пузырьковая сортировка",
        description: "Один из самых простых алгоритмов. Многократно проходит по массиву, сравнивает соседние элементы и меняет их местами, если они стоят в неправильном порядке. Напоминает как пузырики в газировке поднимаются наверх.",
        best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)"
    },
    insertion: {
        name: "Сортировка вставками",
        description: "Алгоритм берёт элементы по одному и вставляет каждый на правильное место среди уже отсортированных. Похоже на то, как люди сортируют карты в руке.",
        best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)"
    },
    quick: {
        name: "Быстрая сортировка",
        description: "Один из самых эффективных алгоритмов. Выбирает опорный элемент (pivot) и делит массив на две части: элементы меньше pivot и элементы больше pivot. Рекурсивно сортирует каждую часть.",
        best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n)"
    },
    merge: {
        name: "Сортировка слиянием",
        description: "Классический алгоритм «разделяй и властвуй». Рекурсивно делит массив пополам до отдельных элементов, а затем поэтапно сливает отсортированные половины обратно. Гарантирует стабильный результат за O(n log n) в любом случае.",
        best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)"
    },
    shaker: {
        name: "Шейкерная сортировка",
        description: "Усовершенствование пузырьковой сортировки. В отличие от неё, проходит по массиву в обоих направлениях поочерёдно — сначала слева направо, затем справа налево. Это позволяет быстрее перемещать элементы на нужные позиции.",
        best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)"
    },
    selection: {
        name: "Сортировка выбором",
        description: "На каждом шаге алгоритм находит минимальный элемент в неотсортированной части массива и ставит его на нужное место. Прост в реализации, но всегда делает одинаковое количество сравнений вне зависимости от входных данных.",
        best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)"
    },
    stupid: {
        name: "Глупая сортировка",
        description: "Идёт по массиву и при первом же нарушении порядка меняет элементы местами и возвращается в самое начало. Крайне неэффективна: в худшем случае сложность достигает O(n³). Используется исключительно в учебных целях как пример того, как сортировать не надо.",
        best: "O(n)", average: "O(n³)", worst: "O(n³)", space: "O(1)"
    },
    gnome: {
        name: "Гномья сортировка",
        description: "Алгоритм сортировки, похожий на сортировку вставками, но в отличие от последней перед вставкой на нужное место происходит серия обменов, как в сортировке пузырьком. Гном идёт вперёд, пока элементы в порядке, и отступает назад при нарушении, меняя элементы местами.",
        best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)"
    }
};

function showAlgorithmInfo(algName) {
    const info = algorithmInfo[algName];
    document.getElementById('infoPanel').innerHTML = `
        <div class="info-grid">
            <div class="info-left">
                <h2>${info.name}</h2>
                <p>${info.description}</p>
            </div>
            <div class="info-right">
                <h3>Сложность (Big O)</h3>
                <div class="complexity-row">
                    <span class="complexity-label">Лучший случай:</span>
                    <span class="complexity-value green">${info.best}</span>
                </div>
                <div class="complexity-row">
                    <span class="complexity-label">Средний случай:</span>
                    <span class="complexity-value">${info.average}</span>
                </div>
                <div class="complexity-row">
                    <span class="complexity-label">Худший случай:</span>
                    <span class="complexity-value">${info.worst}</span>
                </div>
                <div class="complexity-row">
                    <span class="complexity-label">Память:</span>
                    <span class="complexity-value">${info.space}</span>
                </div>
            </div>
        </div>
    `;
}


async function startSort(algName) {
    if (isRunning) return;

    isRunning = true;
    isPaused = false;
    isCancelled = false;
    comparisons = 0;
    swaps = 0;

    showAlgorithmInfo(algName);
    document.getElementById('counters').style.display = 'flex';
    document.getElementById('pauseBtn').textContent = '⏸ Пауза';
    updateCounters();

    const arr = [...originalArray];
    array = arr;

    if (algName === 'bubble')         await bubbleSort(arr);
    else if (algName === 'insertion') await insertionSort(arr);
    else if (algName === 'quick')     await quickSort(arr, 0, arr.length - 1);
    else if (algName === 'merge')     await mergeSort(arr, 0, arr.length - 1);
    else if (algName === 'shaker')    await shakerSort(arr);
    else if (algName === 'selection') await selectionSort(arr);
    else if (algName === 'stupid')    await stupidSort(arr);
    else if (algName === 'gnome')     await gnomeSort(arr);

    if (!isCancelled) {
        renderBars(arr);
        isRunning = false;
        isPaused = false;
        document.getElementById('pauseBtn').textContent = '⏸ Пауза';
    }
}


// ===== ПУЗЫРЬКОВАЯ СОРТИРОВКА =====
async function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            comparisons++;
            updateCounters();
            renderBars(arr, [j, j + 1]);
            if (await tick()) return;

            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swaps++;
                updateCounters();
                renderBars(arr, [], [j, j + 1]);
                if (await tick()) return;
            }
        }
    }
}


// ===== СОРТИРОВКА ВСТАВКАМИ =====
async function insertionSort(arr) {
    const n = arr.length;
    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            comparisons++;
            updateCounters();
            renderBars(arr, [j, j + 1]);
            if (await tick()) return;

            arr[j + 1] = arr[j];
            swaps++;
            updateCounters();
            renderBars(arr, [], [j, j + 1]);
            if (await tick()) return;

            j--;
        }
        arr[j + 1] = key;
    }
}


// ===== БЫСТРАЯ СОРТИРОВКА =====
async function quickSort(arr, low, high) {
    if (isCancelled) return;
    if (low < high) {
        const pivotIndex = await partition(arr, low, high);
        if (isCancelled) return;
        await quickSort(arr, low, pivotIndex - 1);
        if (isCancelled) return;
        await quickSort(arr, pivotIndex + 1, high);
    }
}

async function partition(arr, low, high) {
    const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;
    [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];

    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (isCancelled) return i + 1;
        comparisons++;
        updateCounters();
        renderBars(arr, [j, high]);
        if (await tick()) return i + 1;

        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            updateCounters();
            renderBars(arr, [], [i, j]);
            if (await tick()) return i + 1;
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    swaps++;
    updateCounters();
    renderBars(arr, [], [i + 1, high]);
    if (await tick()) return i + 1;

    return i + 1;
}


// ===== СОРТИРОВКА СЛИЯНИЕМ =====
async function mergeSort(arr, left, right) {
    if (isCancelled) return;
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    await mergeSort(arr, left, mid);
    if (isCancelled) return;
    await mergeSort(arr, mid + 1, right);
    if (isCancelled) return;
    await merge(arr, left, mid, right);
}

async function merge(arr, left, mid, right) {
    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < leftPart.length && j < rightPart.length) {
        if (isCancelled) return;
        comparisons++;
        updateCounters();
        renderBars(arr, [left + i, mid + 1 + j]);
        if (await tick()) return;

        if (leftPart[i] <= rightPart[j]) {
            arr[k] = leftPart[i++];
        } else {
            arr[k] = rightPart[j++];
            swaps++;
            updateCounters();
        }
        renderBars(arr, [], [k]);
        if (await tick()) return;
        k++;
    }

    while (i < leftPart.length) {
        if (isCancelled) return;
        arr[k++] = leftPart[i++];
        renderBars(arr, [], [k - 1]);
        if (await tick()) return;
    }

    while (j < rightPart.length) {
        if (isCancelled) return;
        arr[k++] = rightPart[j++];
        renderBars(arr, [], [k - 1]);
        if (await tick()) return;
    }
}


// ===== ШЕЙКЕРНАЯ СОРТИРОВКА =====
async function shakerSort(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        for (let i = left; i < right; i++) {
            if (isCancelled) return;
            comparisons++;
            updateCounters();
            renderBars(arr, [i, i + 1]);
            if (await tick()) return;

            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swaps++;
                updateCounters();
                renderBars(arr, [], [i, i + 1]);
                if (await tick()) return;
            }
        }
        right--;

        for (let i = right; i > left; i--) {
            if (isCancelled) return;
            comparisons++;
            updateCounters();
            renderBars(arr, [i, i - 1]);
            if (await tick()) return;

            if (arr[i] < arr[i - 1]) {
                [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
                swaps++;
                updateCounters();
                renderBars(arr, [], [i, i - 1]);
                if (await tick()) return;
            }
        }
        left++;
    }
}


// ===== СОРТИРОВКА ВЫБОРОМ =====
async function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (isCancelled) return;
            comparisons++;
            updateCounters();
            renderBars(arr, [j, minIndex]);
            if (await tick()) return;

            if (arr[j] < arr[minIndex]) minIndex = j;
        }

        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
            swaps++;
            updateCounters();
            renderBars(arr, [], [i, minIndex]);
            if (await tick()) return;
        }
    }
}


// ===== ГЛУПАЯ СОРТИРОВКА =====
async function stupidSort(arr) {
    let i = 0;
    const n = arr.length;

    while (i < n - 1) {
        if (isCancelled) return;
        comparisons++;
        updateCounters();
        renderBars(arr, [i, i + 1]);
        if (await tick()) return;

        if (arr[i] > arr[i + 1]) {
            [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
            swaps++;
            updateCounters();
            renderBars(arr, [], [i, i + 1]);
            if (await tick()) return;
            i = 0;
        } else {
            i++;
        }
    }
}


// ===== ГНОМЬЯ СОРТИРОВКА =====
async function gnomeSort(arr) {
    let i = 0;
    const n = arr.length;

    while (i < n) {
        if (isCancelled) return;

        if (i === 0 || arr[i] >= arr[i - 1]) {
            if (i > 0) {
                comparisons++;
                updateCounters();
                renderBars(arr, [i, i - 1]);
                if (await tick()) return;
            }
            i++;
        } else {
            comparisons++;
            updateCounters();
            renderBars(arr, [i, i - 1]);
            if (await tick()) return;

            [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
            swaps++;
            updateCounters();
            renderBars(arr, [], [i, i - 1]);
            if (await tick()) return;

            i--;
        }
    }
}