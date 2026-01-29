console.log("index-card-01.js loaded");

// Set default font to ABCFavorit-Regular on page load
window.addEventListener('DOMContentLoaded', function() {
    const defaultFont = 'ABCFavorit-Regular';
    document.documentElement.style.setProperty('--active-font', defaultFont);
    document.body.style.fontFamily = defaultFont;
    
    document.querySelectorAll('.card-title, .ui-button, .write-textarea, .textblock-text').forEach(el => {
        el.style.fontFamily = defaultFont;
    });
    
    console.log(`Default font set to: ${defaultFont}`);
});

// ========== INTERFACE FUNCTIONS (vom Interface übernommen) ==========

// Load button functionality - font selection dropdown
const loadButton = document.getElementById('load-button');
const fontModal = document.getElementById('font-modal');
const fontOptions = document.querySelectorAll('.font-option');

// Position dropdown relative to Load button
function positionDropdown() {
    const buttonRect = loadButton.getBoundingClientRect();
    fontModal.style.top = buttonRect.bottom + 'px';
    fontModal.style.left = buttonRect.left + 'px';
}

// Toggle dropdown
loadButton.addEventListener('click', function(e) {
    e.stopPropagation();
    
    if (!fontModal.classList.contains('active')) {
        positionDropdown();
        fontModal.classList.add('active');
    } else {
        fontModal.classList.remove('active');
    }
});

// Reposition on window resize
window.addEventListener('resize', function() {
    if (fontModal.classList.contains('active')) {
        positionDropdown();
    }
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    if (!fontModal.contains(e.target) && e.target !== loadButton) {
        fontModal.classList.remove('active');
    }
});

// Select font
fontOptions.forEach(option => {
    option.addEventListener('click', function() {
        const selectedFont = this.getAttribute('data-font');
        
        // Apply font to entire interface
        document.documentElement.style.setProperty('--active-font', selectedFont);
        document.body.style.fontFamily = selectedFont;
        
        // Apply to all elements with specific classes
        document.querySelectorAll('.card-title, .ui-button, .write-textarea, .textblock-text').forEach(el => {
            el.style.fontFamily = selectedFont;
        });
        
        console.log(`Font changed to: ${selectedFont}`);
        
        // Close dropdown
        fontModal.classList.remove('active');
    });
});

// Write button functionality - transforms into expanding textarea
const writeButton = document.getElementById('write-button');
let isTextField = false;
let textarea = null;

writeButton.addEventListener('click', function() {
    if (!isTextField) {
        // Get button position and dimensions
        const buttonRect = writeButton.getBoundingClientRect();
        
        // Create textarea
        textarea = document.createElement('textarea');
        textarea.id = 'write-textarea';
        textarea.className = 'write-textarea';
        textarea.placeholder = 'Start writing...';
        
        // Set position and dimensions dynamically
        textarea.style.position = 'fixed';
        textarea.style.left = buttonRect.left + 'px';
        textarea.style.top = buttonRect.top + 'px';
        textarea.style.width = buttonRect.width + 'px';
        textarea.style.minHeight = buttonRect.height + 'px';
        
        // Hide the button but keep its space
        writeButton.style.visibility = 'hidden';
        
        // Add textarea to body
        document.body.appendChild(textarea);
        
        // Auto-expand function
        function autoExpand() {
            textarea.style.height = 'auto';
            textarea.style.height = Math.max(buttonRect.height, textarea.scrollHeight) + 'px';
        }
        
        // Listen for input to expand vertically
        textarea.addEventListener('input', autoExpand);
        
        // Click outside to close
        function clickOutside(e) {
            if (e.target !== textarea) {
                // Remove textarea
                textarea.remove();
                // Show button again
                writeButton.style.visibility = 'visible';
                // Remove listener
                document.removeEventListener('click', clickOutside);
                isTextField = false;
            }
        }
        
        // Add click outside listener after a short delay
        setTimeout(() => {
            document.addEventListener('click', clickOutside);
        }, 100);
        
        // Focus the textarea
        textarea.focus();
        isTextField = true;
    }
});

