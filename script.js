/**
 * DWG Converter Pro - Professional JavaScript
 * منصة احترافية لتحويل وإدارة المشاريع
 */

function escapeHtml(value) {
    const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };

    return String(value).replace(/[&<>"']/g, character => entities[character]);
}

// ===================================
// DOM Content Loaded
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoadingScreen();
    initNavbar();
    initMobileMenu();
    initHeroAnimations();
    initFileUpload();
    initConversionOptions();
    initThemeToggle();
    initLanguageToggle();
    initBatchProcessing();
    initAutoDeleteNotice();
    initKeyboardShortcuts();
    initProjects();
    initAIAssistant();
    initGitLab();
    initSettings();
    initScrollEffects();
    initAnimations();
    initDWGViewer();
    initDownloadSource();
    initLoginSystem();
});

// ===================================
// Loading Screen
// ===================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 1500);
        });
    }
}

// ===================================
// Navbar
// ===================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// Mobile Menu
// ===================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
        });
        
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
}

// ===================================
// Hero Animations
// ===================================
function initHeroAnimations() {
    // Animate stats numbers
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateNumber(target, count);
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// ===================================
// File Upload
// ===================================
function initFileUpload() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const filesContainer = document.getElementById('filesContainer');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const convertAllBtn = document.getElementById('convertAllBtn');
    
    if (uploadZone && fileInput) {
        // Click to upload
        uploadZone.addEventListener('click', function() {
            fileInput.click();
        });
        
        // Drag and drop
        uploadZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            uploadZone.style.borderColor = 'var(--primary-color)';
            uploadZone.style.background = 'rgba(102, 126, 234, 0.02)';
        });
        
        uploadZone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            uploadZone.style.borderColor = '';
            uploadZone.style.background = '';
        });
        
        uploadZone.addEventListener('drop', function(e) {
            e.preventDefault();
            uploadZone.style.borderColor = '';
            uploadZone.style.background = '';
            
            const files = e.dataTransfer.files;
            handleFiles(files);
        });
        
        fileInput.addEventListener('change', function() {
            handleFiles(fileInput.files);
        });
    }
    
    function handleFiles(files) {
        const filesContainer = document.getElementById('filesContainer');
        if (!filesContainer) return;
        
        // Remove empty state if exists
        const emptyState = filesContainer.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        Array.from(files).forEach(file => {
            if (file.name.match(/\.(dwg|dxf|dwf)$/i)) {
                const fileItem = createFileItem(file);
                filesContainer.appendChild(fileItem);
            }
        });
        
        updateFilesCount();
    }
    
    function createFileItem(file) {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.innerHTML = `
            <div class="file-item-icon">
                <i class="fas fa-file-code"></i>
            </div>
            <div class="file-item-info">
                <span class="file-name">${escapeHtml(file.name)}</span>
                <span class="file-size">${formatFileSize(file.size)}</span>
            </div>
            <div class="file-item-actions">
                <button class="file-action-btn convert" title="تحويل">
                    <i class="fas fa-exchange-alt"></i>
                </button>
                <button class="file-action-btn remove" title="حذف">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
            <div class="file-progress">
                <div class="file-progress-bar"></div>
            </div>
        `;
        
        // Add event listeners
        const convertBtn = div.querySelector('.convert');
        const removeBtn = div.querySelector('.remove');
        
        convertBtn.addEventListener('click', function() {
            convertFile(file, div);
        });
        
        removeBtn.addEventListener('click', function() {
            div.remove();
            updateFilesCount();
            checkEmptyState();
        });
        
        return div;
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    function convertFile(file, element) {
        const progressBar = element.querySelector('.file-progress-bar');
        const convertBtn = element.querySelector('.convert');
        
        convertBtn.disabled = true;
        convertBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        let progress = 0;
        const progressInterval = setInterval(function() {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                
                // Simulate conversion complete
                setTimeout(function() {
                    element.classList.add('converted');
                    convertBtn.innerHTML = '<i class="fas fa-check"></i>';
                    convertBtn.disabled = false;
                    
                    // Add download button
                    const downloadBtn = document.createElement('button');
                    downloadBtn.className = 'file-action-btn download';
                    downloadBtn.title = 'تحميل';
                    downloadBtn.innerHTML = '<i class="fas fa-download"></i>';
                    downloadBtn.addEventListener('click', function() {
                        downloadConvertedFile(file.name);
                    });
                    element.querySelector('.file-item-actions').appendChild(downloadBtn);
                }, 500);
            }
            progressBar.style.width = progress + '%';
        }, 200);
    }
    
    function downloadConvertedFile(fileName) {
        // Simulate download
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName.replace(/\.[^/.]+$/, '') + '.pdf';
        link.click();
        
        showNotification('تم تحميل الملف بنجاح', 'success');
    }
    
    function updateFilesCount() {
        const filesContainer = document.getElementById('filesContainer');
        if (!filesContainer) return;
        
        const fileCount = filesContainer.querySelectorAll('.file-item').length;
        const filesHeader = document.querySelector('.files-header h4');
        if (filesHeader) {
            filesHeader.innerHTML = `<i class="fas fa-file-alt"></i> الملفات (${fileCount})`;
        }
    }
    
    function checkEmptyState() {
        const filesContainer = document.getElementById('filesContainer');
        if (!filesContainer) return;
        
        if (filesContainer.querySelectorAll('.file-item').length === 0) {
            filesContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-folder-open"></i>
                    <p>لم يتم رفع أي ملفات بعد</p>
                </div>
            `;
            updateFilesCount();
        }
    }
    
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function() {
            const filesContainer = document.getElementById('filesContainer');
            if (filesContainer) {
                filesContainer.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-folder-open"></i>
                        <p>لم يتم رفع أي ملفات بعد</p>
                    </div>
                `;
                updateFilesCount();
            }
        });
    }
    
    if (convertAllBtn) {
        convertAllBtn.addEventListener('click', function() {
            const fileItems = document.querySelectorAll('.file-item:not(.converted)');
            if (fileItems.length === 0) {
                showNotification('لا توجد ملفات للتحويل', 'warning');
                return;
            }
            
            fileItems.forEach((item, index) => {
                setTimeout(function() {
                    const fileName = item.querySelector('.file-name').textContent;
                    convertFile({ name: fileName, size: 1024000 }, item);
                }, index * 500);
            });
        });
    }
}

