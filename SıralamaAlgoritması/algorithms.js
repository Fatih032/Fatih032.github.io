import { sleep, codeStep, getDelay, getScale } from './utils.js';

export const algoInfo = {
    'bubble': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Bubble Sort (Kabarcık Sıralaması): Komşu elemanları karşılaştırır ve yanlış sıradaysa yer değiştirir. Her geçişte en büyük eleman 'kabarcık' gibi sona yükselir."
    },
    'selection': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Selection Sort (Seçmeli Sıralama): Dizideki en küçük elemanı bulur ve onu sıralanmamış kısmın başındaki elemanla değiştirir."
    },
    'quick': { 
        time: 'O(n log n)', 
        space: 'O(log n)',
        desc: "Quick Sort (Hızlı Sıralama): Bir 'pivot' eleman seçer. Pivot'tan küçükleri sola, büyükleri sağa atar (bölümleme). Sonra bu işlemi alt diziler için tekrarlar."
    },
    'merge': { 
        time: 'O(n log n)', 
        space: 'O(n)',
        desc: "Merge Sort (Birleştirmeli Sıralama): Diziyi sürekli ikiye böler. En küçük parçalar sıralandıktan sonra, bu parçaları sıralı bir şekilde birleştirir."
    },
    'insertion': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Insertion Sort (Araya Ekleme Sıralaması): Elemanları sırayla alır ve sol taraftaki sıralı bölümde doğru konuma yerleştirir. Kart dizer gibi çalışır."
    },
    'heap': { 
        time: 'O(n log n)', 
        space: 'O(1)',
        desc: "Heap Sort (Yığın Sıralaması): Diziyi bir Max-Heap (en büyük eleman kökte) yapısına dönüştürür. Kökü alıp sona atar ve yığını yeniden düzenler."
    },
    'shell': { 
        time: 'O(n log n)', 
        space: 'O(1)',
        desc: "Shell Sort: Insertion Sort'un geliştirilmiş halidir. Elemanları önce geniş aralıklarla (gap) karşılaştırır, sonra aralığı daraltarak sıralar."
    },
    'radix': { 
        time: 'O(nk)', 
        space: 'O(n+k)',
        desc: "Radix Sort (Taban Sıralaması): Sayıları basamak değerlerine (birler, onlar...) göre gruplandırarak sıralar. Karşılaştırma yapmaz."
    },
    'cocktail': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Cocktail Sort: Bubble Sort'un çift yönlü versiyonudur. Bir geçişte en büyüğü sona, dönüşte en küçüğü başa taşır."
    },
    'gnome': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Gnome Sort: Bir elemanı alır, öncekiyle karşılaştırır. Yanlışsa yer değiştirip bir geri gider. Doğruysa ileri gider."
    },
    'comb': { 
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Comb Sort: Bubble Sort'un geliştirilmişidir. Yan yana elemanlar yerine, belirli bir aralıktaki (gap) elemanları karşılaştırarak 'taraklama' yapar."
    },
    'counting': { 
        time: 'O(n+k)', 
        space: 'O(k)',
        desc: "Counting Sort (Sayarak Sıralama): Elemanların değer aralığına göre sayım yaparak sıralar. Karşılaştırma yapmaz, tamsayılar için uygundur."
    },
    'bitonic': {
        time: 'O(log² n)',
        space: 'O(n log² n)',
        desc: "Bitonic Sort: Paralel işlemciler için tasarlanmış bir algoritma. Diziyi önce bitonic (artan sonra azalan) dizilere dönüştürür, sonra birleştirir. Genellikle 2'nin kuvveti uzunluğundaki dizilerde çalışır."
    },
    'pancake': {
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Pancake Sort: En büyük elemanı bulup, iki 'çevirme' (flip) operasyonuyla doğru yerine taşır. Adını, bir yığın krepi spatulayla çevirerek sıralamaya benzetilmesinden alır."
    },
    'oddeven': {
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Odd-Even Sort (Brick Sort): Bubble Sort'un bir varyasyonudur. Sıralama, tek ve çift indisli elemanların ayrı ayrı karşılaştırılıp takas edilmesiyle (paralel işlemeye uygun) yapılır."
    },
    'bogo': {
        time: 'O((n+1)!)', 
        space: 'O(1)',
        desc: "Bogo Sort (Şanslı Sıralama): Dizi sıralı hale gelene kadar rastgele karıştırır. Son derece verimsizdir ve sadece eğlence/eğitim amaçlıdır."
    },
    'cycle': {
        time: 'O(n²)', 
        space: 'O(1)',
        desc: "Cycle Sort: Yazma işlemini minimize eden bir algoritmadır. Diziyi döngüler halinde düşünerek her elemanı doğru konumuna yerleştirir."
    },
    'timsort': {
        time: 'O(n log n)',
        space: 'O(n)',
        desc: "Tim Sort: Merge Sort ve Insertion Sort'un hibrit halidir. Diziyi küçük 'run'lara bölüp Insertion ile sıralar, sonra bunları Merge ile birleştirir."
    },
    'introsort': {
        time: 'O(n log n)',
        space: 'O(log n)',
        desc: "Intro Sort: Quick Sort ile başlar. Özyineleme derinliği belirli bir seviyeyi aşarsa Heap Sort'a geçerek en kötü durum performansını garantiler."
    },
    'dualpivotquick': {
        time: 'O(n log n)',
        space: 'O(log n)',
        desc: "Dual-Pivot Quick Sort: Tek pivot yerine iki pivot kullanarak diziyi üç parçaya böler (küçük, orta, büyük). Genellikle standart Quick Sort'tan daha hızlıdır."
    },
    'threewaymerge': {
        time: 'O(n log n)',
        space: 'O(n)',
        desc: "3-Way Merge Sort: Klasik Merge Sort'un aksine diziyi ikiye değil, üç parçaya böler ve üçlü birleştirme işlemi uygular."
    },
    'threewayquick': {
        time: 'O(n log n)',
        space: 'O(log n)',
        desc: "3-Way Quick Sort (Dutch National Flag): Pivot'tan küçükler, eşitler ve büyükler olmak üzere diziyi üç bölüme ayırır. Tekrar eden elemanlarda çok etkilidir."
    },
    'circlesort': {
        time: 'O(n log n)',
        space: 'O(1)',
        desc: "Circle Sort: Elemanları eşmerkezli daireler üzerinde karşılaştırır gibi çalışır. Özyinelemeli olarak daireleri küçültür."
    },
    'oddevenmerge': {
        time: 'O(n log² n)',
        space: 'O(n)',
        desc: "Odd-Even Merge Sort: Batcher'ın paralel sıralama algoritmasıdır. Diziyi özyinelemeli olarak birleştirir."
    },
    'msdradix': {
        time: 'O(nk)',
        space: 'O(n+k)',
        desc: "MSD Radix Sort: Sayıları en anlamlı basamaktan (soldan sağa) başlayarak gruplandırır ve her grubu kendi içinde özyinelemeli olarak sıralar."
    },
    'treesort': {
        time: 'O(n log n)',
        space: 'O(n)',
        desc: "Tree Sort: Elemanları bir İkili Arama Ağacına (BST) ekler ve In-Order (Sıralı) gezinme ile diziyi oluşturur."
    },
    'strandsort': {
        time: 'O(n²)',
        space: 'O(n)',
        desc: "Strand Sort: Diziden sıralı alt diziler (iplikler) çıkarır ve bunları sonuç dizisiyle birleştirir."
    }
};