// Invert, Outline, and Colorwheel Buttons
document.addEventListener("DOMContentLoaded", () => {

    const html = document.documentElement;
    const invertButton = document.getElementById("invert-button");
    const outlineButton = document.getElementById("outline-button");

    // Toggle outline mode
    if (outlineButton) {
        outlineButton.addEventListener("click", () => {
            html.classList.toggle("outline-mode");
        });
    }

    // Toggle invert mode
    if (invertButton) {
        invertButton.addEventListener("click", () => {
            html.classList.toggle("is-inverted");
        });
    }

    // Color Wheel Button
    const colorPicker = document.getElementById("color-picker");
    const colorWheelBtn = document.getElementById("Colorwheel-Button");

    if (colorPicker && colorWheelBtn) {
        colorWheelBtn.addEventListener("click", () => {
            colorPicker.click();
        });

        colorPicker.addEventListener("input", (e) => {
            html.style.setProperty("--base-color", e.target.value);
        });
    }

});

// ========== TEXTBLOCK RESIZE FUNCTIONALITY (Original behalten) ==========

// Track all textblocks and currently active one
let allTextblocks = [];
let activeTextblock = null;
let textblockCounter = 0; // Start at 0 since no initial textblock
let highestZIndex = 10;

// Helper function to bring textblock to front
function bringToFront(textblock) {
    highestZIndex++;
    textblock.style.zIndex = highestZIndex;
}

// No initial textblock - user must add them

// Add button functionality
const addButton = document.getElementById('add-button');
addButton.addEventListener('click', () => {
    textblockCounter++;
    const newTextblock = createTextblock(textblockCounter);
    document.querySelector('.card-1').appendChild(newTextblock);
    allTextblocks.push(newTextblock);
    setupTextblock(newTextblock);
    
    // Bring new textblock to front
    bringToFront(newTextblock);
});

// Delete button functionality
const deleteButton = document.getElementById('delete-button');
deleteButton.addEventListener('click', () => {
    if (activeTextblock) {
        allTextblocks = allTextblocks.filter(tb => tb !== activeTextblock);
        activeTextblock.remove();
        activeTextblock = null;
    }
});

// Create new textblock element
function createTextblock(number) {
    const textblock = document.createElement('div');
    textblock.className = 'textblock';
    textblock.style.top = (150 + (number - 1) * 50) + 'px';
    textblock.style.left = (100 + (number - 1) * 50) + 'px';

    textblock.innerHTML = `
        <div class="textblock-clip">
            <textarea class="textblock-text" placeholder="Write here…"></textarea>
        </div>
        
        <div class="resize-handle corner tl"></div>
        <div class="resize-handle corner tr"></div>
        <div class="resize-handle corner br"></div>
        <div class="resize-handle corner bl"></div>
        
        <div class="resize-handle edge t"></div>
        <div class="resize-handle edge r"></div>
        <div class="resize-handle edge b"></div>
        <div class="resize-handle edge l"></div>
        
        <div class="textblock-info">
            <span class="info-font">12 pt</span>
            <span class="info-scale">100%</span>
        </div>
    `;

    return textblock;
}


