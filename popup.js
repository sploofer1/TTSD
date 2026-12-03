document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('stickerGrid');
    const countSpan = document.getElementById('count');
    const clearBtn = document.getElementById('clearBtn');

    function renderStickers() {
        chrome.storage.local.get({ tiktokStickers: [] }, (result) => {
            const stickers = result.tiktokStickers;
            countSpan.textContent = stickers.length;
            grid.innerHTML = '';

            if (stickers.length === 0) {
                grid.innerHTML = '<div class="empty-message">Медиа не найдено.<br>Откройте чат или комментарии в TikTok.</div>';
                return;
            }

            stickers.forEach((url, index) => {
                const div = document.createElement('div');
                div.className = 'sticker-item';
                div.title = "Нажмите, чтобы скачать";
                
                const delay = Math.min(index * 0.05, 0.5); 
                div.style.animationDelay = `${delay}s`;

                const img = document.createElement('img');
                img.src = url;
                
                img.onerror = () => {
                    div.style.opacity = '0.3';
                    div.title = "Ссылка устарела";
                };

                div.appendChild(img);

                div.addEventListener('click', () => {
                    const cleanUrl = url.replace(/&amp;/g, '&');
                    
                    let ext = 'webp'; 
                    try {
                        const urlWithoutParams = cleanUrl.split('?')[0];
                        if (urlWithoutParams.includes('.')) {
                            let rawExt = urlWithoutParams.split('.').pop().toLowerCase();
                            ext = (rawExt === 'awebp') ? 'webp' : rawExt; 
                        }
                    } catch (e) {
                        console.error("Ошибка парсинга URL", e);
                    }

                    const filename = `tiktok_media_${Date.now()}_${index}.${ext}`;
                    
                    chrome.runtime.sendMessage({ 
                        action: "download", 
                        url: cleanUrl, 
                        filename: filename 
                    });
                });

                grid.appendChild(div);
            });
        });
    }

    clearBtn.addEventListener('click', () => {
        chrome.storage.local.set({ tiktokStickers: [] }, renderStickers);
    });

    renderStickers();
});