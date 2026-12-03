let foundMedia = new Set();

function scanForMedia() {
    const images = document.querySelectorAll('img[alt="sticker"], img[src*="sticker"], img[data-e2e="comment-thumbnail"]');
    
    let hasNew = false;
    
    images.forEach(img => {
        let src = img.src ? img.src.replace(/&amp;/g, '&') : null;
        
        if (src && !foundMedia.has(src)) {
            foundMedia.add(src);
            hasNew = true;
            console.log("TTSD: Найдено медиа!", src); 
        }
    });

    if (hasNew) {
        chrome.storage.local.get({ tiktokStickers: [] }, (result) => {
            const allMedia = Array.from(new Set([...result.tiktokStickers, ...Array.from(foundMedia)]));
            chrome.storage.local.set({ tiktokStickers: allMedia });
        });
    }
}

scanForMedia();

const observer = new MutationObserver(() => {
    scanForMedia();
});
observer.observe(document.documentElement, { childList: true, subtree: true });

setInterval(scanForMedia, 3000);