// --- ALGORİTMALAR ---

// 1. Bubble Sort
export async function bubbleSort(arr, bars, onCompare) {
    await codeStep(0);
    for (let i = 0; i < arr.length; i++) {
        await codeStep(1);
        for (let j = 0; j < arr.length - i - 1; j++) {
            bars[j].style.backgroundColor = "var(--color-compare)";
            bars[j + 1].style.backgroundColor = "var(--color-compare)";
            
            await codeStep(2);
            await sleep(getDelay());
            if(onCompare) onCompare();

            if (arr[j] > arr[j + 1]) {
                await codeStep(3);
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                const scale = getScale();
                bars[j].style.height = `${arr[j] * scale}px`;
                bars[j + 1].style.height = `${arr[j + 1] * scale}px`;
            }

            bars[j].style.backgroundColor = "var(--color-primary)";
            bars[j + 1].style.backgroundColor = "var(--color-primary)";
        }
        bars[arr.length - i - 1].style.backgroundColor = "var(--color-sorted)";
    }
}

// 2. Selection Sort
export async function selectionSort(arr, bars, onCompare) {
    const scale = getScale();
    await codeStep(0);
    for (let i = 0; i < arr.length; i++) {
        await codeStep(1);
        let minIdx = i;
        bars[i].style.backgroundColor = "var(--color-special)";

        await codeStep(2);
        for (let j = i + 1; j < arr.length; j++) {
            bars[j].style.backgroundColor = "var(--color-compare)";
            await codeStep(3);
            await sleep(getDelay());
            if(onCompare) onCompare();

            if (arr[j] < arr[minIdx]) {
                await codeStep(4);
                if (minIdx !== i) bars[minIdx].style.backgroundColor = "var(--color-primary)";
                minIdx = j;
                bars[minIdx].style.backgroundColor = "var(--color-min)";
            } else {
                bars[j].style.backgroundColor = "var(--color-primary)";
            }
        }

        if (minIdx !== i) {
            await codeStep(5);
            let temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
            
            bars[i].style.height = `${arr[i] * scale}px`;
            bars[minIdx].style.height = `${arr[minIdx] * scale}px`;
            bars[minIdx].style.backgroundColor = "var(--color-primary)";
        }
        
        bars[i].style.backgroundColor = "var(--color-sorted)";
    }
}

// 3. Quick Sort
export async function quickSort(arr, start, end, bars, onCompare) {
    await codeStep(0);
    if (start >= end) return;

    await codeStep(1);
    let index = await partition(arr, start, end, bars, onCompare);
    await codeStep(2);
    await codeStep(3);
    await Promise.all([
        quickSort(arr, start, index - 1, bars, onCompare),
        quickSort(arr, index + 1, end, bars, onCompare)
    ]);
}

async function partition(arr, start, end, bars, onCompare) {
    const scale = getScale();
    let pivotValue = arr[end];
    let pivotIndex = start;
    await codeStep(5);
    bars[end].style.backgroundColor = "var(--color-swap)";

    await codeStep(6);
    for (let i = start; i < end; i++) {
        bars[i].style.backgroundColor = "var(--color-compare)";
        await codeStep(7);
        await sleep(getDelay());
        if(onCompare) onCompare();

        if (arr[i] < pivotValue) {
            await codeStep(8);
            let temp = arr[i];
            arr[i] = arr[pivotIndex];
            arr[pivotIndex] = temp;

            bars[i].style.height = `${arr[i] * scale}px`;
            bars[pivotIndex].style.height = `${arr[pivotIndex] * scale}px`;
            
            bars[pivotIndex].style.backgroundColor = "var(--color-primary)";
            pivotIndex++;
        } else {
            bars[i].style.backgroundColor = "var(--color-primary)";
        }
    }

    await codeStep(9);
    let temp = arr[pivotIndex];
    arr[pivotIndex] = arr[end];
    arr[end] = temp;

    bars[pivotIndex].style.height = `${arr[pivotIndex] * scale}px`;
    bars[end].style.height = `${arr[end] * scale}px`;
    
    bars[end].style.backgroundColor = "var(--color-primary)";
    bars[pivotIndex].style.backgroundColor = "var(--color-sorted)";

    return pivotIndex;
}