// ===================================
// Conversion Options
// ===================================
function initConversionOptions() {
    const qualitySelect = document.getElementById('qualitySelect');
    const paperSelect = document.getElementById('paperSelect');
    const orientationSelect = document.getElementById('orientationSelect');
    const colorSelect = document.getElementById('colorSelect');
    
    // Save options to localStorage
    const options = ['qualitySelect', 'paperSelect', 'orientationSelect', 'colorSelect'];
    
    options.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            // Load saved option
            const savedOption = localStorage.getItem(id);
            if (savedOption) {
                element.value = savedOption;
            }
            
            // Save option on change
            element.addEventListener('change', function() {
                localStorage.setItem(id, this.value);
            });
        }
    });
}

// ===================================
// Theme Toggle (Dark Mode)
// ===================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-mode');
        updateThemeIcon(true);
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDark = document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
            showNotification(isDark ? 'تم تفعيل الوضع الداكن' : 'تم تفعيل الوضع الفاتح', 'success');
        });
    }
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            const isDark = e.matches;
            document.body.classList.toggle('dark-mode', isDark);
            updateThemeIcon(isDark);
        }
    });
}

function updateThemeIcon(isDark) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    }
}

// ===================================
// Language Toggle (Arabic/English)
// ===================================
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    
    // Load saved language
    const savedLang = localStorage.getItem('language') || 'ar';
    
    if (langToggle) {
        // Update button text based on current language
        updateLangButton(savedLang);
        
        langToggle.addEventListener('click', function() {
            const currentLang = document.documentElement.getAttribute('lang');
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            
            document.documentElement.setAttribute('lang', newLang);
            document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
            
            localStorage.setItem('language', newLang);
            updateLangButton(newLang);
            
            showNotification(newLang === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English', 'success');
        });
    }
}

function updateLangButton(lang) {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const langText = langToggle.querySelector('.lang-text');
        if (langText) {
            langText.textContent = lang === 'ar' ? 'EN' : 'عربي';
        }
    }
}

// ===================================
// Auto-Delete Policy Notice
// ===================================
function initAutoDeleteNotice() {
    const notice = document.getElementById('autoDeleteNotice');
    const closeBtn = document.getElementById('closeDeleteNotice');
    
    // Check if notice was already dismissed
    const noticeDismissed = localStorage.getItem('autoDeleteNoticeDismissed');
    
    if (notice && !noticeDismissed) {
        // Show notice after 2 seconds
        setTimeout(function() {
            notice.style.display = 'flex';
        }, 2000);
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                notice.style.display = 'none';
                localStorage.setItem('autoDeleteNoticeDismissed', 'true');
            });
        }
        
        // Auto hide after 10 seconds
        setTimeout(function() {
            if (notice) {
                notice.style.display = 'none';
            }
        }, 12000);
    }
}

// ===================================
// Keyboard Shortcuts
// ===================================
function initKeyboardShortcuts() {
    const shortcutsHint = document.getElementById('shortcutsHint');
    const shortcutsHelp = document.getElementById('shortcutsHelp');
    const shortcutsOverlay = document.getElementById('shortcutsOverlay');
    const closeShortcuts = document.getElementById('closeShortcuts');
    
    // Toggle shortcuts help
    function toggleShortcuts(show) {
        if (shortcutsHelp && shortcutsOverlay) {
            if (show) {
                shortcutsHelp.classList.add('active');
                shortcutsOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                shortcutsHelp.classList.remove('active');
                shortcutsOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    }
    
    if (shortcutsHint) {
        shortcutsHint.addEventListener('click', function() {
            toggleShortcuts(true);
        });
    }
    
    if (shortcutsOverlay) {
        shortcutsOverlay.addEventListener('click', function() {
            toggleShortcuts(false);
        });
    }
    
    if (closeShortcuts) {
        closeShortcuts.addEventListener('click', function() {
            toggleShortcuts(false);
        });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Don't trigger shortcuts when typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
            return;
        }
        
        // Ctrl + O - Open upload
        if (e.ctrlKey && e.key === 'o') {
            e.preventDefault();
            const fileInput = document.getElementById('fileInput');
            if (fileInput) fileInput.click();
        }
        
        // Ctrl + Enter - Start conversion
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            const convertAllBtn = document.getElementById('convertAllBtn');
            if (convertAllBtn) convertAllBtn.click();
        }
        
        // Ctrl + D - Toggle dark mode
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) themeToggle.click();
        }
        
        // Ctrl + L - Toggle language
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            const langToggle = document.getElementById('langToggle');
            if (langToggle) langToggle.click();
        }
        
        // Escape - Close modals
        if (e.key === 'Escape') {
            toggleShortcuts(false);
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        // / - Quick search
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            const projectSearch = document.getElementById('projectSearch');
            if (projectSearch) {
                projectSearch.focus();
                projectSearch.scrollIntoView({ behavior: 'smooth' });
            }
        }
        
        // ? - Show shortcuts
        if (e.key === '?' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            toggleShortcuts(true);
        }
    });
}

