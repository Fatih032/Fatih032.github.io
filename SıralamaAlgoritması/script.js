import { state } from './state.js';
import * as Utils from './utils.js';
import * as Algos from './algorithms.js';
import * as AdvancedAlgos from './advanced_tree_algos.js';
import * as LinearAlgos from './linear_algos.js';

const container = document.getElementById("array-container");
const speedInput = document.getElementById("speedRange");
const sizeInput = document.getElementById("sizeRange");
const statusLabel = document.getElementById("status");
const comparisonsLabel = document.getElementById("comparisons");
const generateBtn = document.getElementById("generateBtn");
const bestCaseBtn = document.getElementById("bestCaseBtn");
const worstCaseBtn = document.getElementById("worstCaseBtn");
const compareBtn = document.getElementById("compareBtn");
const timeComplexityLabel = document.getElementById("time-complexity");
const spaceComplexityLabel = document.getElementById("space-complexity");
const timeElapsedLabel = document.getElementById("time-elapsed");
const algoTitle = document.getElementById("algo-title");
const algoDesc = document.getElementById("algo-desc");
const themeSelector = document.getElementById("themeSelector");
const customArrayInput = document.getElementById("customArrayInput");
const loadCustomBtn = document.getElementById("loadCustomBtn");
const stepBackwardBtn = document.getElementById("stepBackwardBtn");
const stepForwardBtn = document.getElementById("stepForwardBtn");
const playPauseBtn = document.getElementById("playPauseBtn");