// 4. Merge Sort
export async function mergeSort(arr, start, end, bars, onCompare) {
    await codeStep(0);
    if (start >= end) return;

    await codeStep(1);
    const mid = Math.floor((start + end) / 2);
    await codeStep(2);
    await mergeSort(arr, start, mid, bars, onCompare);
    await codeStep(3);
    await mergeSort(arr, mid + 1, end, bars, onCompare);
    await codeStep(4);
    await merge(arr, start, mid, end, bars, onCompare);
}

async function merge(arr, start, mid, end, bars, onCompare) {
    const scale = getScale();
    
    for (let i = start; i <= end; i++) {
        bars[i].style.backgroundColor = "var(--color-special)";
    }

    let leftSize = mid - start + 1;
    let rightSize = end - mid;
    
    let leftArray = new Array(leftSize);
    let rightArray = new Array(rightSize);
    
    for (let i = 0; i < leftSize; i++) leftArray[i] = arr[start + i];
    for (let j = 0; j < rightSize; j++) rightArray[j] = arr[mid + 1 + j];
    
    let i = 0, j = 0, k = start;
    
    await codeStep(6);
    while (i < leftSize && j < rightSize) {
        await sleep(getDelay());
        if(onCompare) onCompare();
        
        bars[k].style.backgroundColor = "var(--color-compare)";

        await codeStep(7);
        if (leftArray[i] <= rightArray[j]) {
            arr[k] = leftArray[i];
            bars[k].style.height = `${arr[k] * scale}px`;
            i++;
        } else {
            arr[k] = rightArray[j];
            bars[k].style.height = `${arr[k] * scale}px`;
            j++;
        }
        k++;
    }
    
    while (i < leftSize) {
        await sleep(getDelay());
        bars[k].style.backgroundColor = "var(--color-compare)";
        arr[k] = leftArray[i];
        bars[k].style.height = `${arr[k] * scale}px`;
        i++;
        k++;
    }
    
    while (j < rightSize) {
        await sleep(getDelay());
        bars[k].style.backgroundColor = "var(--color-compare)";
        arr[k] = rightArray[j];
        bars[k].style.height = `${arr[k] * scale}px`;
        j++;
        k++;
    }

    for (let x = start; x <= end; x++) {
        if (start === 0 && end === arr.length - 1) {
            bars[x].style.backgroundColor = "var(--color-sorted)";
        } else {
            bars[x].style.backgroundColor = "var(--color-primary)";
        }
    }
}

// 5. Insertion Sort
export async function insertionSort(arr, bars, onCompare) {
    const scale = getScale();
    await codeStep(0);
    
    bars[0].style.backgroundColor = "var(--color-sorted)";

    for (let i = 1; i < arr.length; i++) {
        await codeStep(1);
        let key = arr[i];
        let j = i - 1;
        
        bars[i].style.backgroundColor = "var(--color-special)";
        await codeStep(2);
        await sleep(getDelay());

        while (j >= 0 && arr[j] > key) {
            await codeStep(3);
            await codeStep(4);
            bars[j].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if(onCompare) onCompare();

            arr[j + 1] = arr[j];
            bars[j + 1].style.height = `${arr[j + 1] * scale}px`;
            bars[j + 1].style.backgroundColor = "var(--color-sorted)";
            j--;
        }
        await codeStep(5);
        arr[j + 1] = key;
        bars[j + 1].style.height = `${key * scale}px`;
        
        for (let k = 0; k <= i; k++) bars[k].style.backgroundColor = "var(--color-sorted)";
    }
}

// 6. Heap Sort
export async function heapSort(arr, bars, onCompare) {
    const scale = getScale();
    let n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(arr, n, i, bars, onCompare, scale);
    }

    for (let i = n - 1; i > 0; i--) {
        bars[0].style.backgroundColor = "var(--color-compare)";
        bars[i].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());

        let temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;

        bars[0].style.height = `${arr[0] * scale}px`;
        bars[i].style.height = `${arr[i] * scale}px`;

        bars[0].style.backgroundColor = "var(--color-primary)";
        bars[i].style.backgroundColor = "var(--color-sorted)";

        await heapify(arr, i, 0, bars, onCompare, scale);
    }
    bars[0].style.backgroundColor = "var(--color-sorted)";
}

async function heapify(arr, n, i, bars, onCompare, scale) {
    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
        if(onCompare) onCompare();
        
        let temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;

        bars[i].style.height = `${arr[i] * scale}px`;
        bars[largest].style.height = `${arr[largest] * scale}px`;

        bars[i].style.backgroundColor = "var(--color-swap)";
        bars[largest].style.backgroundColor = "var(--color-swap)";
        await sleep(getDelay());
        
        bars[i].style.backgroundColor = "var(--color-primary)";
        bars[largest].style.backgroundColor = "var(--color-primary)";

        await heapify(arr, n, largest, bars, onCompare, scale);
    }
}

// 7. Shell Sort
export async function shellSort(arr, bars, onCompare) {
    const scale = getScale();
    let n = arr.length;
    
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (let i = gap; i < n; i++) {
            let temp = arr[i];
            let j = i;
            
            bars[i].style.backgroundColor = "var(--color-special)";
            await sleep(getDelay());

            while (j >= gap && arr[j - gap] > temp) {
                bars[j].style.backgroundColor = "var(--color-compare)";
                bars[j - gap].style.backgroundColor = "var(--color-compare)";
                await sleep(getDelay());
                if(onCompare) onCompare();

                arr[j] = arr[j - gap];
                bars[j].style.height = `${arr[j] * scale}px`;
                
                bars[j].style.backgroundColor = "var(--color-primary)";
                bars[j - gap].style.backgroundColor = "var(--color-primary)";
                j -= gap;
            }
            arr[j] = temp;
            bars[j].style.height = `${temp * scale}px`;
            bars[i].style.backgroundColor = "var(--color-primary)";
        }
    }
    for (let i = 0; i < n; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

// 8. Radix Sort
export async function radixSort(arr, bars, onCompare) {
    const scale = getScale();
    const max = Math.max(...arr);

    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        await countingSortForRadix(arr, exp, bars, onCompare, scale);
    }
    
    for (let i = 0; i < arr.length; i++) {
        bars[i].style.backgroundColor = "var(--color-sorted)";
    }
}