// ===================================
// Batch Processing
// ===================================
function initBatchProcessing() {
    const batchDropZone = document.getElementById('batchDropZone');
    const batchFileInput = document.getElementById('batchFileInput');
    const batchFilesContainer = document.getElementById('batchFilesContainer');
    const clearBatchBtn = document.getElementById('clearBatchBtn');
    const startBatchBtn = document.getElementById('startBatchBtn');
    
    let batchFiles = [];
    let isConverting = false;
    
    if (batchDropZone && batchFileInput) {
        // Click to upload
        batchDropZone.addEventListener('click', function() {
            batchFileInput.click();
        });
        
        // Drag and drop
        batchDropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            batchDropZone.style.borderColor = 'var(--primary-color)';
            batchDropZone.style.background = 'rgba(102, 126, 234, 0.02)';
        });
        
        batchDropZone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            batchDropZone.style.borderColor = '';
            batchDropZone.style.background = '';
        });
        
        batchDropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            batchDropZone.style.borderColor = '';
            batchDropZone.style.background = '';
            
            const files = e.dataTransfer.files;
            handleBatchFiles(files);
        });
        
        batchFileInput.addEventListener('change', function() {
            handleBatchFiles(batchFileInput.files);
        });
    }
    
    function handleBatchFiles(files) {
        if (isConverting) {
            showNotification('جاري التحويل حالياً، يرجى الانتظار', 'warning');
            return;
        }
        
        if (batchFiles.length >= 100) {
            showNotification('الحد الأقصى هو 100 ملف', 'warning');
            return;
        }
        
        Array.from(files).forEach(file => {
            if (file.name.match(/\.(dwg|dxf|dwf)$/i) && !batchFiles.some(f => f.name === file.name)) {
                if (batchFiles.length < 100) {
                    batchFiles.push(file);
                    addBatchFileItem(file, batchFiles.length - 1);
                }
            }
        });
        
        updateBatchStats();
        batchFileInput.value = '';
    }
    
    function addBatchFileItem(file, index) {
        const batchFilesContainer = document.getElementById('batchFilesContainer');
        if (!batchFilesContainer) return;
        
        // Remove empty state if exists
        const emptyState = batchFilesContainer.querySelector('.batch-empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        const fileItem = document.createElement('div');
        fileItem.className = 'batch-file-item';
        fileItem.id = `batch-file-${index}`;
        fileItem.innerHTML = `
            <div class="batch-file-icon">
                <i class="fas fa-file-code"></i>
            </div>
            <div class="batch-file-info">
                <span class="batch-file-name">${file.name}</span>
                <span class="batch-file-size">${formatFileSize(file.size)}</span>
            </div>
            <div class="batch-file-progress">
                <div class="batch-file-progress-bar" id="batch-progress-${index}"></div>
            </div>
            <div class="batch-file-status pending" id="batch-status-${index}">
                <i class="fas fa-clock"></i>
                <span>قيد الانتظار</span>
            </div>
            <div class="batch-file-actions">
                <button class="batch-file-action" title="إزالة" onclick="removeBatchFile(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
                <button class="batch-file-action" title="تحويل" onclick="convertBatchFile(${index})">
                    <i class="fas fa-exchange-alt"></i>
                </button>
            </div>
        `;
        
        batchFilesContainer.appendChild(fileItem);
    }
    
    function updateBatchStats() {
        const batchTotal = document.getElementById('batchTotal');
        const batchCompleted = document.getElementById('batchCompleted');
        const batchPending = document.getElementById('batchPending');
        
        if (batchTotal) batchTotal.textContent = batchFiles.length;
        
        const completed = batchFiles.filter(f => f.status === 'completed').length;
        if (batchCompleted) batchCompleted.textContent = completed;
        
        const pending = batchFiles.length - completed;
        if (batchPending) batchPending.textContent = pending;
        
        // Update progress bar
        const progressFill = document.getElementById('batchProgressFill');
        const progressText = document.getElementById('batchProgressText');
        
        const progress = batchFiles.length > 0 ? (completed / batchFiles.length) * 100 : 0;
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (progressText) progressText.textContent = `${Math.round(progress)}%`;
    }
    
    window.removeBatchFile = function(index) {
        if (isConverting) {
            showNotification('جاري التحويل حالياً، لا يمكن الحذف الآن', 'warning');
            return;
        }
        
        const fileItem = document.getElementById(`batch-file-${index}`);
        if (fileItem) {
            fileItem.remove();
        }
        
        batchFiles = batchFiles.filter((f, i) => i !== index);
        
        // Renumber remaining files
        const fileItems = document.querySelectorAll('.batch-file-item');
        fileItems.forEach((item, newIndex) => {
            item.id = `batch-file-${newIndex}`;
            const removeBtn = item.querySelector('[title="إزالة"]');
            const convertBtn = item.querySelector('[title="تحويل"]');
            if (removeBtn) removeBtn.setAttribute('onclick', `removeBatchFile(${newIndex})`);
            if (convertBtn) convertBtn.setAttribute('onclick', `convertBatchFile(${newIndex})`);
        });
        
        updateBatchStats();
        checkBatchEmptyState();
    };
    
    window.convertBatchFile = function(index) {
        if (isConverting) {
            showNotification('جاري التحويل الجماعي، لا يمكن التحويل الفردي الآن', 'warning');
            return;
        }
        
        const file = batchFiles[index];
        if (!file || file.status === 'completed') return;
        
        const statusElement = document.getElementById(`batch-status-${index}`);
        const progressBar = document.getElementById(`batch-progress-${index}`);
        
        if (statusElement) {
            statusElement.className = 'batch-file-status processing';
            statusElement.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>جاري التحويل...</span>';
        }
        
        let progress = 0;
        const progressInterval = setInterval(function() {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                
                file.status = 'completed';
                
                setTimeout(function() {
                    if (statusElement) {
                        statusElement.className = 'batch-file-status completed';
                        statusElement.innerHTML = '<i class="fas fa-check"></i><span>مكتمل</span>';
                    }
                    if (progressBar) progressBar.style.width = '100%';
                    
                    updateBatchStats();
                    showNotification(`تم تحويل ${file.name} بنجاح`, 'success');
                }, 300);
            }
            if (progressBar) progressBar.style.width = `${progress}%`;
        }, 150);
    };
    
    function checkBatchEmptyState() {
        const batchFilesContainer = document.getElementById('batchFilesContainer');
        if (!batchFilesContainer) return;
        
        if (batchFilesContainer.querySelectorAll('.batch-file-item').length === 0) {
            batchFilesContainer.innerHTML = `
                <div class="batch-empty-state">
                    <i class="fas fa-folder-plus"></i>
                    <p>لم يتم إضافة ملفات بعد</p>
                </div>
            `;
            updateBatchStats();
        }
    }
    
    if (clearBatchBtn) {
        clearBatchBtn.addEventListener('click', function() {
            if (isConverting) {
                showNotification('جاري التحويل حالياً، لا يمكن الحذف الآن', 'warning');
                return;
            }
            
            const batchFilesContainer = document.getElementById('batchFilesContainer');
            if (batchFilesContainer) {
                batchFilesContainer.innerHTML = `
                    <div class="batch-empty-state">
                        <i class="fas fa-folder-plus"></i>
                        <p>لم يتم إضافة ملفات بعد</p>
                    </div>
                `;
                batchFiles = [];
                updateBatchStats();
                showNotification('تم حذف جميع الملفات', 'success');
            }
        });
    }
    
    if (startBatchBtn) {
        startBatchBtn.addEventListener('click', function() {
            if (batchFiles.length === 0) {
                showNotification('لم يتم إضافة أي ملفات', 'warning');
                return;
            }
            
            if (isConverting) {
                showNotification('التحويل الجماعي جارٍ بالفعل', 'warning');
                return;
            }
            
            isConverting = true;
            startBatchBtn.disabled = true;
            startBatchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحويل...';
            
            const pendingFiles = batchFiles.filter(f => f.status !== 'completed');
            
            if (pendingFiles.length === 0) {
                showNotification('جميع الملفات تم تحويلها مسبقاً', 'info');
                isConverting = false;
                startBatchBtn.disabled = false;
                startBatchBtn.innerHTML = '<i class="fas fa-play"></i> بدء التحويل';
                return;
            }
            
            let completedCount = 0;
            const totalPending = pendingFiles.length;
            
            pendingFiles.forEach((file, index) => {
                setTimeout(function() {
                    const fileIndex = batchFiles.indexOf(file);
                    convertBatchFile(fileIndex);
                    
                    completedCount++;
                    
                    if (completedCount === totalPending) {
                        setTimeout(function() {
                            isConverting = false;
                            startBatchBtn.disabled = false;
                            startBatchBtn.innerHTML = '<i class="fas fa-play"></i> بدء التحويل';
                            showNotification(`تم تحويل ${totalPending} ملف بنجاح`, 'success');
                        }, 1000);
                    }
                }, index * 300);
            });
        });
    }
}