// Rastgele Dizi Oluşturma
function generateArray(type = 'random') {
    if (state.isSorting) return;
    
    const size = parseInt(sizeInput.value);
    
    state.array = [];
    container.innerHTML = "";
    state.comparisonCount = 0;
    comparisonsLabel.innerText = "0";
    timeElapsedLabel.innerText = "0ms";
    
    // Kıyaslama modundan çıkılmışsa stili düzelt
    container.classList.remove("comparison-mode");
    statusLabel.innerText = "Hazır";
    timeComplexityLabel.innerText = "-";
    spaceComplexityLabel.innerText = "-";
    algoTitle.innerText = "Algoritma Bilgisi";
    algoDesc.innerText = "Bir algoritma seçerek çalışma mantığını burada görebilirsiniz.";

    for (let i = 0; i < size; i++) {
        let value;
        if (type === 'sorted') {
            // 5'ten 100'e kadar sıralı artan
            value = Math.floor(5 + (i * 95 / (size - 1 || 1)));
        } else if (type === 'reversed') {
            // 100'den 5'e kadar sıralı azalan
            value = Math.floor(100 - (i * 95 / (size - 1 || 1)));
        } else {
            // 5 ile 100 arasında rastgele yükseklik
            value = Math.floor(Math.random() * 95) + 5;
        }
        state.array.push(value);

        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value * 3}px`; // Görsel ölçekleme
        bar.style.width = `${Math.floor(800 / size)}px`;
        container.appendChild(bar);
    }
}

// Özel Dizi Yükleme
function loadCustomArray() {
    if (state.isSorting) return;

    const input = customArrayInput.value;
    // Virgülle ayır, boşlukları temizle ve sayıya çevir
    const tempArray = input.split(',').map(s => s.trim()).filter(s => s !== '');
    
    if (tempArray.length === 0) return;

    const parsedArray = tempArray.map(n => Math.floor(Number(n)));
    
    if (parsedArray.some(isNaN)) {
        alert("Lütfen geçerli sayılar giriniz (Virgülle ayırarak).");
        return;
    }
    
    if (parsedArray.length > 150) {
         alert("Performans için en fazla 150 sayı girebilirsiniz.");
         return;
    }

    state.array = parsedArray;
    
    // Arayüzü Sıfırla
    container.innerHTML = "";
    state.comparisonCount = 0;
    comparisonsLabel.innerText = "0";
    timeElapsedLabel.innerText = "0ms";
    container.classList.remove("comparison-mode");
    statusLabel.innerText = "Hazır";
    algoTitle.innerText = "Özel Dizi";
    algoDesc.innerText = "Kullanıcı tarafından girilen dizi üzerinde işlem yapılıyor.";

    // Ölçekleme (Çok büyük sayılar girilirse taşmasın diye)
    const maxVal = Math.max(...state.array);
    const containerHeight = 380;

    state.array.forEach(val => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        
        let height = val * 3;
        // Eğer değer çok büyükse konteyner yüksekliğine göre oranla
        if (maxVal * 3 > containerHeight) {
            height = (val / maxVal) * containerHeight;
        }
        
        bar.style.height = `${Math.max(height, 5)}px`; // En az 5px görünsün
        
        // Genişlik ayarı
        let width = Math.floor(800 / state.array.length);
        if (width < 2) width = 2;
        bar.style.width = `${width}px`;
        
        container.appendChild(bar);
    });
}

// Butonları kilitleme/açma
function toggleButtons(disable) {
    state.isSorting = disable;
    generateBtn.disabled = disable;
    bestCaseBtn.disabled = disable;
    worstCaseBtn.disabled = disable;
    compareBtn.disabled = disable;
    loadCustomBtn.disabled = disable;
    customArrayInput.disabled = disable;
    // Playback kontrollerini burada yönetmiyoruz, startSort içinde yönetiyoruz
    // Ancak genel kilitlenme durumunda (örn: Bogo sort uyarısı) kapatmak gerekebilir
    if (disable) togglePlaybackControls(false);
    const algoBtns = document.querySelectorAll(".algo-btn");
    algoBtns.forEach(btn => btn.disabled = disable);
}

function togglePlaybackControls(enable) {
    stepBackwardBtn.disabled = !enable;
    stepForwardBtn.disabled = !enable;
    playPauseBtn.disabled = !enable;
}

// Sıralamayı Başlatma
async function startSort(algo) {
    if (state.isSorting) return;
    
    // Bitonic Sort için özel kontrol: Dizi boyutu 2'nin kuvveti olmalı
    if (algo === 'bitonic') {
        const n = state.array.length;
        // n & (n-1) == 0 ifadesi n'in 2'nin kuvveti olup olmadığını kontrol eder
        if ((n & (n - 1)) !== 0) {
            alert("Bitonic Sort sadece 2'nin kuvveti olan dizi boyutlarında (16, 32, 64...) çalışır. Boyut 32 olarak ayarlanıyor.");
            sizeInput.value = 32;
            generateArray(); // Diziyi yeniden oluştur
        }
    }

    toggleButtons(true);
    togglePlaybackControls(true); // Playback kontrollerini aç
    statusLabel.innerText = `${algo.toUpperCase()} Çalışıyor...`;
    
    // Algoritma bilgisini al (Normal veya Gelişmiş dosyalardan)
    let algoData = Algos.algoInfo[algo];
    if (!algoData && AdvancedAlgos.advancedAlgoInfo[algo]) {
        algoData = AdvancedAlgos.advancedAlgoInfo[algo];
    }
    if (!algoData && LinearAlgos.linearAlgoInfo[algo]) {
        algoData = LinearAlgos.linearAlgoInfo[algo];
    }

    if (algoData) {
        timeComplexityLabel.innerText = algoData.time;
        spaceComplexityLabel.innerText = algoData.space;
        algoTitle.innerText = algo.toUpperCase() + " Algoritması";
        algoDesc.innerText = algoData.desc;
    }
    
    // --- KAYIT MODU BAŞLANGICI ---
    state.isRecording = true;
    state.frames = [];
    state.currentFrame = 0;
    state.currentLine = -1;
    state.comparisonCount = 0;
    
    // Çalışma dizisinin kopyasını al (Orijinal diziyi bozmamak için)
    let workingArray = [...state.array];
    
    // Mock Bars oluştur (DOM manipülasyonu yerine kayıt için)
    state.currentMockBars = Utils.createMockBars(workingArray);
    let mockBars = state.currentMockBars;
    
    // İlk kareyi kaydet
    Utils.recordFrame(mockBars);
    Utils.recordFrame();

    const onCompare = () => {
        state.comparisonCount++;
        // Kayıt modunda label güncellemiyoruz, frame içine kaydediyoruz
    };

    const startTime = performance.now();
    
    // Algoritmayı Mock verilerle çalıştır
    if (algo === 'bubble') await Algos.bubbleSort(workingArray, mockBars, onCompare);
    else if (algo === 'selection') await Algos.selectionSort(workingArray, mockBars, onCompare);
    else if (algo === 'quick') await Algos.quickSort(workingArray, 0, workingArray.length - 1, mockBars, onCompare);
    else if (algo === 'merge') await Algos.mergeSort(workingArray, 0, workingArray.length - 1, mockBars, onCompare);
    else if (algo === 'insertion') await Algos.insertionSort(workingArray, mockBars, onCompare);
    else if (algo === 'heap') await Algos.heapSort(workingArray, mockBars, onCompare);
    else if (algo === 'shell') await Algos.shellSort(workingArray, mockBars, onCompare);
    else if (algo === 'radix') await Algos.radixSort(workingArray, mockBars, onCompare);
    else if (algo === 'cocktail') await Algos.cocktailSort(workingArray, mockBars, onCompare);
    else if (algo === 'gnome') await Algos.gnomeSort(workingArray, mockBars, onCompare);
    else if (algo === 'comb') await Algos.combSort(workingArray, mockBars, onCompare);
    else if (algo === 'counting') await Algos.countingSort(workingArray, mockBars, onCompare);
    else if (algo === 'bitonic') await Algos.bitonicSort(workingArray, mockBars, onCompare);
    else if (algo === 'pancake') await Algos.pancakeSort(workingArray, mockBars, onCompare);
    else if (algo === 'oddeven') await Algos.oddEvenSort(workingArray, mockBars, onCompare);
    else if (algo === 'bogo') await Algos.bogoSort(workingArray, mockBars, onCompare);
    else if (algo === 'cycle') await Algos.cycleSort(workingArray, mockBars, onCompare);
    else if (algo === 'timsort') await Algos.timSort(workingArray, mockBars, onCompare);
    else if (algo === 'introsort') await Algos.introSort(workingArray, mockBars, onCompare);
    else if (algo === 'dualpivotquick') await Algos.dualPivotQuickSort(workingArray, 0, workingArray.length - 1, mockBars, onCompare);
    else if (algo === 'threewaymerge') await Algos.threeWayMergeSort(workingArray, 0, workingArray.length - 1, mockBars, onCompare);
    else if (algo === 'threewayquick') await Algos.threeWayQuickSort(workingArray, 0, workingArray.length - 1, mockBars, onCompare);
    else if (algo === 'circlesort') await Algos.circleSort(workingArray, mockBars, onCompare);
    else if (algo === 'oddevenmerge') await Algos.oddEvenMergeSort(workingArray, mockBars, onCompare);
    else if (algo === 'msdradix') await Algos.msdRadixSort(workingArray, mockBars, onCompare);
    else if (algo === 'treesort') await Algos.treeSort(workingArray, mockBars, onCompare);
    else if (algo === 'strandsort') await Algos.strandSort(workingArray, mockBars, onCompare);
    else if (algo === 'ternaryheap') await AdvancedAlgos.ternaryHeapSort(workingArray, mockBars, onCompare);
    else if (algo === 'splaysort') await AdvancedAlgos.splaySort(workingArray, mockBars, onCompare);
    else if (algo === 'bucketsort') await LinearAlgos.bucketSort(workingArray, mockBars, onCompare);
    else if (algo === 'pigeonholesort') await LinearAlgos.pigeonholeSort(workingArray, mockBars, onCompare);
    else if (algo === 'flashsort') await LinearAlgos.flashSort(workingArray, mockBars, onCompare);
    else if (algo === 'americanflagsort') await LinearAlgos.americanFlagSort(workingArray, mockBars, onCompare);
    else if (algo === 'beadsort') await LinearAlgos.beadSort(workingArray, mockBars, onCompare);
    else if (algo === 'binaryradixsort') await LinearAlgos.binaryRadixSort(workingArray, mockBars, onCompare);
    else if (algo === 'proxmapsort') await LinearAlgos.proxmapSort(workingArray, mockBars, onCompare);
    else if (algo === 'interpolationsort') await LinearAlgos.interpolationSort(workingArray, mockBars, onCompare);
    else if (algo === 'byteradixsort') await LinearAlgos.byteRadixSort(workingArray, mockBars, onCompare);
    else if (algo === 'skasort') await LinearAlgos.skaSort(workingArray, mockBars, onCompare);
    
    const endTime = performance.now();
    
    // Son kareyi kaydet
    Utils.recordFrame(mockBars);
    
    state.isRecording = false;
    // --- KAYIT MODU BİTİŞİ ---

    // Hesaplama süresini göster
    timeElapsedLabel.innerText = `${(endTime - startTime).toFixed(2)}ms (Hesaplama)`;
    
    // Oynatmaya başla
    startPlayback();
}

// Oynatma Fonksiyonları
function startPlayback() {
    state.isPlaying = true;
    updatePlayPauseIcon();
    
    // Eğer zaten sonda isek başa sar
    if (state.currentFrame >= state.frames.length - 1) state.currentFrame = 0;

    state.playbackInterval = setInterval(() => {
        if (state.currentFrame < state.frames.length - 1) {
            state.currentFrame++;
            renderFrame(state.currentFrame);
        } else {
            pausePlayback();
            statusLabel.innerText = "Tamamlandı!";
            toggleButtons(false); // İşlem bitince diğer butonları aktif et
            togglePlaybackControls(true); // Playback butonlarını açık tut
        }
    }, Utils.getDelay());
}

function pausePlayback() {
    state.isPlaying = false;
    clearInterval(state.playbackInterval);
    updatePlayPauseIcon();
}

function stepForward() {
    pausePlayback();
    if (state.currentFrame < state.frames.length - 1) {
        state.currentFrame++;
        renderFrame(state.currentFrame);
    }
}

function stepBackward() {
    pausePlayback();
    if (state.currentFrame > 0) {
        state.currentFrame--;
        renderFrame(state.currentFrame);
    }
}

function renderFrame(index) {
    const frame = state.frames[index];
    const domBars = container.children;
    
    // DOM güncelleme
    for (let i = 0; i < domBars.length; i++) {
        if (frame.bars[i]) {
            domBars[i].style.height = frame.bars[i].height;
            domBars[i].style.backgroundColor = frame.bars[i].backgroundColor;
        }
    }
    
    comparisonsLabel.innerText = frame.comparisons;

    // İlerleme durumunu göster (Opsiyonel)
    // statusLabel.innerText = `Adım: ${index + 1} / ${frames.length}`;
}

function updatePlayPauseIcon() {
    playPauseBtn.innerHTML = state.isPlaying ? "&#10074;&#10074;" : "&#9658;"; // Pause : Play
    playPauseBtn.title = state.isPlaying ? "Durdur" : "Oynat";
}

// Kıyaslama Modunu Başlatma
async function startComparison() {
    if (state.isSorting) return;
    toggleButtons(true);
    togglePlaybackControls(false); // Kıyaslama modunda adım adım ilerleme kapalı
    statusLabel.innerText = "Kıyaslama Yapılıyor...";
    container.innerHTML = "";
    timeElapsedLabel.innerText = "-";
    container.classList.add("comparison-mode");
    algoTitle.innerText = "Kıyaslama Modu";
    algoDesc.innerText = "Tüm algoritmalar aynı dizi üzerinde yarışıyor. Hangisinin daha hızlı bitirdiğini gözlemleyebilirsiniz.";

    const algos = ['bubble', 'selection', 'insertion', 'quick', 'merge', 'heap', 'shell', 'radix', 'cocktail', 'gnome', 'comb', 'counting', 'bitonic', 'pancake', 'oddeven', 'cycle', 'timsort', 'introsort', 'dualpivotquick', 'threewaymerge', 'threewayquick', 'circlesort', 'oddevenmerge', 'msdradix', 'treesort', 'strandsort', 'ternaryheap', 'splaysort', 'bucketsort', 'pigeonholesort', 'flashsort', 'americanflagsort', 'beadsort', 'binaryradixsort', 'proxmapsort', 'interpolationsort', 'byteradixsort', 'skasort'];
    const baseArray = [];
    // Kıyaslama için daha küçük bir dizi oluştur (32 eleman - Bitonic için 2'nin kuvveti)
    for(let i=0; i<32; i++) baseArray.push(Math.floor(Math.random() * 90) + 5);

    const promises = algos.map(async (algo) => {
        // Her algoritma için DOM yapısı oluştur
        const wrapper = document.createElement("div");
        wrapper.className = "algo-container";
        
        const title = document.createElement("h3");
        title.innerText = algo.toUpperCase();
        
        const stats = document.createElement("p");
        stats.innerText = "Karşılaştırma: 0";
        
        const timeStat = document.createElement("p");
        timeStat.innerText = "Süre: 0ms";
        
        const subContainer = document.createElement("div");
        subContainer.className = "sub-array-container";
        
        // Çubukları oluştur
        const localArray = [...baseArray];
        localArray.forEach(val => {
            const bar = document.createElement("div");
            bar.className = "bar";
            bar.style.height = `${val * 1.5}px`; // Daha küçük ölçek
            bar.style.width = "8px";
            bar.style.backgroundColor = "var(--color-primary)";
            subContainer.appendChild(bar);
        });

        wrapper.appendChild(title);
        wrapper.appendChild(stats);
        wrapper.appendChild(timeStat);
        wrapper.appendChild(subContainer);
        container.appendChild(wrapper);

        // İstatistik güncelleme fonksiyonu
        let localCount = 0;
        const onCompare = () => {
            localCount++;
            stats.innerText = `Karşılaştırma: ${localCount}`;
        };

        // Algoritmayı çalıştır
        const bars = subContainer.children;
        const startTime = performance.now();
        if (algo === 'bubble') await Algos.bubbleSort(localArray, bars, onCompare);
        else if (algo === 'selection') await Algos.selectionSort(localArray, bars, onCompare);
        else if (algo === 'quick') await Algos.quickSort(localArray, 0, localArray.length - 1, bars, onCompare);
        else if (algo === 'merge') await Algos.mergeSort(localArray, 0, localArray.length - 1, bars, onCompare);
        else if (algo === 'insertion') await Algos.insertionSort(localArray, bars, onCompare);
        else if (algo === 'heap') await Algos.heapSort(localArray, bars, onCompare);
        else if (algo === 'shell') await Algos.shellSort(localArray, bars, onCompare);
        else if (algo === 'radix') await Algos.radixSort(localArray, bars, onCompare);
        else if (algo === 'cocktail') await Algos.cocktailSort(localArray, bars, onCompare);
        else if (algo === 'gnome') await Algos.gnomeSort(localArray, bars, onCompare);
        else if (algo === 'comb') await Algos.combSort(localArray, bars, onCompare);
        else if (algo === 'counting') await Algos.countingSort(localArray, bars, onCompare);
        else if (algo === 'bitonic') await Algos.bitonicSort(localArray, bars, onCompare);
        else if (algo === 'pancake') await Algos.pancakeSort(localArray, bars, onCompare);
        else if (algo === 'oddeven') await Algos.oddEvenSort(localArray, bars, onCompare);
        else if (algo === 'cycle') await Algos.cycleSort(localArray, bars, onCompare);
        else if (algo === 'timsort') await Algos.timSort(localArray, bars, onCompare);
        else if (algo === 'introsort') await Algos.introSort(localArray, bars, onCompare);
        else if (algo === 'dualpivotquick') await Algos.dualPivotQuickSort(localArray, 0, localArray.length - 1, bars, onCompare);
        else if (algo === 'threewaymerge') await Algos.threeWayMergeSort(localArray, 0, localArray.length - 1, bars, onCompare);
        else if (algo === 'threewayquick') await Algos.threeWayQuickSort(localArray, 0, localArray.length - 1, bars, onCompare);
        else if (algo === 'circlesort') await Algos.circleSort(localArray, bars, onCompare);
        else if (algo === 'oddevenmerge') await Algos.oddEvenMergeSort(localArray, bars, onCompare);
        else if (algo === 'msdradix') await Algos.msdRadixSort(localArray, bars, onCompare);
        else if (algo === 'treesort') await Algos.treeSort(localArray, bars, onCompare);
        else if (algo === 'strandsort') await Algos.strandSort(localArray, bars, onCompare);
        else if (algo === 'ternaryheap') await AdvancedAlgos.ternaryHeapSort(localArray, bars, onCompare);
        else if (algo === 'splaysort') await AdvancedAlgos.splaySort(localArray, bars, onCompare);
        else if (algo === 'bucketsort') await LinearAlgos.bucketSort(localArray, bars, onCompare);
        else if (algo === 'pigeonholesort') await LinearAlgos.pigeonholeSort(localArray, bars, onCompare);
        else if (algo === 'flashsort') await LinearAlgos.flashSort(localArray, bars, onCompare);
        else if (algo === 'americanflagsort') await LinearAlgos.americanFlagSort(localArray, bars, onCompare);
        else if (algo === 'beadsort') await LinearAlgos.beadSort(localArray, bars, onCompare);
        else if (algo === 'binaryradixsort') await LinearAlgos.binaryRadixSort(localArray, bars, onCompare);
        else if (algo === 'proxmapsort') await LinearAlgos.proxmapSort(localArray, bars, onCompare);
        else if (algo === 'interpolationsort') await LinearAlgos.interpolationSort(localArray, bars, onCompare);
        else if (algo === 'byteradixsort') await LinearAlgos.byteRadixSort(localArray, bars, onCompare);
        else if (algo === 'skasort') await LinearAlgos.skaSort(localArray, bars, onCompare);
        const endTime = performance.now();
        timeStat.innerText = `Süre: ${(endTime - startTime).toFixed(2)}ms`;
    });

    await Promise.all(promises);
    
    statusLabel.innerText = "Tamamlandı!";
    toggleButtons(false);
}

// Sayfa yüklendiğinde ilk diziyi oluştur
generateBtn.addEventListener("click", () => generateArray());
bestCaseBtn.addEventListener("click", () => generateArray('sorted'));
worstCaseBtn.addEventListener("click", () => generateArray('reversed'));
window.onload = () => generateArray();

themeSelector.addEventListener("change", (e) => {
    // Önceki tema sınıflarını temizle
    document.body.classList.remove("theme-default", "theme-forest", "theme-ocean", "theme-sunset");
    // Yeni sınıfı ekle
    document.body.classList.add(`theme-${e.target.value}`);
});
sizeInput.addEventListener("input", () => generateArray());
loadCustomBtn.addEventListener("click", loadCustomArray);

// Event Listeners for Playback
stepBackwardBtn.addEventListener("click", stepBackward);
stepForwardBtn.addEventListener("click", stepForward);
playPauseBtn.addEventListener("click", () => {
    if (state.isPlaying) pausePlayback();
    else startPlayback();
});

// HTML'deki onclick eventlerinin modül içindeki fonksiyonlara erişebilmesi için window nesnesine atama yapıyoruz
window.startSort = startSort;
window.startComparison = startComparison;