async function countingSortForRadix(arr, exp, bars, onCompare, scale) {
    const n = arr.length;
    const output = new Array(n);
    const count = new Array(10).fill(0);

    for (let i = 0; i < n; i++) {
        let index = Math.floor(arr[i] / exp) % 10;
        count[index]++;
    }

    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }

    for (let i = n - 1; i >= 0; i--) {
        let index = Math.floor(arr[i] / exp) % 10;
        output[count[index] - 1] = arr[i];
        count[index]--;
    }

    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
        bars[i].style.height = `${arr[i] * scale}px`;
        bars[i].style.backgroundColor = "var(--color-special)";
        if (onCompare) onCompare();
        await sleep(getDelay());
        bars[i].style.backgroundColor = "var(--color-primary)";
    }
}

// 9. Cocktail Sort
export async function cocktailSort(arr, bars, onCompare) {
    const scale = getScale();
    let swapped = true;
    let start = 0;
    let end = arr.length;

    while (swapped) {
        swapped = false;
        for (let i = start; i < end - 1; ++i) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[i+1].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();

            if (arr[i] > arr[i + 1]) {
                let temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i + 1].style.height = `${arr[i + 1] * scale}px`;
                swapped = true;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
            bars[i+1].style.backgroundColor = "var(--color-primary)";
        }
        if (!swapped) break;
        swapped = false;
        end--;
        bars[end].style.backgroundColor = "var(--color-sorted)";

        for (let i = end - 1; i >= start; i--) {
             bars[i].style.backgroundColor = "var(--color-compare)";
             bars[i+1].style.backgroundColor = "var(--color-compare)";
             await sleep(getDelay());
             if (onCompare) onCompare();
             
             if (arr[i] > arr[i + 1]) {
                let temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i + 1].style.height = `${arr[i + 1] * scale}px`;
                swapped = true;
             }
             bars[i].style.backgroundColor = "var(--color-primary)";
             bars[i+1].style.backgroundColor = "var(--color-primary)";
        }
        start++;
        bars[start-1].style.backgroundColor = "var(--color-sorted)";
    }
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

// 10. Gnome Sort
export async function gnomeSort(arr, bars, onCompare) {
    const scale = getScale();
    let index = 0;
    while (index < arr.length) {
        if (index === 0) index++;
        
        bars[index].style.backgroundColor = "var(--color-compare)";
        bars[index-1].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());
        if (onCompare) onCompare();

        if (arr[index] >= arr[index - 1]) {
            bars[index].style.backgroundColor = "var(--color-primary)";
            bars[index-1].style.backgroundColor = "var(--color-primary)";
            index++;
        } else {
            let temp = arr[index];
            arr[index] = arr[index - 1];
            arr[index - 1] = temp;
            bars[index].style.height = `${arr[index] * scale}px`;
            bars[index - 1].style.height = `${arr[index - 1] * scale}px`;
            
            bars[index].style.backgroundColor = "var(--color-primary)";
            bars[index-1].style.backgroundColor = "var(--color-primary)";
            index--;
        }
    }
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

// 11. Comb Sort
export async function combSort(arr, bars, onCompare) {
    const scale = getScale();
    let gap = arr.length;
    let shrink = 1.3;
    let sorted = false;

    while (!sorted) {
        gap = Math.floor(gap / shrink);
        if (gap <= 1) {
            gap = 1;
            sorted = true;
        }

        for (let i = 0; i + gap < arr.length; i++) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[i+gap].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();

            if (arr[i] > arr[i + gap]) {
                let temp = arr[i];
                arr[i] = arr[i + gap];
                arr[i + gap] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i + gap].style.height = `${arr[i + gap] * scale}px`;
                sorted = false;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
            bars[i+gap].style.backgroundColor = "var(--color-primary)";
        }
    }
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

// 12. Counting Sort
export async function countingSort(arr, bars, onCompare) {
    const scale = getScale();
    const n = arr.length;
    if (n === 0) return;

    let max = arr[0];
    for (let i = 1; i < n; i++) {
        if (arr[i] > max) max = arr[i];
        bars[i].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());
        bars[i].style.backgroundColor = "var(--color-primary)";
    }

    const count = new Array(max + 1).fill(0);
    for (let i = 0; i < n; i++) {
        count[arr[i]]++;
        bars[i].style.backgroundColor = "var(--color-special)";
        await sleep(getDelay());
        bars[i].style.backgroundColor = "var(--color-primary)";
    }

    for (let i = 1; i <= max; i++) {
        count[i] += count[i - 1];
    }

    const output = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
        bars[i].style.height = `${arr[i] * scale}px`;
        bars[i].style.backgroundColor = "var(--color-sorted)";
        await sleep(getDelay());
        if (onCompare) onCompare();
    }
}