// ===================================
// Projects
// ===================================
function initProjects() {
    const projectItems = document.querySelectorAll('.project-item');
    const newProjectBtn = document.getElementById('newProjectBtn');
    const newProjectModal = document.getElementById('newProjectModal');
    const closeModal = document.getElementById('closeModal');
    const cancelProject = document.getElementById('cancelProject');
    
    // Project selection
    projectItems.forEach(item => {
        item.addEventListener('click', function() {
            projectItems.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            updateProjectContent(this);
        });
    });
    
    function updateProjectContent(projectItem) {
        const projectTitle = document.querySelector('.project-title h2');
        const projectMeta = document.querySelector('.project-meta');
        
        if (projectTitle) {
            const icon = projectItem.querySelector('.project-icon i').className;
            const name = projectItem.querySelector('.project-info h4').textContent;
            projectTitle.innerHTML = `<i class="${icon}"></i> ${name}`;
        }
    }
    
    // Modal
    if (newProjectBtn && newProjectModal) {
        newProjectBtn.addEventListener('click', function() {
            newProjectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                newProjectModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        if (cancelProject) {
            cancelProject.addEventListener('click', function() {
                newProjectModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        newProjectModal.addEventListener('click', function(e) {
            if (e.target === newProjectModal) {
                newProjectModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Project filters
    const filterBtns = document.querySelectorAll('.projects-filters .filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterProjects(this.getAttribute('data-filter'));
        });
    });
    
    function filterProjects(filter) {
        const projects = document.querySelectorAll('.project-item');
        projects.forEach(project => {
            if (filter === 'all') {
                project.style.display = 'flex';
            } else {
                // Simulate filtering logic
                project.style.display = 'flex';
            }
        });
    }
    
    // Project search
    const projectSearch = document.getElementById('projectSearch');
    if (projectSearch) {
        projectSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const projects = document.querySelectorAll('.project-item');
            
            projects.forEach(project => {
                const name = project.querySelector('.project-info h4').textContent.toLowerCase();
                if (name.includes(searchTerm)) {
                    project.style.display = 'flex';
                } else {
                    project.style.display = 'none';
                }
            });
        });
    }
    
    // File actions
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.getAttribute('title');
            const fileCard = this.closest('.file-card');
            const fileName = fileCard.querySelector('.file-info h4').textContent;
            
            switch(action) {
                case 'تحويل':
                    showNotification(`جاري تحويل ${fileName}...`, 'info');
                    setTimeout(() => {
                        showNotification(`تم تحويل ${fileName} بنجاح`, 'success');
                        fileCard.classList.add('converted');
                    }, 2000);
                    break;
                case 'تحميل':
                    showNotification(`جاري تحميل ${fileName}...`, 'info');
                    break;
                case 'مشاركة':
                    showNotification('جارٍ إنشاء رابط المشاركة...', 'info');
                    break;
            }
        });
    });
}

