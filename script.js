document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const resultsDiv = document.getElementById('results');
    let dictionaryData = [];

    // ডাটাবেস লোড করা (data.json ফাইল থেকে)
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                // ফাইল খুঁজে না পেলে বা লোড না হলে এরর দেখাবে
                throw new Error('Failed to load dictionary data. Make sure data.json is in the same folder.');
            }
            return response.json();
        })
        .then(data => {
            dictionaryData = data;
            console.log(`Dictionary data loaded. Total words: ${dictionaryData.length}`);
            resultsDiv.innerHTML = `<p class="initial-message" style="color:#004c99;">ডিকশনারি লোড হয়েছে। মোট ${dictionaryData.length}টি শব্দ সার্চের জন্য প্রস্তুত।</p>`;
        })
        .catch(error => {
            resultsDiv.innerHTML = `<p style="color: red; text-align: center;">ডাটা লোড হচ্ছে না: ${error.message}</p>`;
        });

    // সার্চ ফাংশন
    const searchDictionary = () => {
        const query = searchInput.value.trim().toLowerCase();

        if (query.length < 1) {
            resultsDiv.innerHTML = '<p class="initial-message">অনুগ্রহ করে শব্দটি টাইপ করুন।</p>';
            return;
        }

        // ডাটাবেসে শব্দের জন্য খোঁজা
        const foundWords = dictionaryData.filter(item => 
            // টাইপ করা শব্দটি দিয়ে শুরু হয় এমন সব শব্দ খুঁজবে
            item.word.toLowerCase().startsWith(query)
        );

        displayResults(foundWords, query);
    };

    // ফলাফল দেখানো
    const displayResults = (words, query) => {
        resultsDiv.innerHTML = ''; // আগের ফলাফল মুছে দেওয়া

        if (words.length === 0) {
            resultsDiv.innerHTML = `<p class="initial-message">"${query}" এর জন্য কোনো ফলাফল পাওয়া যায়নি।</p>`;
            return;
        }

        words.forEach(item => {
            const entryHtml = `
                <div class="word-entry">
                    <div class="word-title">
                        <h2>${item.word}</h2>
                        <span class="part-of-speech">${item.part_of_speech}</span>
                        <button class="audio-button" onclick="playAudio('${item.audio_link}')">
                            <i class="fas fa-volume-up"></i>
                        </button>
                    </div>
                    <p class="ipa">/${item.ipa}/</p>
                    <p class="bangla-meaning">অর্থ: ${item.meaning_bangla}</p>
                    
                    <div class="example">
                        <p class="example-en"><strong>উদাহরণ:</strong> ${item.example_english}</p>
                        <p class="example-bn">(${item.example_bangla})</p>
                    </div>
                </div>
            `;
            resultsDiv.innerHTML += entryHtml;
        });
    };

    // এন্টার প্রেস বা বাটনে ক্লিক করলে সার্চ শুরু
    searchButton.addEventListener('click', searchDictionary);
    searchInput.addEventListener('input', searchDictionary); // টাইপ করার সাথে সাথে ফলাফল দেখানোর জন্য
});

// সাউন্ড বাজানোর জন্য ফাংশন
function playAudio(audioLink) {
    if (audioLink && audioLink.startsWith('placeholder')) {
        alert('অডিও ফাইলটি এখনো যোগ করা হয়নি। অডিও পেতে হলে "placeholder_link_*.mp3" পরিবর্তন করে আসল MP3 লিঙ্ক দিন।');
    } else {
        // এখানে আপনার আসল অডিও প্লে করার কোড যোগ করতে হবে
        // যেমন: new Audio(audioLink).play();
        alert(`অডিও বাজছে: ${audioLink}`);
    }
}