// 13. Bitonic Sort
export async function bitonicSort(arr, bars, onCompare) {
    await bitonicSortRec(arr, 0, arr.length, 1, bars, onCompare);
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

async function bitonicSortRec(arr, low, cnt, dir, bars, onCompare) {
    if (cnt > 1) {
        let k = Math.floor(cnt / 2);
        await bitonicSortRec(arr, low, k, 1, bars, onCompare);
        await bitonicSortRec(arr, low + k, k, 0, bars, onCompare);
        await bitonicMerge(arr, low, cnt, dir, bars, onCompare);
    }
}

async function bitonicMerge(arr, low, cnt, dir, bars, onCompare) {
    if (cnt > 1) {
        let k = Math.floor(cnt / 2);
        for (let i = low; i < low + k; i++) {
            await bitonicCompareAndSwap(arr, i, i + k, dir, bars, onCompare);
        }
        await bitonicMerge(arr, low, k, dir, bars, onCompare);
        await bitonicMerge(arr, low + k, k, dir, bars, onCompare);
    }
}

async function bitonicCompareAndSwap(arr, i, j, dir, bars, onCompare) {
    const scale = getScale();
    
    bars[i].style.backgroundColor = "var(--color-compare)";
    bars[j].style.backgroundColor = "var(--color-compare)";
    await sleep(getDelay());
    if (onCompare) onCompare();

    if ((dir === 1 && arr[i] > arr[j]) || (dir === 0 && arr[i] < arr[j])) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        
        bars[i].style.height = `${arr[i] * scale}px`;
        bars[j].style.height = `${arr[j] * scale}px`;
    }
    
    bars[i].style.backgroundColor = "var(--color-primary)";
    bars[j].style.backgroundColor = "var(--color-primary)";
}

// 14. Pancake Sort
export async function pancakeSort(arr, bars, onCompare) {
    const n = arr.length;
    const scale = getScale();

    for (let curr_size = n; curr_size > 1; --curr_size) {
        let max_idx = 0;
        for (let i = 1; i < curr_size; ++i) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[max_idx].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();

            if (arr[i] > arr[max_idx]) {
                bars[max_idx].style.backgroundColor = "var(--color-primary)";
                max_idx = i;
            } else {
                bars[i].style.backgroundColor = "var(--color-primary)";
            }
        }
        bars[max_idx].style.backgroundColor = "var(--color-primary)";

        if (max_idx !== curr_size - 1) {
            if (max_idx !== 0) {
                await flip(arr, max_idx + 1, bars, scale);
            }
            await flip(arr, curr_size, bars, scale);
        }
        bars[curr_size - 1].style.backgroundColor = "var(--color-sorted)";
    }
    bars[0].style.backgroundColor = "var(--color-sorted)";
}

async function flip(arr, k, bars, scale) {
    let start = 0;
    while (start < k - 1) {
        bars[start].style.backgroundColor = "var(--color-swap)";
        bars[k - 1].style.backgroundColor = "var(--color-swap)";
        await sleep(getDelay());

        let temp = arr[start];
        arr[start] = arr[k - 1];
        arr[k - 1] = temp;

        bars[start].style.height = `${arr[start] * scale}px`;
        bars[k - 1].style.height = `${arr[k - 1] * scale}px`;

        bars[start].style.backgroundColor = "var(--color-primary)";
        bars[k - 1].style.backgroundColor = "var(--color-primary)";

        start++;
        k--;
    }
}

function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
}

function shuffle(arr, bars, scale) {
    let n = arr.length;
    while (n > 0) {
        let i = Math.floor(Math.random() * n--);
        let temp = arr[n];
        arr[n] = arr[i];
        arr[i] = temp;

        bars[n].style.height = `${arr[n] * scale}px`;
        bars[i].style.height = `${arr[i] * scale}px`;
    }
}

// 15. Odd-Even Sort
export async function oddEvenSort(arr, bars, onCompare) {
    const scale = getScale();
    let sorted = false;
    while (!sorted) {
        sorted = true;
        for (let i = 1; i < arr.length - 1; i += 2) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[i+1].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();
            
            if (arr[i] > arr[i+1]) {
                let temp = arr[i];
                arr[i] = arr[i+1];
                arr[i+1] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i+1].style.height = `${arr[i+1] * scale}px`;
                sorted = false;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
            bars[i+1].style.backgroundColor = "var(--color-primary)";
        }
        for (let i = 0; i < arr.length - 1; i += 2) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[i+1].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();
            
            if (arr[i] > arr[i+1]) {
                let temp = arr[i];
                arr[i] = arr[i+1];
                arr[i+1] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i+1].style.height = `${arr[i+1] * scale}px`;
                sorted = false;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
            bars[i+1].style.backgroundColor = "var(--color-primary)";
        }
    }
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

// 17. Bogo Sort
export async function bogoSort(arr, bars, onCompare) {
    const scale = getScale();
    
    if (arr.length > 8) {
        alert("Bogo Sort, 8'den büyük diziler için aşırı yavaş çalışabilir ve tarayıcıyı kilitleyebilir. Lütfen daha küçük bir dizi boyutu seçin.");
        return;
    }

    while (!isSorted(arr)) {
        shuffle(arr, bars, scale);
        if (onCompare) onCompare();
        await sleep(getDelay());
    }

    for (let i = 0; i < arr.length; i++) {
        bars[i].style.backgroundColor = "var(--color-sorted)";
        await sleep(10);
    }
}