// ===================================
// AI Assistant
// ===================================
function initAIAssistant() {
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const chatMessages = document.getElementById('chatMessages');
    const aiFeatures = document.querySelectorAll('.ai-feature');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');
    
    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI response
        setTimeout(function() {
            const response = generateAIResponse(message);
            addMessage(response, 'bot');
        }, 1000);
    }
    
    sendMessageBtn.addEventListener('click', sendMessage);
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    function addMessage(content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        if (type === 'bot') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${content}</p>
                    <span class="message-time">الآن</span>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${content}</p>
                    <span class="message-time">الآن</span>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function generateAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('تحليل') || lowerMessage.includes('analysis')) {
            return generateAnalysisResponse();
        } else if (lowerMessage.includes('تحويل') || lowerMessage.includes('convert')) {
            return 'لتحويل ملفات DWG إلى PDF، يمكنك استخدام قسم المحول في الأعلى. ما عليك سوى سحب الملفات أو اختيارها، ثم النقر على زر التحويل.';
        } else if (lowerMessage.includes('تنظيم') || lowerMessage.includes('organize')) {
            return 'يمكنني مساعدتك في تنظيم ملفاتك. يمكنك إنشاء مجلدات جديدة في قسم المشاريع، أو الضغط على زر "تنظيم حسب النوع" لترتيب الملفات تلقائياً.';
        } else if (lowerMessage.includes('gitlab') || lowerMessage.includes('جيتلاب')) {
            return 'يمكنني مساعدتك في إدارة مستودعات GitLab. يمكنك عرض المستودعات، متابعة الـ Pipelines، ومراجعة Merge Requests من قسم GitLab في القائمة.';
        } else if (lowerMessage.includes('مساعدة') || lowerMessage.includes('help')) {
            return 'أنا هنا لمساعدتك! يمكنني:\n- تحليل ملفاتك ومشاريعك\n- مساعدتك في تحويل الملفات\n- تنظيم ملفاتك\n- الإجابة على أسئلتك حول GitLab\nماذا تريد أن تفعل؟';
        } else {
            return 'أفهم سؤالك. يمكنك سؤالي عن:\n- تحليل المشاريع والملفات\n- تحويل ملفات DWG\n- تنظيم الملفات\n- إدارة GitLab\nكيف يمكنني مساعدتك؟';
        }
    }
    
    function generateAnalysisResponse() {
        return `
            <p>تم تحليل المشروع الحالي بنجاح!</p>
            <div class="analysis-result">
                <div class="analysis-item">
                    <i class="fas fa-file"></i>
                    <div class="item-details">
                        <strong>إجمالي الملفات:</strong> 15
                    </div>
                </div>
                <div class="analysis-item">
                    <i class="fas fa-folder"></i>
                    <div class="item-details">
                        <strong>المجلدات:</strong> 2
                    </div>
                </div>
                <div class="analysis-item">
                    <i class="fas fa-exchange-alt"></i>
                    <div class="item-details">
                        <strong>ملفات DWG:</strong> 8 (قابلة للتحويل)
                    </div>
                </div>
                <div class="analysis-item">
                    <i class="fas fa-file-pdf"></i>
                    <div class="item-details">
                        <strong>ملفات PDF:</strong> 5
                    </div>
                </div>
                <div class="analysis-item">
                    <i class="fas fa-hdd"></i>
                    <div class="item-details">
                        <strong>حجم المشروع:</strong> 256 MB
                    </div>
                </div>
            </div>
        `;
    }
    
    // AI Features
    aiFeatures.forEach(feature => {
        feature.addEventListener('click', function() {
            aiFeatures.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            const featureName = this.getAttribute('data-feature');
            const prompt = `أريد استخدام ميزة ${featureName}`;
            addMessage(prompt, 'user');
            
            setTimeout(function() {
                const responses = {
                    'analysis': 'تم تفعيل ميزة تحليل الملفات. يمكنك اختيار مشروع لتحليله.',
                    'organization': 'تم تفعيل ميزة تنظيم المشاريع. يمكنك اختيار كيفية تنظيم ملفاتك.',
                    'conversion': 'تم تفعيل ميزة اقتراح التحويل. سأقترح عليك أفضل إعدادات التحويل.',
                    'git': 'تم تفعيل ميزة إدارة GitLab. يمكنك عرض مستودعاتك وإدارتها.',
                    'qa': 'تم تفعيل ميزة الأسئلة والأجوبة. اسألني أي سؤال!'
                };
                addMessage(responses[featureName] || 'ميزة جديدة', 'bot');
            }, 500);
        });
    });
    
    // Suggestion chips
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const prompt = this.getAttribute('data-prompt');
            addMessage(prompt, 'user');
            
            setTimeout(function() {
                if (prompt.includes('تحليل')) {
                    addMessage(generateAnalysisResponse(), 'bot');
                } else if (prompt.includes('تنظيم')) {
                    addMessage('جاري تنظيم الملفات حسب النوع...<br><br>تم تنظيم الملفات بنجاح!<br>- مجلد الرسومات المعمارية: 5 ملفات<br>- مجلد الرسومات الإنشائية: 3 ملفات<br>- ملفات PDF: 5 ملفات<br>- ملفات أخرى: 2 ملفات', 'bot');
                } else if (prompt.includes('نسخة')) {
                    addMessage('جاري إنشاء نسخة احتياطية...<br><br>✓ تم إنشاء نسخة احتياطية بنجاح<br>✓ حجم النسخة: 256 MB<br>✓ الموقع: النسخ الاحتياطية/backup_2026-01-18.zip', 'bot');
                } else {
                    addMessage('تم تنفيذ الإجراء بنجاح!', 'bot');
                }
            }, 1000);
        });
    });
}

