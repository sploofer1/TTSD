chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "download") {
        chrome.downloads.download({
            url: request.url,
            filename: request.filename,
            saveAs: false 
        }, (downloadId) => {
            if (chrome.runtime.lastError) {
                console.error("Ошибка скачивания:", chrome.runtime.lastError);
            }
        });
    }
});