// 18. Cycle Sort
export async function cycleSort(arr, bars, onCompare) {
    const scale = getScale();
    const n = arr.length;

    for (let cycleStart = 0; cycleStart <= n - 2; cycleStart++) {
        let item = arr[cycleStart];
        let pos = cycleStart;
        
        bars[cycleStart].style.backgroundColor = "var(--color-special)";

        for (let i = cycleStart + 1; i < n; i++) {
            bars[i].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();

            if (arr[i] < item) {
                pos++;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
        }

        if (pos === cycleStart) {
            bars[cycleStart].style.backgroundColor = "var(--color-sorted)";
            continue;
        }

        while (item === arr[pos]) pos++;

        if (pos !== cycleStart) {
            let temp = arr[pos];
            arr[pos] = item;
            item = temp;
            bars[pos].style.height = `${arr[pos] * scale}px`;
            bars[pos].style.backgroundColor = "var(--color-swap)";
            await sleep(getDelay());
            bars[pos].style.backgroundColor = "var(--color-primary)";
        }

        while (pos !== cycleStart) {
            pos = cycleStart;
            for (let i = cycleStart + 1; i < n; i++) {
                if (arr[i] < item) pos++;
            }
            while (item === arr[pos]) pos++;

            if (item !== arr[pos]) {
                let temp = arr[pos];
                arr[pos] = item;
                item = temp;
                bars[pos].style.height = `${arr[pos] * scale}px`;
                bars[pos].style.backgroundColor = "var(--color-swap)";
                await sleep(getDelay());
                bars[pos].style.backgroundColor = "var(--color-primary)";
            }
        }
        bars[cycleStart].style.backgroundColor = "var(--color-sorted)";
    }
    bars[n - 1].style.backgroundColor = "var(--color-sorted)";
}

// 19. Tim Sort
export async function timSort(arr, bars, onCompare) {
    const n = arr.length;
    const RUN = 8;
    const scale = getScale();

    for (let i = 0; i < n; i += RUN) {
        await insertionSortRange(arr, i, Math.min((i + RUN - 1), (n - 1)), bars, onCompare, scale);
    }

    for (let size = RUN; size < n; size = 2 * size) {
        for (let left = 0; left < n; left += 2 * size) {
            let mid = left + size - 1;
            let right = Math.min((left + 2 * size - 1), (n - 1));
            if (mid < right) {
                await merge(arr, left, mid, right, bars, onCompare);
            }
        }
    }
}

async function insertionSortRange(arr, left, right, bars, onCompare, scale) {
    for (let i = left + 1; i <= right; i++) {
        let temp = arr[i];
        let j = i - 1;
        bars[i].style.backgroundColor = "var(--color-special)";
        while (j >= left && arr[j] > temp) {
            bars[j].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            if (onCompare) onCompare();
            arr[j + 1] = arr[j];
            bars[j + 1].style.height = `${arr[j + 1] * scale}px`;
            bars[j].style.backgroundColor = "var(--color-primary)";
            j--;
        }
        arr[j + 1] = temp;
        bars[j + 1].style.height = `${temp * scale}px`;
        bars[i].style.backgroundColor = "var(--color-primary)";
    }
}

// 20. Intro Sort
export async function introSort(arr, bars, onCompare) {
    let depthLimit = 2 * Math.floor(Math.log2(arr.length));
    await introSortRec(arr, 0, arr.length - 1, depthLimit, bars, onCompare);
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

async function introSortRec(arr, start, end, depthLimit, bars, onCompare) {
    if (end - start < 16) {
        const scale = getScale();
        await insertionSortRange(arr, start, end, bars, onCompare, scale);
        return;
    }
    if (depthLimit === 0) {
        await quickSort(arr, start, end, bars, onCompare); 
        return;
    }
    let p = await partition(arr, start, end, bars, onCompare);
    await introSortRec(arr, start, p - 1, depthLimit - 1, bars, onCompare);
    await introSortRec(arr, p + 1, end, depthLimit - 1, bars, onCompare);
}

// 21. Dual-Pivot Quick Sort
export async function dualPivotQuickSort(arr, low, high, bars, onCompare) {
    if (low < high) {
        const scale = getScale();
        
        if (arr[low] > arr[high]) {
            let temp = arr[low]; arr[low] = arr[high]; arr[high] = temp;
            bars[low].style.height = `${arr[low] * scale}px`;
            bars[high].style.height = `${arr[high] * scale}px`;
            if (onCompare) onCompare();
        }
        
        let p1 = arr[low], p2 = arr[high];
        let i = low + 1, k = low + 1, j = high - 1;
        
        bars[low].style.backgroundColor = "var(--color-swap)";
        bars[high].style.backgroundColor = "var(--color-swap)";

        while (k <= j) {
            if (onCompare) onCompare();
            bars[k].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());

            if (arr[k] < p1) {
                let temp = arr[k]; arr[k] = arr[i]; arr[i] = temp;
                bars[k].style.height = `${arr[k] * scale}px`;
                bars[i].style.height = `${arr[i] * scale}px`;
                i++;
            } else if (arr[k] >= p2) {
                while (arr[j] > p2 && k < j) {
                    j--;
                    if (onCompare) onCompare();
                }
                let temp = arr[k]; arr[k] = arr[j]; arr[j] = temp;
                bars[k].style.height = `${arr[k] * scale}px`;
                bars[j].style.height = `${arr[j] * scale}px`;
                j--;
                if (arr[k] < p1) {
                    let temp = arr[k]; arr[k] = arr[i]; arr[i] = temp;
                    bars[k].style.height = `${arr[k] * scale}px`;
                    bars[i].style.height = `${arr[i] * scale}px`;
                    i++;
                }
            }
            bars[k].style.backgroundColor = "var(--color-primary)";
            k++;
        }
        i--; j++;
        
        let temp1 = arr[low]; arr[low] = arr[i]; arr[i] = temp1;
        bars[low].style.height = `${arr[low] * scale}px`;
        bars[i].style.height = `${arr[i] * scale}px`;
        
        let temp2 = arr[high]; arr[high] = arr[j]; arr[j] = temp2;
        bars[high].style.height = `${arr[high] * scale}px`;
        bars[j].style.height = `${arr[j] * scale}px`;

        bars[low].style.backgroundColor = "var(--color-primary)";
        bars[high].style.backgroundColor = "var(--color-primary)";
        bars[i].style.backgroundColor = "var(--color-sorted)";
        bars[j].style.backgroundColor = "var(--color-sorted)";

        await dualPivotQuickSort(arr, low, i - 1, bars, onCompare);
        await dualPivotQuickSort(arr, i + 1, j - 1, bars, onCompare);
        await dualPivotQuickSort(arr, j + 1, high, bars, onCompare);
    } else if (low === high) {
        bars[low].style.backgroundColor = "var(--color-sorted)";
    }
}

// 22. 3-Way Merge Sort
export async function threeWayMergeSort(arr, low, high, bars, onCompare) {
    if (high - low < 2) {
        if (high - low === 1) {
            if (onCompare) onCompare();
            if (arr[low] > arr[high]) {
                const scale = getScale();
                let temp = arr[low]; arr[low] = arr[high]; arr[high] = temp;
                bars[low].style.height = `${arr[low] * scale}px`;
                bars[high].style.height = `${arr[high] * scale}px`;
            }
        }
        return;
    }

    let mid1 = low + Math.floor((high - low) / 3);
    let mid2 = low + 2 * Math.floor((high - low) / 3) + 1;

    await threeWayMergeSort(arr, low, mid1, bars, onCompare);
    await threeWayMergeSort(arr, mid1 + 1, mid2, bars, onCompare);
    await threeWayMergeSort(arr, mid2 + 1, high, bars, onCompare);
    await merge3Way(arr, low, mid1, mid2, high, bars, onCompare);
}

async function merge3Way(arr, low, mid1, mid2, high, bars, onCompare) {
    const scale = getScale();
    let temp = [];
    let i = low, j = mid1 + 1, k = mid2 + 1;

    while (i <= mid1 && j <= mid2 && k <= high) {
        if (onCompare) onCompare();
        if (arr[i] < arr[j]) {
            if (arr[i] < arr[k]) temp.push(arr[i++]);
            else temp.push(arr[k++]);
        } else {
            if (arr[j] < arr[k]) temp.push(arr[j++]);
            else temp.push(arr[k++]);
        }
    }
    while (i <= mid1 && j <= mid2) {
        if (onCompare) onCompare();
        if (arr[i] < arr[j]) temp.push(arr[i++]);
        else temp.push(arr[j++]);
    }
    while (j <= mid2 && k <= high) {
        if (onCompare) onCompare();
        if (arr[j] < arr[k]) temp.push(arr[j++]);
        else temp.push(arr[k++]);
    }
    while (i <= mid1 && k <= high) {
        if (onCompare) onCompare();
        if (arr[i] < arr[k]) temp.push(arr[i++]);
        else temp.push(arr[k++]);
    }
    while (i <= mid1) temp.push(arr[i++]);
    while (j <= mid2) temp.push(arr[j++]);
    while (k <= high) temp.push(arr[k++]);

    for (let idx = 0; idx < temp.length; idx++) {
        arr[low + idx] = temp[idx];
        bars[low + idx].style.height = `${arr[low + idx] * scale}px`;
        bars[low + idx].style.backgroundColor = "var(--color-sorted)";
        await sleep(getDelay());
    }
}

// 23. 3-Way Quick Sort (Dutch National Flag)
export async function threeWayQuickSort(arr, l, r, bars, onCompare) {
    if (l >= r) return;
    const scale = getScale();

    let lt = l, gt = r;
    let pivot = arr[l];
    let i = l + 1;
    
    bars[l].style.backgroundColor = "var(--color-swap)";

    while (i <= gt) {
        if (onCompare) onCompare();
        bars[i].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());

        if (arr[i] < pivot) {
            let temp = arr[lt]; arr[lt] = arr[i]; arr[i] = temp;
            bars[lt].style.height = `${arr[lt] * scale}px`;
            bars[i].style.height = `${arr[i] * scale}px`;
            bars[lt].style.backgroundColor = "var(--color-primary)";
            lt++; i++;
        } else if (arr[i] > pivot) {
            let temp = arr[i]; arr[i] = arr[gt]; arr[gt] = temp;
            bars[i].style.height = `${arr[i] * scale}px`;
            bars[gt].style.height = `${arr[gt] * scale}px`;
            gt--;
        } else {
            i++;
        }
        bars[i-1].style.backgroundColor = "var(--color-primary)";
    }

    await threeWayQuickSort(arr, l, lt - 1, bars, onCompare);
    await threeWayQuickSort(arr, gt + 1, r, bars, onCompare);
    
    for(let k=l; k<=r; k++) bars[k].style.backgroundColor = "var(--color-sorted)";
}