// ===================================
// GitLab
// ===================================
function initGitLab() {
    const menuItems = document.querySelectorAll('.gitlab-menu .menu-item');
    const disconnectBtn = document.getElementById('disconnectGitlab');
    const refreshBtn = document.getElementById('refreshGitlab');
    const newRepoBtn = document.getElementById('newRepositoryBtn');
    const newIssueBtn = document.getElementById('newIssueBtn');
    
    // Tab navigation
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update menu
            menuItems.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            
            // Update content
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Disconnect GitLab
    if (disconnectBtn) {
        disconnectBtn.addEventListener('click', function() {
            showConfirmation('هل أنت متأكد من فصل الاتصال بـ GitLab؟', function(confirmed) {
                if (confirmed) {
                    showNotification('تم فصل الاتصال بـ GitLab', 'warning');
                }
            });
        });
    }
    
    // Refresh GitLab
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحديث...';
            
            setTimeout(function() {
                refreshBtn.disabled = false;
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> تحديث';
                showNotification('تم تحديث البيانات', 'success');
            }, 2000);
        });
    }
    
    // New Repository
    if (newRepoBtn) {
        newRepoBtn.addEventListener('click', function() {
            showNotification('جارٍ إنشاء مستودع جديد...', 'info');
            setTimeout(function() {
                showNotification('تم إنشاء المستودع بنجاح!', 'success');
            }, 2000);
        });
    }
    
    // New Issue
    if (newIssueBtn) {
        newIssueBtn.addEventListener('click', function() {
            showNotification('جارٍ فتح نموذج Issue جديد...', 'info');
        });
    }
    
    // Repository actions
    const repoActions = document.querySelectorAll('.repository-card .btn');
    repoActions.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            const repoName = this.closest('.repository-card').querySelector('h4').textContent;
            
            if (action === 'Clone') {
                navigator.clipboard.writeText(`git clone https://gitlab.com/dwg-projects/${repoName}.git`);
                showNotification('تم نسخ رابط الـ Clone', 'success');
            } else if (action === 'فتح') {
                window.open('https://gitlab.com/dwg-projects/' + repoName, '_blank');
            }
        });
    });
}

// ===================================
// Settings
// ===================================
function initSettings() {
    const settingsTabs = document.querySelectorAll('.settings-tab');
    const settingsPanels = document.querySelectorAll('.settings-panel');
    
    // Tab navigation
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const settingsId = this.getAttribute('data-settings');
            
            // Update tabs
            settingsTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update panels
            settingsPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === settingsId) {
                    panel.classList.add('active');
                }
            });
        });
    });
    
    // Save settings
    const settingControls = document.querySelectorAll('.setting-control, .toggle input');
    settingControls.forEach(control => {
        control.addEventListener('change', function() {
            const settingName = this.closest('.setting-item')?.querySelector('.setting-info h4')?.textContent || this.id;
            showNotification(`تم حفظ: ${settingName}`, 'success');
        });
    });
}