// Setup textblock with all event listeners
function setupTextblock(textblock) {
    const textblockText = textblock.querySelector('.textblock-text');
    const textblockClip = textblock.querySelector('.textblock-clip');
    const textblockInfoFont = textblock.querySelector(".info-font");
    const textblockInfoScale = textblock.querySelector(".info-scale");
    
    const baseFontSizePx = parseFloat(getComputedStyle(textblockText).fontSize);
    const baseWidth = textblock.offsetWidth;
    let scale = 1;
    
    function pxToPt(px) {
        return px * 72 / 96;
    }
    
    function updateTextInfo(currentScale = 1) {
        const fontSizePx = baseFontSizePx * currentScale;
        const fontSizePt = pxToPt(fontSizePx);
        
        textblockInfoFont.textContent = fontSizePt.toFixed(1) + " pt";
        textblockInfoScale.textContent = Math.round(currentScale * 100) + "%";
    }
    
    // Drag functionality
    let isDragging = false;
    let dragStartX, dragStartY, dragStartLeft, dragStartTop;
    
    textblockClip.addEventListener('mousedown', (e) => {
        // Deactivate all textblocks
        allTextblocks.forEach(tb => tb.classList.remove('is-active'));
        
        // Activate this textblock and bring to front
        textblock.classList.add('is-active');
        activeTextblock = textblock;
        bringToFront(textblock);
        
        // Start dragging only if NOT clicking directly on textarea
        if (e.target === textblockText) {
            return;
        }
        
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartLeft = textblock.offsetLeft;
        dragStartTop = textblock.offsetTop;
        
        document.body.style.cursor = 'grabbing';
        e.preventDefault();
        e.stopPropagation();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            
            textblock.style.left = (dragStartLeft + dx) + 'px';
            textblock.style.top = (dragStartTop + dy) + 'px';
        }
    });
    
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            document.body.style.cursor = 'default';
        }
    });
    
    // Activate when clicking on resize handles
    const handles = textblock.querySelectorAll('.resize-handle');
    handles.forEach(handle => {
        handle.addEventListener('mousedown', (e) => {
            // Deactivate all textblocks
            allTextblocks.forEach(tb => tb.classList.remove('is-active'));
            
            // Activate this textblock and bring to front
            textblock.classList.add('is-active');
            activeTextblock = textblock;
            bringToFront(textblock);
            
            let isResizing = true;
            let currentHandle = handle;
            let startX = e.clientX;
            let startY = e.clientY;
            let startWidth = textblock.offsetWidth;
            let startHeight = textblock.offsetHeight;
            let startLeft = textblock.offsetLeft;
            let startTop = textblock.offsetTop;
            
            e.preventDefault();
            e.stopPropagation();
            
            function onMouseMove(e) {
                if (!isResizing) return;
                
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                
                if (currentHandle.classList.contains('br')) {
                    const newWidth = Math.max(100, startWidth + dx);
                    const newHeight = Math.max(100, startHeight + dy);
                    textblock.style.width = newWidth + 'px';
                    textblock.style.height = newHeight + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('bl')) {
                    const newWidth = Math.max(100, startWidth - dx);
                    const newHeight = Math.max(100, startHeight + dy);
                    textblock.style.width = newWidth + 'px';
                    textblock.style.height = newHeight + 'px';
                    textblock.style.left = (startLeft + dx) + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('tr')) {
                    const newWidth = Math.max(100, startWidth + dx);
                    const newHeight = Math.max(100, startHeight - dy);
                    textblock.style.width = newWidth + 'px';
                    textblock.style.height = newHeight + 'px';
                    textblock.style.top = (startTop + dy) + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('tl')) {
                    const newWidth = Math.max(100, startWidth - dx);
                    const newHeight = Math.max(100, startHeight - dy);
                    textblock.style.width = newWidth + 'px';
                    textblock.style.height = newHeight + 'px';
                    textblock.style.left = (startLeft + dx) + 'px';
                    textblock.style.top = (startTop + dy) + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('r')) {
                    const newWidth = Math.max(100, startWidth + dx);
                    textblock.style.width = newWidth + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('l')) {
                    const newWidth = Math.max(100, startWidth - dx);
                    textblock.style.width = newWidth + 'px';
                    textblock.style.left = (startLeft + dx) + 'px';
                    
                    scale = newWidth / baseWidth;
                    textblockText.style.fontSize = (baseFontSizePx * scale) + 'px';
                    updateTextInfo(scale);
                } else if (currentHandle.classList.contains('b')) {
                    const newHeight = Math.max(100, startHeight + dy);
                    textblock.style.height = newHeight + 'px';
                } else if (currentHandle.classList.contains('t')) {
                    const newHeight = Math.max(100, startHeight - dy);
                    textblock.style.height = newHeight + 'px';
                    textblock.style.top = (startTop + dy) + 'px';
                }
            }
            
            function onMouseUp() {
                isResizing = false;
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }
            
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    });
    
    // Activate when typing
    textblockText.addEventListener('focus', () => {
        // Deactivate all textblocks
        allTextblocks.forEach(tb => tb.classList.remove('is-active'));
        
        // Activate this textblock
        textblock.classList.add('is-active');
        activeTextblock = textblock;
    });
    
    // Initialize text info
    updateTextInfo(1);
}

// Deactivate when clicking outside all textblocks
document.addEventListener('click', (e) => {
    const clickedInsideTextblock = allTextblocks.some(tb => tb.contains(e.target));
    if (!clickedInsideTextblock) {
        allTextblocks.forEach(tb => tb.classList.remove('is-active'));
        activeTextblock = null;
    }
});

// All old code has been replaced with new setupTextblock() function above