// 24. Circle Sort
export async function circleSort(arr, bars, onCompare) {
    let sorted = false;
    while (!sorted) {
        sorted = !(await circleSortRec(arr, 0, arr.length - 1, bars, onCompare));
    }
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

async function circleSortRec(arr, low, high, bars, onCompare) {
    let swapped = false;
    if (low === high) return false;
    
    const scale = getScale();
    let l = low, h = high;
    let mid = Math.floor((high - low) / 2);

    while (l < h) {
        if (onCompare) onCompare();
        bars[l].style.backgroundColor = "var(--color-compare)";
        bars[h].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());

        if (arr[l] > arr[h]) {
            let temp = arr[l]; arr[l] = arr[h]; arr[h] = temp;
            bars[l].style.height = `${arr[l] * scale}px`;
            bars[h].style.height = `${arr[h] * scale}px`;
            swapped = true;
        }
        bars[l].style.backgroundColor = "var(--color-primary)";
        bars[h].style.backgroundColor = "var(--color-primary)";
        l++; h--;
    }

    if (l === h) {
        if (arr[l] > arr[h + 1]) {
             let temp = arr[l]; arr[l] = arr[h+1]; arr[h+1] = temp;
             bars[l].style.height = `${arr[l] * scale}px`;
             bars[h+1].style.height = `${arr[h+1] * scale}px`;
             swapped = true;
        }
    }

    let left = await circleSortRec(arr, low, low + mid, bars, onCompare);
    let right = await circleSortRec(arr, low + mid + 1, high, bars, onCompare);

    return swapped || left || right;
}