// ===================================
// Scroll Effects
// ===================================
function initScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===================================
// Animations
// ===================================
function initAnimations() {
    // Initialize reveal animations
    const revealElements = document.querySelectorAll('.feature-card, .service-card, .portfolio-item, .project-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ===================================
// Notifications
// ===================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 9999;
        animation: slideDown 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(function() {
        notification.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'warning': 'exclamation-triangle',
        'error': 'times-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'warning': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        'error': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        'info': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    };
    return colors[type] || colors['info'];
}

function showConfirmation(message, callback) {
    // Remove existing confirmations
    const existingConfirmations = document.querySelectorAll('.confirmation-modal');
    existingConfirmations.forEach(c => c.remove());
    
    // Create confirmation
    const confirmation = document.createElement('div');
    confirmation.className = 'confirmation-modal';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <i class="fas fa-exclamation-triangle"></i>
            <p>${message}</p>
            <div class="confirmation-buttons">
                <button class="btn btn-secondary confirm-no">لا</button>
                <button class="btn btn-primary confirm-yes">نعم</button>
            </div>
        </div>
    `;
    
    confirmation.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    const content = confirmation.querySelector('.confirmation-content');
    content.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
    `;
    
    const icon = confirmation.querySelector('.confirmation-content i');
    icon.style.cssText = `
        font-size: 48px;
        color: #f59e0b;
        margin-bottom: 20px;
    `;
    
    const p = confirmation.querySelector('.confirmation-content p');
    p.style.cssText = `
        font-size: 18px;
        margin-bottom: 25px;
    `;
    
    const buttons = confirmation.querySelector('.confirmation-buttons');
    buttons.style.cssText = `
        display: flex;
        gap: 15px;
        justify-content: center;
    `;
    
    document.body.appendChild(confirmation);
    
    const yesBtn = confirmation.querySelector('.confirm-yes');
    const noBtn = confirmation.querySelector('.confirm-no');
    
    yesBtn.addEventListener('click', function() {
        confirmation.remove();
        if (callback) callback(true);
    });
    
    noBtn.addEventListener('click', function() {
        confirmation.remove();
        if (callback) callback(false);
    });
}

// ===================================
// Add CSS Animations
// ===================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Utility Functions
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other files
window.DWGConverter = {
    showNotification,
    showConfirmation,
    debounce,
    throttle
};

// ===================================
// DWG Viewer
// ===================================
function initDWGViewer() {
    const viewerModal = document.getElementById('dwgViewerModal');
    const closeViewer = document.getElementById('closeDwgViewer');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const fitToScreenBtn = document.getElementById('fitToScreenBtn');
    const downloadDwgBtn = document.getElementById('downloadDwgBtn');
    const dwgSvg = document.getElementById('dwgSvg');
    
    let currentZoom = 1;
    let currentPanX = 0;
    let currentPanY = 0;
    let isDragging = false;
    let startX, startY;
    
    // Close viewer
    if (closeViewer) {
        closeViewer.addEventListener('click', function() {
            viewerModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (viewerModal) {
        viewerModal.addEventListener('click', function(e) {
            if (e.target === viewerModal) {
                viewerModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Zoom controls
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function() {
            currentZoom = Math.min(currentZoom + 0.2, 3);
            updateViewerTransform();
        });
    }
    
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function() {
            currentZoom = Math.max(currentZoom - 0.2, 0.5);
            updateViewerTransform();
        });
    }
    
    if (fitToScreenBtn) {
        fitToScreenBtn.addEventListener('click', function() {
            currentZoom = 1;
            currentPanX = 0;
            currentPanY = 0;
            updateViewerTransform();
        });
    }
    
    // Download from viewer
    if (downloadDwgBtn) {
        downloadDwgBtn.addEventListener('click', function() {
            showNotification('جاري تحميل الملف...', 'info');
        });
    }
    
    // Pan functionality
    const dwgCanvas = document.getElementById('dwgCanvas');
    if (dwgCanvas) {
        dwgCanvas.addEventListener('mousedown', function(e) {
            isDragging = true;
            startX = e.clientX - currentPanX;
            startY = e.clientY - currentPanY;
            dwgCanvas.style.cursor = 'grabbing';
        });
        
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            e.preventDefault();
            currentPanX = e.clientX - startX;
            currentPanY = e.clientY - startY;
            updateViewerTransform();
        });
        
        document.addEventListener('mouseup', function() {
            isDragging = false;
            if (dwgCanvas) dwgCanvas.style.cursor = 'grab';
        });
        
        // Zoom with mouse wheel
        dwgCanvas.addEventListener('wheel', function(e) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            currentZoom = Math.max(0.5, Math.min(3, currentZoom + delta));
            updateViewerTransform();
        });
    }
    
    function updateViewerTransform() {
        if (dwgSvg) {
            dwgSvg.style.transform = `scale(${currentZoom}) translate(${currentPanX / currentZoom}px, ${currentPanY / currentZoom}px)`;
        }
    }
    
    // Layer toggle
    const layerItems = document.querySelectorAll('.layer-item input');
    layerItems.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const layerName = this.nextElementSibling.textContent;
            if (this.checked) {
                showNotification(`تم إظهار طبقة: ${layerName}`, 'info');
            } else {
                showNotification(`تم إخفاء طبقة: ${layerName}`, 'info');
            }
        });
    });
    
    // Open viewer from file cards
    const viewButtons = document.querySelectorAll('.action-btn[title="معاينة"], .file-action-btn[title="معاينة"]');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const fileCard = this.closest('.file-card, .file-item');
            const fileName = fileCard.querySelector('.file-name, .file-info h4')?.textContent || 'مخطط_التصميم.dwg';
            
            if (viewerModal) {
                document.getElementById('viewerFileName').textContent = fileName;
                document.getElementById('propFileName').textContent = fileName;
                viewerModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// ===================================
// Download Source Code
// ===================================
function initDownloadSource() {
    const downloadSourceBtn = document.getElementById('downloadSourceBtn');
    const downloadFilesBtn = document.getElementById('downloadFilesBtn');
    
    if (downloadSourceBtn) {
        downloadSourceBtn.addEventListener('click', function() {
            downloadProjectSource();
        });
    }
    
    if (downloadFilesBtn) {
        downloadFilesBtn.addEventListener('click', function() {
            downloadUploadedFiles();
        });
    }
}

function downloadProjectSource() {
    const btn = document.getElementById('downloadSourceBtn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحضير...';
    }
    
    showNotification('جاري تجهيز الملفات للتحميل...', 'info');
    
    // Simulate file collection and download
    setTimeout(function() {
        if (typeof JSZip !== 'undefined') {
            const zip = new JSZip();
            
            // Add project files (simulated content)
            const projectFiles = {
                'index.html': getFileContent('index.html'),
                'styles.css': getFileContent('styles.css'),
                'script.js': getFileContent('script.js'),
                'manifest.json': getManifestContent()
            };
            
            // Add files to zip
            for (const [filename, content] of Object.entries(projectFiles)) {
                zip.file(filename, content);
            }
            
            // Generate and download zip
            zip.generateAsync({ type: 'blob' })
                .then(function(content) {
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(content);
                    link.download = 'DWG_Converter_Pro_Source.zip';
                    link.click();
                    URL.revokeObjectURL(link.href);
                    
                    showNotification('تم تحميل كود المصدر بنجاح!', 'success');
                    
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = '<i class="fas fa-download"></i> تحميل';
                    }
                })
                .catch(function(error) {
                    console.error('Error creating zip:', error);
                    showNotification('حدث خطأ أثناء إنشاء الملف', 'error');
                    
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = '<i class="fas fa-download"></i> تحميل';
                    }
                });
        } else {
            showNotification('مكتبة JSZip غير متوفرة', 'error');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-download"></i> تحميل';
            }
        }
    }, 1000);
}

function downloadUploadedFiles() {
    const btn = document.getElementById('downloadFilesBtn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الضغط...';
    }
    
    // Get uploaded files
    const fileItems = document.querySelectorAll('.file-item');
    
    if (fileItems.length === 0) {
        showNotification('لا توجد ملفات مرفوعة', 'warning');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-file-archive"></i> ضغط';
        }
        return;
    }
    
    showNotification(`جاري ضغط ${fileItems.length} ملفات...`, 'info');
    
    setTimeout(function() {
        if (typeof JSZip !== 'undefined') {
            const zip = new JSZip();
            const folder = zip.folder('uploaded_files');
            
            // Add each file to zip (simulated)
            fileItems.forEach((item, index) => {
                const fileName = item.querySelector('.file-name')?.textContent || `file_${index + 1}.dwg`;
                folder.file(fileName, `Simulated content for ${fileName}`);
            });
            
            zip.generateAsync({ type: 'blob' })
                .then(function(content) {
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(content);
                    link.download = 'uploaded_files.zip';
                    link.click();
                    URL.revokeObjectURL(link.href);
                    
                    showNotification(`تم ضغط ${fileItems.length} ملفات بنجاح!`, 'success');
                    
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = '<i class="fas fa-file-archive"></i> ضغط';
                    }
                });
        } else {
            showNotification('مكتبة JSZip غير متوفرة', 'error');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-file-archive"></i> ضغط';
            }
        }
    }, 1500);
}

