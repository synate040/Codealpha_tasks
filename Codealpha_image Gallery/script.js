/**
 * MODERN IMAGE GALLERY - PROFESSIONAL JAVASCRIPT
 * Refactored with ES6+, modular architecture, and enhanced features
 */

class ImageGalleryPro {
    constructor() {
        // Core state
        this.currentImageIndex = 0;
        this.currentFilter = 'all';
        this.currentFolder = 'all';
        this.visibleImages = [];
        this.allImages = [];
        this.isZoomed = false;
        this.favorites = new Set();
        this.searchQuery = '';
        this.sortBy = 'date-desc';
        
        // Settings with defaults
        this.settings = {
            gridColumns: 3,
            imageSize: 'medium',
            animationSpeed: 'normal',
            showImageInfo: false,
            enableZoom: true,
            autoPlay: false
        };
        
        // Slideshow
        this.slideshowInterval = null;
        
        // Initialize
        this.init();
    }

    /**
     * Initialize the gallery
     */
    init() {
        this.setupElements();
        this.setupEventListeners();
        this.loadSettings();
        this.loadFavorites();
        this.setupDarkMode();
        this.updateAllImages();
        this.updateVisibleImages();
        this.updateResultsCount();
    }

    /**
     * Setup DOM element references
     */
    setupElements() {
        // Gallery elements
        this.galleryGrid = document.getElementById('gallery-grid');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.emptyState = document.getElementById('empty-state');
        
        // Lightbox elements
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightbox-image');
        this.lightboxImageContainer = document.querySelector('.lightbox-image-container');
        this.imageLoader = document.querySelector('.image-loader');
        this.lightboxTitle = document.getElementById('lightbox-title');
        this.lightboxDescription = document.getElementById('lightbox-description');
        this.imageMeta = document.getElementById('image-meta');
        this.imageCategory = document.getElementById('image-category');
        this.imageDimensions = document.getElementById('image-dimensions');
        this.imageDate = document.getElementById('image-date');
        this.lightboxFavoriteBtn = document.getElementById('lightbox-favorite-btn');
        
        // Navigation
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.closeBtn = document.querySelector('.close-lightbox');
        
        // Controls
        this.zoomBtn = document.getElementById('zoom-btn');
        this.infoBtn = document.getElementById('info-btn');
        this.downloadBtn = document.getElementById('download-btn');
        this.shareBtn = document.getElementById('share-btn');
        this.deleteBtn = document.getElementById('delete-btn');
        
        // Filter and search
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('search-input');
        this.clearSearchBtn = document.getElementById('clear-search');
        this.sortSelect = document.getElementById('sort-select');
        this.folderSelect = document.getElementById('folder-select');
        this.resultsCount = document.getElementById('results-count');
        
        // Header buttons
        this.uploadBtn = document.getElementById('upload-btn');
        this.favoritesBtn = document.getElementById('favorites-btn');
        this.favoritesCount = document.querySelector('.favorites-count');
        this.settingsBtn = document.getElementById('settings-btn');
        
        // Settings panel
        this.settingsPanel = document.getElementById('settings-panel');
        this.closeSettingsBtn = document.getElementById('close-settings');
        
        // Upload modal
        this.uploadModal = document.getElementById('upload-modal');
        this.closeUploadBtn = document.getElementById('close-upload');
        this.uploadArea = document.getElementById('upload-area');
        this.fileInput = document.getElementById('file-input');
        this.browseBtn = document.getElementById('browse-btn');
        this.uploadPreview = document.getElementById('upload-preview');
        
        // Theme toggle
        this.themeToggle = document.getElementById('theme-toggle');
        
        // Toast container
        this.toastContainer = document.getElementById('toast-container');
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Gallery items
        this.galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            const favoriteBtn = item.querySelector('.favorite-icon');
            
            img.addEventListener('click', () => this.openLightbox(index));
            favoriteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleFavorite(item);
            });
        });

        // Lightbox navigation
        this.prevBtn?.addEventListener('click', () => this.navigateImage(-1));
        this.nextBtn?.addEventListener('click', () => this.navigateImage(1));
        this.closeBtn?.addEventListener('click', () => this.closeLightbox());
        
        // Lightbox backdrop click
        this.lightbox?.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.closeLightbox();
        });

        // Lightbox controls
        this.zoomBtn?.addEventListener('click', () => this.toggleZoom());
        this.infoBtn?.addEventListener('click', () => this.toggleImageInfo());
        this.downloadBtn?.addEventListener('click', () => this.downloadImage());
        this.shareBtn?.addEventListener('click', () => this.shareImage());
        this.deleteBtn?.addEventListener('click', () => this.deleteImage());
        this.lightboxFavoriteBtn?.addEventListener('click', () => this.toggleCurrentFavorite());

        // Image click for zoom
        this.lightboxImage?.addEventListener('click', () => {
            if (this.settings.enableZoom) this.toggleZoom();
        });

        // Fix image loading on load
        this.lightboxImage?.addEventListener('load', () => {
            this.lightboxImage.classList.add('loaded');
            if (this.imageLoader) {
                this.imageLoader.classList.remove('loading');
            }
        });

        this.lightboxImage?.addEventListener('error', () => {
            if (this.imageLoader) {
                this.imageLoader.classList.remove('loading');
            }
            console.error('Failed to load image');
        });

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.filterImages(btn));
        });

        // Search functionality
        this.searchInput?.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.updateVisibleImages();
        });

        this.clearSearchBtn?.addEventListener('click', () => {
            this.searchInput.value = '';
            this.searchQuery = '';
            this.updateVisibleImages();
        });

        // Sort functionality
        this.sortSelect?.addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.sortImages();
        });

        // Folder functionality
        this.folderSelect?.addEventListener('change', (e) => {
            this.currentFolder = e.target.value;
            this.updateVisibleImages();
        });

        // Header buttons
        this.uploadBtn?.addEventListener('click', () => this.openUploadModal());
        this.favoritesBtn?.addEventListener('click', () => this.showFavorites());
        this.settingsBtn?.addEventListener('click', () => this.openSettings());
        
        // Settings panel
        this.closeSettingsBtn?.addEventListener('click', () => this.closeSettings());
        this.setupSettingsListeners();

        // Upload modal
        this.closeUploadBtn?.addEventListener('click', () => this.closeUploadModal());
        this.uploadModal?.addEventListener('click', (e) => {
            if (e.target === this.uploadModal) this.closeUploadModal();
        });
        
        // Upload functionality
        this.browseBtn?.addEventListener('click', () => this.fileInput.click());
        this.fileInput?.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Drag and drop
        this.uploadArea?.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea?.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea?.addEventListener('drop', (e) => this.handleDrop(e));

        // Theme toggle
        this.themeToggle?.addEventListener('click', () => this.toggleTheme());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch gestures
        this.setupTouchGestures();
    }

    /**
     * Setup settings panel listeners
     */
    setupSettingsListeners() {
        const gridColumnsSelect = document.getElementById('grid-columns');
        const imageSizeSelect = document.getElementById('image-size');
        const animationSpeedSelect = document.getElementById('animation-speed');
        const showImageInfoCheckbox = document.getElementById('show-image-info');
        const enableZoomCheckbox = document.getElementById('enable-zoom');
        const autoPlayCheckbox = document.getElementById('auto-play');
        const clearFavoritesBtn = document.getElementById('clear-favorites');
        const resetSettingsBtn = document.getElementById('reset-settings');

        gridColumnsSelect?.addEventListener('change', (e) => {
            this.settings.gridColumns = e.target.value;
            this.updateGridLayout();
            this.saveSettings();
        });

        imageSizeSelect?.addEventListener('change', (e) => {
            this.settings.imageSize = e.target.value;
            this.updateImageSize();
            this.saveSettings();
        });

        animationSpeedSelect?.addEventListener('change', (e) => {
            this.settings.animationSpeed = e.target.value;
            this.updateAnimationSpeed();
            this.saveSettings();
        });

        showImageInfoCheckbox?.addEventListener('change', (e) => {
            this.settings.showImageInfo = e.target.checked;
            this.saveSettings();
        });

        enableZoomCheckbox?.addEventListener('change', (e) => {
            this.settings.enableZoom = e.target.checked;
            if (this.zoomBtn) {
                this.zoomBtn.style.display = this.settings.enableZoom ? 'flex' : 'none';
            }
            this.saveSettings();
        });

        autoPlayCheckbox?.addEventListener('change', (e) => {
            this.settings.autoPlay = e.target.checked;
            if (this.settings.autoPlay && this.lightbox.classList.contains('active')) {
                this.startSlideshow();
            } else {
                this.stopSlideshow();
            }
            this.saveSettings();
        });

        clearFavoritesBtn?.addEventListener('click', () => this.clearAllFavorites());
        resetSettingsBtn?.addEventListener('click', () => this.resetSettings());
    }

    /**
     * Setup touch gestures for mobile
     */
    setupTouchGestures() {
        let touchStartX = 0;
        let touchEndX = 0;

        this.lightbox?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        this.lightbox?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }

    /**
     * Handle swipe gestures
     */
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.navigateImage(1);
            } else {
                this.navigateImage(-1);
            }
        }
    }

    /**
     * Handle keyboard navigation
     */
    handleKeyboard(e) {
        if (this.lightbox.classList.contains('active')) {
            switch(e.key) {
                case 'ArrowLeft':
                    this.navigateImage(-1);
                    break;
                case 'ArrowRight':
                    this.navigateImage(1);
                    break;
                case 'Escape':
                    this.closeLightbox();
                    break;
                case '+':
                case '=':
                    this.toggleZoom();
                    break;
            }
        }
        
        // Close modals with Escape
        if (e.key === 'Escape') {
            if (this.settingsPanel.classList.contains('active')) {
                this.closeSettings();
            }
            if (this.uploadModal.classList.contains('active')) {
                this.closeUploadModal();
            }
        }
    }

    /**
     * Update all images array and apply filters
     */
    updateAllImages() {
        this.allImages = Array.from(this.galleryItems);
    }

    /**
     * Update visible images based on filters and search
     */
    updateVisibleImages() {
        this.visibleImages = this.allImages.filter(item => {
            // Filter by category
            const matchesFilter = this.currentFilter === 'all' || 
                                 item.dataset.category === this.currentFilter;
            
            // Filter by search
            const name = item.dataset.name.toLowerCase();
            const category = item.dataset.category.toLowerCase();
            const matchesSearch = name.includes(this.searchQuery) || 
                                 category.includes(this.searchQuery);
            
            // Check if hidden
            const isVisible = !item.classList.contains('hidden');
            
            return matchesFilter && matchesSearch && isVisible;
        });

        // Update UI
        this.updateGalleryDisplay();
        this.updateResultsCount();
    }

    /**
     * Update gallery display based on visible images
     */
    updateGalleryDisplay() {
        this.allImages.forEach(item => {
            if (this.visibleImages.includes(item)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });

        // Show/hide empty state
        if (this.visibleImages.length === 0) {
            this.emptyState.style.display = 'block';
        } else {
            this.emptyState.style.display = 'none';
        }
    }

    /**
     * Update results count display
     */
    updateResultsCount() {
        const count = this.visibleImages.length;
        this.resultsCount.innerHTML = `Showing <strong>${count}</strong> item${count !== 1 ? 's' : ''}`;
    }

    /**
     * Filter images by category
     */
    filterImages(btn) {
        // Update active button
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update filter
        this.currentFilter = btn.dataset.filter;
        
        // Animate and update
        this.animateFilterChange();
    }

    /**
     * Animate filter change
     */
    animateFilterChange() {
        this.galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = 'fadeIn 0.5s ease forwards';
            }, index * 50);
        });

        setTimeout(() => {
            this.updateVisibleImages();
        }, 100);
    }

    /**
     * Sort images
     */
    sortImages() {
        const sortedItems = Array.from(this.galleryItems).sort((a, b) => {
            const aName = a.dataset.name.toLowerCase();
            const bName = b.dataset.name.toLowerCase();
            const aDate = new Date(a.dataset.date);
            const bDate = new Date(b.dataset.date);

            switch (this.sortBy) {
                case 'date-desc':
                    return bDate - aDate;
                case 'date-asc':
                    return aDate - bDate;
                case 'name-asc':
                    return aName.localeCompare(bName);
                case 'name-desc':
                    return bName.localeCompare(aName);
                default:
                    return 0;
            }
        });

        // Reorder DOM
        sortedItems.forEach(item => {
            this.galleryGrid.appendChild(item);
        });

        this.updateAllImages();
        this.updateVisibleImages();
        this.showToast('Images sorted successfully', 'info');
    }

    /**
     * Search images
     */
    searchImages() {
        this.updateVisibleImages();
    }

    /**
     * Open lightbox
     */
    openLightbox(index) {
        const item = this.allImages[index];
        if (!this.visibleImages.includes(item)) return;

        this.currentImageIndex = this.visibleImages.indexOf(item);
        
        const img = item.querySelector('img');
        const title = item.dataset.name;
        const description = item.querySelector('.overlay p').textContent;
        const category = item.dataset.category;
        const isVideo = category === 'video';

        // Update text info first
        this.lightboxTitle.textContent = title;
        this.lightboxDescription.textContent = description;

        // Update meta info
        this.imageCategory.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        this.imageDimensions.textContent = isVideo ? 'Video' : '800 x 600';
        this.imageDate.textContent = new Date(item.dataset.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Update favorite button
        const itemId = this.getItemId(item);
        if (this.favorites.has(itemId)) {
            this.lightboxFavoriteBtn.classList.add('active');
        } else {
            this.lightboxFavoriteBtn.classList.remove('active');
        }

        // Show/hide info based on settings
        if (this.settings.showImageInfo) {
            this.imageMeta.style.display = 'flex';
        } else {
            this.imageMeta.style.display = 'none';
        }

        // Show loader
        if (this.imageLoader) {
            this.imageLoader.classList.add('loading');
        }

        // Check if it's a video
        if (isVideo) {
            // Create video player
            this.showVideoPlayer(img.src, title);
        } else {
            // Show image - simplified approach
            this.lightboxImage.classList.remove('loaded');
            this.lightboxImage.style.display = 'block';
            
            // Direct load - browser handles it
            this.lightboxImage.src = img.src.replace('/400/300', '/800/600');
            
            // The load event listener will handle showing/hiding loader
        }

        // Show lightbox
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Start slideshow if enabled
        if (this.settings.autoPlay) {
            this.startSlideshow();
        }
    }

    /**
     * Show video player
     */
    showVideoPlayer(posterUrl, title) {
        // Remove existing video if any
        const existingVideo = this.lightboxImageContainer.querySelector('video');
        if (existingVideo) {
            existingVideo.remove();
        }

        // Hide image
        this.lightboxImage.style.display = 'none';

        // Create video element
        const video = document.createElement('video');
        video.className = 'lightbox-image loaded';
        video.controls = true;
        video.autoplay = false;
        video.poster = posterUrl;
        video.style.maxWidth = '100%';
        video.style.maxHeight = '80vh';
        video.style.borderRadius = 'var(--radius-lg)';

        // For demo purposes, use a sample video URL
        video.innerHTML = `
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
            Your browser does not support the video tag.
        `;

        // Add to container
        this.lightboxImageContainer.appendChild(video);

        // Hide loader when video can play
        video.addEventListener('loadeddata', () => {
            if (this.imageLoader) {
                this.imageLoader.classList.remove('loading');
            }
        });

        video.addEventListener('error', () => {
            if (this.imageLoader) {
                this.imageLoader.classList.remove('loading');
            }
            this.showToast('Failed to load video', 'error');
        });
    }

    /**
     * Close lightbox
     */
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
        this.isZoomed = false;
        this.lightboxImage.classList.remove('zoomed');
        this.lightboxImage.classList.remove('loaded');
        
        // Remove video if exists
        const video = this.lightboxImageContainer.querySelector('video');
        if (video) {
            video.pause();
            video.remove();
        }
        
        this.stopSlideshow();
    }

    /**
     * Navigate between images in lightbox
     */
    navigateImage(direction) {
        if (this.visibleImages.length === 0) return;

        this.currentImageIndex += direction;

        if (this.currentImageIndex < 0) {
            this.currentImageIndex = this.visibleImages.length - 1;
        } else if (this.currentImageIndex >= this.visibleImages.length) {
            this.currentImageIndex = 0;
        }

        const currentItem = this.visibleImages[this.currentImageIndex];
        const img = currentItem.querySelector('img');
        const title = currentItem.dataset.name;
        const description = currentItem.querySelector('.overlay p').textContent;
        const category = currentItem.dataset.category;
        const isVideo = category === 'video';

        // Reset zoom
        if (this.isZoomed) {
            this.isZoomed = false;
            this.lightboxImage.classList.remove('zoomed');
        }

        // Show loader
        if (this.imageLoader) {
            this.imageLoader.classList.add('loading');
        }

        // Fade out current content
        this.lightboxImage.classList.remove('loaded');
        const existingVideo = this.lightboxImageContainer.querySelector('video');
        if (existingVideo) {
            existingVideo.pause();
            existingVideo.remove();
        }
        
        setTimeout(() => {
            this.lightboxTitle.textContent = title;
            this.lightboxDescription.textContent = description;
            
            this.imageCategory.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            this.imageDimensions.textContent = isVideo ? 'Video' : '800 x 600';
            this.imageDate.textContent = new Date(currentItem.dataset.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Update favorite button
            const itemId = this.getItemId(currentItem);
            if (this.favorites.has(itemId)) {
                this.lightboxFavoriteBtn.classList.add('active');
            } else {
                this.lightboxFavoriteBtn.classList.remove('active');
            }

            if (isVideo) {
                // Load video
                this.showVideoPlayer(img.src, title);
            } else {
                // Load image - simplified
                this.lightboxImage.style.display = 'block';
                this.lightboxImage.src = img.src.replace('/400/300', '/800/600');
                this.lightboxImage.alt = img.alt;
            }
        }, 100);
    }

    /**
     * Toggle zoom
     */
    toggleZoom() {
        if (!this.settings.enableZoom) return;
        
        this.isZoomed = !this.isZoomed;
        this.lightboxImage.classList.toggle('zoomed');
    }

    /**
     * Toggle image info
     */
    toggleImageInfo() {
        if (this.imageMeta.style.display === 'none' || !this.imageMeta.style.display) {
            this.imageMeta.style.display = 'flex';
        } else {
            this.imageMeta.style.display = 'none';
        }
    }

    /**
     * Download current image
     */
    downloadImage() {
        const link = document.createElement('a');
        link.href = this.lightboxImage.src;
        link.download = `${this.lightboxTitle.textContent.replace(/\s+/g, '-')}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showToast('Image downloaded successfully', 'success');
    }

    /**
     * Share current image
     */
    async shareImage() {
        const shareData = {
            title: this.lightboxTitle.textContent,
            text: this.lightboxDescription.textContent,
            url: this.lightboxImage.src
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                this.showToast('Image shared successfully', 'success');
            } catch (err) {
                if (err.name !== 'AbortError') {
                    this.copyToClipboard(this.lightboxImage.src);
                }
            }
        } else {
            this.copyToClipboard(this.lightboxImage.src);
        }
    }

    /**
     * Copy text to clipboard
     */
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Image URL copied to clipboard', 'success');
        } catch (err) {
            // Fallback for older browsers
            const dummy = document.createElement('textarea');
            document.body.appendChild(dummy);
            dummy.value = text;
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);
            this.showToast('Image URL copied to clipboard', 'success');
        }
    }

    /**
     * Delete current image
     */
    deleteImage() {
        if (!confirm('Are you sure you want to delete this image?')) return;

        const currentItem = this.visibleImages[this.currentImageIndex];
        currentItem.style.animation = 'fadeOut 0.3s ease forwards';
        
        setTimeout(() => {
            currentItem.classList.add('hidden');
            this.updateVisibleImages();
            
            if (this.visibleImages.length === 0) {
                this.closeLightbox();
            } else {
                if (this.currentImageIndex >= this.visibleImages.length) {
                    this.currentImageIndex = this.visibleImages.length - 1;
                }
                this.navigateImage(0);
            }
            
            this.showToast('Image deleted successfully', 'success');
        }, 300);
    }

    /**
     * Get unique ID for an item
     */
    getItemId(item) {
        return `${item.dataset.category}-${item.dataset.name}`;
    }

    /**
     * Toggle favorite for gallery item
     */
    toggleFavorite(item) {
        const favoriteBtn = item.querySelector('.favorite-icon');
        const itemId = this.getItemId(item);
        
        if (this.favorites.has(itemId)) {
            this.favorites.delete(itemId);
            favoriteBtn.classList.remove('active');
        } else {
            this.favorites.add(itemId);
            favoriteBtn.classList.add('active');
        }
        
        this.saveFavorites();
        this.updateFavoritesCount();
    }

    /**
     * Toggle favorite for current lightbox image
     */
    toggleCurrentFavorite() {
        const currentItem = this.visibleImages[this.currentImageIndex];
        this.toggleFavorite(currentItem);
        
        // Update lightbox button
        const itemId = this.getItemId(currentItem);
        if (this.favorites.has(itemId)) {
            this.lightboxFavoriteBtn.classList.add('active');
        } else {
            this.lightboxFavoriteBtn.classList.remove('active');
        }
    }

    /**
     * Show only favorite images
     */
    showFavorites() {
        if (this.favorites.size === 0) {
            this.showToast('No favorites yet. Click the heart icon on images to add them!', 'info');
            return;
        }

        // Toggle favorites view
        const isFavoritesView = this.favoritesBtn.classList.contains('active');
        
        if (isFavoritesView) {
            // Show all
            this.favoritesBtn.classList.remove('active');
            this.allImages.forEach(item => {
                if (item.classList.contains('hidden-by-favorites')) {
                    item.classList.remove('hidden-by-favorites');
                }
            });
        } else {
            // Show only favorites
            this.favoritesBtn.classList.add('active');
            this.allImages.forEach(item => {
                const itemId = this.getItemId(item);
                if (!this.favorites.has(itemId)) {
                    item.classList.add('hidden-by-favorites');
                } else {
                    item.classList.remove('hidden-by-favorites');
                }
            });
        }
        
        this.updateVisibleImages();
    }

    /**
     * Update favorites count display
     */
    updateFavoritesCount() {
        this.favoritesCount.textContent = this.favorites.size;
    }

    /**
     * Clear all favorites
     */
    clearAllFavorites() {
        if (!confirm('Are you sure you want to clear all favorites?')) return;
        
        this.favorites.clear();
        this.saveFavorites();
        this.updateFavoritesCount();
        
        // Remove active class from all favorite buttons
        document.querySelectorAll('.favorite-icon').forEach(btn => {
            btn.classList.remove('active');
        });
        
        this.lightboxFavoriteBtn?.classList.remove('active');
        this.showToast('All favorites cleared', 'info');
    }

    /**
     * Start slideshow
     */
    startSlideshow() {
        this.stopSlideshow();
        this.slideshowInterval = setInterval(() => {
            this.navigateImage(1);
        }, 3000);
    }

    /**
     * Stop slideshow
     */
    stopSlideshow() {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
        }
    }

    /**
     * Open settings panel
     */
    openSettings() {
        this.settingsPanel.classList.add('active');
    }

    /**
     * Close settings panel
     */
    closeSettings() {
        this.settingsPanel.classList.remove('active');
    }

    /**
     * Update grid layout
     */
    updateGridLayout() {
        const columns = {
            '2': 'repeat(auto-fill, minmax(350px, 1fr))',
            '3': 'repeat(auto-fill, minmax(300px, 1fr))',
            '4': 'repeat(auto-fill, minmax(250px, 1fr))',
            '5': 'repeat(auto-fill, minmax(200px, 1fr))'
        };
        
        this.galleryGrid.style.gridTemplateColumns = columns[this.settings.gridColumns];
    }

    /**
     * Update image size
     */
    updateImageSize() {
        this.galleryItems.forEach(item => {
            item.classList.remove('small', 'medium', 'large');
            item.classList.add(this.settings.imageSize);
        });
    }

    /**
     * Update animation speed
     */
    updateAnimationSpeed() {
        this.galleryItems.forEach(item => {
            item.classList.remove('fast', 'normal', 'slow');
            item.classList.add(this.settings.animationSpeed);
        });
    }

    /**
     * Reset settings to default
     */
    resetSettings() {
        if (!confirm('Reset all settings to default?')) return;
        
        this.settings = {
            gridColumns: 3,
            imageSize: 'medium',
            animationSpeed: 'normal',
            showImageInfo: false,
            enableZoom: true,
            autoPlay: false
        };
        
        this.saveSettings();
        this.applySettings();
        this.showToast('Settings reset to default', 'info');
    }

    /**
     * Apply settings to UI
     */
    applySettings() {
        document.getElementById('grid-columns').value = this.settings.gridColumns;
        document.getElementById('image-size').value = this.settings.imageSize;
        document.getElementById('animation-speed').value = this.settings.animationSpeed;
        document.getElementById('show-image-info').checked = this.settings.showImageInfo;
        document.getElementById('enable-zoom').checked = this.settings.enableZoom;
        document.getElementById('auto-play').checked = this.settings.autoPlay;

        this.updateGridLayout();
        this.updateImageSize();
        this.updateAnimationSpeed();
        
        if (this.zoomBtn) {
            this.zoomBtn.style.display = this.settings.enableZoom ? 'flex' : 'none';
        }
    }

    /**
     * Save settings to localStorage
     */
    saveSettings() {
        localStorage.setItem('gallerySettings', JSON.stringify(this.settings));
    }

    /**
     * Load settings from localStorage
     */
    loadSettings() {
        const saved = localStorage.getItem('gallerySettings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
            this.applySettings();
        }
    }

    /**
     * Save favorites to localStorage
     */
    saveFavorites() {
        localStorage.setItem('galleryFavorites', JSON.stringify([...this.favorites]));
    }

    /**
     * Load favorites from localStorage
     */
    loadFavorites() {
        const saved = localStorage.getItem('galleryFavorites');
        if (saved) {
            this.favorites = new Set(JSON.parse(saved));
            this.updateFavoritesCount();
            
            // Apply active class to favorite buttons
            this.galleryItems.forEach(item => {
                const itemId = this.getItemId(item);
                if (this.favorites.has(itemId)) {
                    item.querySelector('.favorite-icon').classList.add('active');
                }
            });
        }
    }

    /**
     * Setup dark mode
     */
    setupDarkMode() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
        }
    }

    /**
     * Toggle dark mode
     */
    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        this.showToast(`${isDark ? 'Dark' : 'Light'} mode activated`, 'info');
    }

    /**
     * Open upload modal
     */
    openUploadModal() {
        this.uploadModal.classList.add('active');
    }

    /**
     * Close upload modal
     */
    closeUploadModal() {
        this.uploadModal.classList.remove('active');
        this.uploadPreview.innerHTML = '';
    }

    /**
     * Handle file select
     */
    handleFileSelect(e) {
        const files = e.target.files;
        this.handleFiles(files);
    }

    /**
     * Handle drag over
     */
    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('drag-over');
    }

    /**
     * Handle drag leave
     */
    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('drag-over');
    }

    /**
     * Handle drop
     */
    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        this.handleFiles(files);
    }

    /**
     * Handle files (upload preview)
     */
    handleFiles(files) {
        this.uploadPreview.innerHTML = '';
        
        Array.from(files).forEach((file, index) => {
            if (!file.type.startsWith('image/')) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="Preview ${index + 1}">
                    <button class="remove-preview" onclick="this.parentElement.remove()">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                `;
                this.uploadPreview.appendChild(previewItem);
            };
            reader.readAsDataURL(file);
        });
        
        this.showToast(`${files.length} image(s) ready to upload`, 'success');
    }

    /**
     * Show toast notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        this.toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.gallery = new ImageGalleryPro();
});

// Lazy loading for images - Disabled for better loading
// Images will load immediately since we're using loading="eager"
document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    galleryImages.forEach(img => {
        // Ensure images are visible
        img.style.opacity = '1';
        
        // Handle load errors
        img.onerror = function() {
            console.warn('Failed to load image:', this.src);
            // Try to reload with a different URL
            if (!this.dataset.retried) {
                this.dataset.retried = 'true';
                const newSeed = Math.random().toString(36).substring(7);
                this.src = `https://picsum.photos/400/300?random=${newSeed}`;
            }
        };
    });
});