// 25. Odd-Even Merge Sort
export async function oddEvenMergeSort(arr, bars, onCompare) {
    await oddEvenMergeSortRec(arr, 0, arr.length, bars, onCompare);
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

async function oddEvenMergeSortRec(arr, lo, n, bars, onCompare) {
    if (n > 1) {
        let m = Math.floor(n / 2);
        await oddEvenMergeSortRec(arr, lo, m, bars, onCompare);
        await oddEvenMergeSortRec(arr, lo + m, m, bars, onCompare);
        await oddEvenMerge(arr, lo, n, 1, bars, onCompare);
    }
}

async function oddEvenMerge(arr, lo, n, r, bars, onCompare) {
    const scale = getScale();
    let m = r * 2;
    if (m < n) {
        await oddEvenMerge(arr, lo, n, m, bars, onCompare);
        await oddEvenMerge(arr, lo + r, n, m, bars, onCompare);
        for (let i = lo + r; i + r < lo + n; i += m) {
            if (onCompare) onCompare();
            bars[i].style.backgroundColor = "var(--color-compare)";
            bars[i+r].style.backgroundColor = "var(--color-compare)";
            await sleep(getDelay());
            
            if (arr[i] > arr[i + r]) {
                let temp = arr[i]; arr[i] = arr[i + r]; arr[i + r] = temp;
                bars[i].style.height = `${arr[i] * scale}px`;
                bars[i+r].style.height = `${arr[i+r] * scale}px`;
            }
            bars[i].style.backgroundColor = "var(--color-primary)";
            bars[i+r].style.backgroundColor = "var(--color-primary)";
        }
    } else {
        if (onCompare) onCompare();
        if (arr[lo] > arr[lo + r]) {
             let temp = arr[lo]; arr[lo] = arr[lo + r]; arr[lo + r] = temp;
             bars[lo].style.height = `${arr[lo] * scale}px`;
             bars[lo+r].style.height = `${arr[lo+r] * scale}px`;
        }
    }
}

// 26. MSD Radix Sort
export async function msdRadixSort(arr, bars, onCompare) {
    let max = Math.max(...arr);
    let maxDigits = Math.floor(Math.log10(max)) + 1;
    await msdRadixSortRec(arr, 0, arr.length - 1, Math.pow(10, maxDigits - 1), bars, onCompare);
    for(let i=0; i<arr.length; i++) bars[i].style.backgroundColor = "var(--color-sorted)";
}

async function msdRadixSortRec(arr, lo, hi, exp, bars, onCompare) {
    if (lo >= hi || exp < 1) return;
    const scale = getScale();

    let count = new Array(12).fill(0);
    let temp = new Array(hi - lo + 1);

    for (let i = lo; i <= hi; i++) {
        let digit = Math.floor(arr[i] / exp) % 10;
        count[digit + 2]++;
        bars[i].style.backgroundColor = "var(--color-special)";
    }
    await sleep(getDelay());

    for (let r = 0; r < 10; r++) count[r + 1] += count[r];

    for (let i = lo; i <= hi; i++) {
        let digit = Math.floor(arr[i] / exp) % 10;
        temp[count[digit + 1]++] = arr[i];
    }

    for (let i = lo; i <= hi; i++) {
        arr[i] = temp[i - lo];
        bars[i].style.height = `${arr[i] * scale}px`;
        bars[i].style.backgroundColor = "var(--color-primary)";
        await sleep(getDelay());
    }

    for (let r = 0; r < 10; r++) {
        await msdRadixSortRec(arr, lo + count[r], lo + count[r + 1] - 1, exp / 10, bars, onCompare);
    }
}

// 27. Tree Sort
export async function treeSort(arr, bars, onCompare) {
    const scale = getScale();
    let root = null;

    class Node {
        constructor(val) { this.val = val; this.left = null; this.right = null; }
    }

    async function insert(node, val) {
        if (node === null) return new Node(val);
        if (onCompare) onCompare();
        if (val < node.val) node.left = await insert(node.left, val);
        else node.right = await insert(node.right, val);
        return node;
    }

    for (let i = 0; i < arr.length; i++) {
        bars[i].style.backgroundColor = "var(--color-special)";
        await sleep(getDelay());
        root = await insert(root, arr[i]);
        bars[i].style.backgroundColor = "var(--color-primary)";
    }

    let idx = 0;
    async function inorder(node) {
        if (node !== null) {
            await inorder(node.left);
            arr[idx] = node.val;
            bars[idx].style.height = `${arr[idx] * scale}px`;
            bars[idx].style.backgroundColor = "var(--color-sorted)";
            await sleep(getDelay());
            idx++;
            await inorder(node.right);
        }
    }
    await inorder(root);
}

// 28. Strand Sort
export async function strandSort(arr, bars, onCompare) {
    const scale = getScale();
    
    while (arr.length > 0) {
        await recursiveInsertionSort(arr, arr.length, bars, onCompare, scale);
        return;
    }
}

async function recursiveInsertionSort(arr, n, bars, onCompare, scale) {
    if (n <= 1) return;
    await recursiveInsertionSort(arr, n - 1, bars, onCompare, scale);
    
    let last = arr[n - 1];
    let j = n - 2;
    
    bars[n-1].style.backgroundColor = "var(--color-special)";
    await sleep(getDelay());

    while (j >= 0 && arr[j] > last) {
        if (onCompare) onCompare();
        bars[j].style.backgroundColor = "var(--color-compare)";
        await sleep(getDelay());
        
        arr[j + 1] = arr[j];
        bars[j+1].style.height = `${arr[j+1] * scale}px`;
        bars[j].style.backgroundColor = "var(--color-primary)";
        j--;
    }
    arr[j + 1] = last;
    bars[j+1].style.height = `${last * scale}px`;
    
    for(let k=0; k<n; k++) bars[k].style.backgroundColor = "var(--color-sorted)";
}