function getFileContent(filename) {
    // In a real application, this would fetch the actual file content
    // For this demo, we return placeholder content
    return `// ${filename} - DWG Converter Pro\n// This is placeholder content for demonstration purposes`;
}

function getManifestContent() {
    return `{
    "name": "DWG Converter Pro",
    "short_name": "DWG Pro",
    "description": "Professional DWG to PDF converter and project management platform",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#667eea",
    "theme_color": "#667eea",
    "icons": [
        {
            "src": "/icon-192.png",
            "sizes": "192x192",
            "type": "image/png"
        },
        {
            "src": "/icon-512.png",
            "sizes": "512x512",
            "type": "image/png"
        }
    ]
}`;
}

// API Key functionality
document.addEventListener('DOMContentLoaded', function() {
    const toggleApiKey = document.getElementById('toggleApiKey');
    const copyApiKey = document.getElementById('copyApiKey');
    const apiKeyInput = document.getElementById('apiKeyInput');
    
    if (toggleApiKey && apiKeyInput) {
        toggleApiKey.addEventListener('click', function() {
            const type = apiKeyInput.getAttribute('type') === 'password' ? 'text' : 'password';
            apiKeyInput.setAttribute('type', type);
            this.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }
    
    if (copyApiKey && apiKeyInput) {
        copyApiKey.addEventListener('click', function() {
            apiKeyInput.select();
            document.execCommand('copy');
            showNotification('تم نسخ مفتاح API', 'success');
        });
    }
});

// ===================================
// Login System
// ===================================
function initLoginSystem() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const loginClose = document.getElementById('loginClose');
    const loginTabs = document.querySelectorAll('.login-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const userProfile = document.getElementById('userProfile');
    const loginButtonNav = document.querySelector('.btn-login');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showLoggedInState();
    }
    
    // Open login modal
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            loginModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close login modal
    if (loginClose) {
        loginClose.addEventListener('click', function() {
            loginModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Tab switching
    loginTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            loginTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            if (tabId === 'login') {
                loginForm.classList.add('active');
                registerForm.classList.remove('active');
            } else {
                loginForm.classList.remove('active');
                registerForm.classList.add('active');
            }
        });
    });
    
    // Toggle password visibility
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (input) {
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                this.querySelector('i').classList.toggle('fa-eye');
                this.querySelector('i').classList.toggle('fa-eye-slash');
            }
        });
    });
    
    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            const rememberMe = this.querySelector('input[type="checkbox"]').checked;
            
            // Simulate login
            showNotification('جاري تسجيل الدخول...', 'info');
            
            setTimeout(function() {
                // Save login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('rememberMe', rememberMe);
                
                loginModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                showLoggedInState();
                showNotification('مرحباً بعودتك! تم تسجيل الدخول بنجاح', 'success');
            }, 1500);
        });
    }
    
    // Register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = this.querySelector('input[type="text"]:nth-of-type(1)').value;
            const lastName = this.querySelector('input[type="text"]:nth-of-type(2)').value;
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('#regPassword').value;
            const confirmPassword = this.querySelector('#regConfirmPassword').value;
            
            if (password !== confirmPassword) {
                showNotification('كلمتا المرور غير متطابقتين', 'error');
                return;
            }
            
            if (password.length < 8) {
                showNotification('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
                return;
            }
            
            // Simulate registration
            showNotification('جاري إنشاء الحساب...', 'info');
            
            setTimeout(function() {
                // Save login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', firstName + ' ' + lastName);
                
                loginModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                showLoggedInState();
                showNotification('مرحباً! تم إنشاء حسابك بنجاح', 'success');
            }, 1500);
        });
    }
    
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showConfirmation('هل أنت متأكد من تسجيل الخروج؟', function(confirmed) {
                if (confirmed) {
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('userEmail');
                    localStorage.removeItem('userName');
                    localStorage.removeItem('rememberMe');
                    
                    showLoggedOutState();
                    showNotification('تم تسجيل الخروج بنجاح', 'success');
                }
            });
        });
    }
    
    // Social login buttons
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList[1];
            showNotification(`جاري الاتصال بـ ${provider}...`, 'info');
            
            setTimeout(function() {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', `user@${provider}.com`);
                localStorage.setItem('userName', `مستخدم ${provider.charAt(0).toUpperCase() + provider.slice(1)}`);
                
                loginModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                showLoggedInState();
                showNotification(`تم تسجيل الدخول عبر ${provider} بنجاح`, 'success');
            }, 2000);
        });
    });
    
    function showLoggedInState() {
        if (loginButtonNav) {
            loginButtonNav.style.display = 'none';
        }
        if (userProfile) {
            userProfile.style.display = 'flex';
            
            // Update user name if available
            const userName = localStorage.getItem('userName');
            if (userName) {
                const nameElement = userProfile.querySelector('.user-name');
                if (nameElement) {
                    nameElement.textContent = userName;
                }
            }
        }
    }
    
    function showLoggedOutState() {
        if (loginButtonNav) {
            loginButtonNav.style.display = 'flex';
        }
        if (userProfile) {
            userProfile.style.display = 'none';
        }
    }
}

// ===================================
// PWA Service Worker Registration
// ===================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed:', err);
            });
    });
}
