// Sample bookmark data 
const bookmarksData = [
    {
        id: 1,
        title: "Frontend Mentor",
        url: "frontendmentor.io",
        fullUrl: "https://frontendmentor.io",
        description: "Improve your front-end coding skills by building real projects. Solve real-world HTML, CSS and JavaScript challenges whilst working to professional designs.",
        tags: ["Practice", "Learning", "Community"],
        views: 47,
        created: "23 Sep",
        lastViewed: "15 Jan",
        icon: "F",
        iconClass: "icon-frontend-mentor",
        archived: false
    },
    {
        id: 2,
        title: "MDN Web Docs",
        url: "developer.mozilla.org",
        fullUrl: "https://developer.mozilla.org",
        description: "The MDN Web Docs site provides information about Open Web technologies including HTML, CSS, and APIs for both Web sites and progressive web apps.",
        tags: ["Reference", "HTML", "CSS", "JavaScript"],
        views: 152,
        created: "24 Sep",
        lastViewed: "10 Jan",
        icon: "M",
        iconClass: "icon-mdn",
        archived: false
    },
    {
        id: 3,
        title: "React Docs",
        url: "react.dev",
        fullUrl: "https://react.dev",
        description: "The library for web and native user interfaces. Build user interfaces out of individual pieces called components.",
        tags: ["JavaScript", "Framework", "Reference"],
        views: 0,
        created: "Never",
        lastViewed: "20 Feb",
        icon: "⚛",
        iconClass: "icon-react",
        archived: false
    },
    {
        id: 4,
        title: "Claude",
        url: "claude.ai",
        fullUrl: "https://claude.ai",
        description: "An AI assistant created by Anthropic that can help with analysis, writing, coding, math, and creative tasks through natural conversation.",
        tags: ["Tools", "AI", "Learning"],
        views: 73,
        created: "23 Sep",
        lastViewed: "18 Feb",
        icon: "★",
        iconClass: "icon-claude",
        archived: false
    },
    {
        id: 5,
        title: "Web.dev",
        url: "web.dev",
        fullUrl: "https://web.dev",
        description: "Guidance to build modern web experiences that work on any browser. Learn about web vitals, PWAs, and more.",
        tags: ["Performance", "Learning", "Tips"],
        views: 15,
        created: "16 Aug",
        lastViewed: "15 Feb",
        icon: "→",
        iconClass: "icon-webdev",
        archived: false
    },
    {
        id: 6,
        title: "Tailwind CSS",
        url: "tailwindcss.com",
        fullUrl: "https://tailwindcss.com",
        description: "A utility-first CSS framework for rapidly building modern websites without ever leaving your HTML.",
        tags: ["CSS", "Framework", "Tools"],
        views: 52,
        created: "19 Sep",
        lastViewed: "12 Feb",
        icon: "~",
        iconClass: "icon-tailwind",
        archived: false
    },
    {
        id: 7,
        title: "Dev.to",
        url: "dev.to",
        fullUrl: "https://dev.to",
        description: "A constructive and inclusive social network for software developers. Share knowledge and grow your career.",
        tags: ["Community", "Learning", "Tips"],
        views: 28,
        created: "22 Sep",
        lastViewed: "14 Feb",
        icon: "DEV",
        iconClass: "icon-devto",
        archived: false
    },
    {
        id: 8,
        title: "JavaScript.info",
        url: "javascript.info",
        fullUrl: "https://javascript.info",
        description: "The Modern JavaScript Tutorial. How it's done now. From the basics to advanced topics with simple, but detailed explanations.",
        tags: ["JavaScript", "Tutorial", "Learning"],
        views: 91,
        created: "18 Sep",
        lastViewed: "16 Feb",
        icon: "A",
        iconClass: "icon-jsinfo",
        archived: false
    },
    {
        id: 9,
        title: "freeCodeCamp",
        url: "freecodecamp.org",
        fullUrl: "https://freecodecamp.org",
        description: "Learn to code for free. Build projects. Earn certifications. An open source community that helps you learn to code with free online courses and certifications.",
        tags: ["Learning", "Tutorial", "Community", "Practice"],
        views: 34,
        created: "21 Sep",
        lastViewed: "13 Feb",
        icon: "A",
        iconClass: "icon-freecodecamp",
        archived: false
    }
];

// State management
let currentView = 'all';
let selectedTags = [];
let searchQuery = '';
let allBookmarks = [...bookmarksData];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderBookmarks();
    renderTags();
    setupEventListeners();
}

// Render bookmarks
function renderBookmarks() {
    const grid = document.getElementById('bookmarks-grid');
    const filteredBookmarks = getFilteredBookmarks();
    
    if (filteredBookmarks.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 40px; color: #9ca3af;">No bookmarks found</div>';
        return;
    }
    
    grid.innerHTML = filteredBookmarks.map(bookmark => `
        <div class="bookmark-card" data-id="${bookmark.id}">
            <div class="card-header">
                <div class="card-icon ${bookmark.iconClass}">${bookmark.icon}</div>
                <div class="card-title-section">
                    <div class="card-title">${bookmark.title}</div>
                    <div class="card-url">${bookmark.url}</div>
                </div>
            </div>
            <div class="card-menu">
                <i class="fas fa-ellipsis-v"></i>
            </div>
            <div class="card-description">${bookmark.description}</div>
            <div class="card-tags">
                ${bookmark.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
            </div>
            <div class="card-footer">
                <div class="card-stats">
                    <div>${bookmark.views} views</div>
                    <div>${bookmark.created} • ${bookmark.lastViewed}</div>
                </div>
                <div class="card-actions">
                    <i class="fas fa-bookmark bookmark-icon"></i>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.bookmark-card').forEach(card => {
        const bookmark = filteredBookmarks.find(b => b.id === parseInt(card.dataset.id));
        if (bookmark) {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.card-menu') && !e.target.closest('.bookmark-icon')) {
                    window.open(bookmark.fullUrl, '_blank');
                    // Increment views
                    bookmark.views++;
                    renderBookmarks();
                }
            });
        }
    });
}

// Get filtered bookmarks based on current filters
function getFilteredBookmarks() {
    let filtered = [...allBookmarks];
    
    // Filter by view (all/archived)
    if (currentView === 'archived') {
        filtered = filtered.filter(b => b.archived);
    } else {
        filtered = filtered.filter(b => !b.archived);
    }
    
    // Filter by selected tags
    if (selectedTags.length > 0) {
        filtered = filtered.filter(bookmark => 
            selectedTags.some(tag => bookmark.tags.includes(tag))
        );
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(bookmark => 
            bookmark.title.toLowerCase().includes(query) ||
            bookmark.url.toLowerCase().includes(query) ||
            bookmark.description.toLowerCase().includes(query)
        );
    }
    
    return filtered;
}

// Render tags sidebar
function renderTags() {
    const tagsList = document.getElementById('tags-list');
    const tagCounts = {};
    
    // Count tags from visible bookmarks
    const visibleBookmarks = currentView === 'archived' 
        ? allBookmarks.filter(b => b.archived)
        : allBookmarks.filter(b => !b.archived);
    
    visibleBookmarks.forEach(bookmark => {
        bookmark.tags.forEach(tag => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
    });
    
    // Sort tags alphabetically
    const sortedTags = Object.keys(tagCounts).sort();
    
    tagsList.innerHTML = sortedTags.map(tag => `
        <div class="tag-item">
            <input type="checkbox" id="tag-${tag}" value="${tag}" ${selectedTags.includes(tag) ? 'checked' : ''}>
            <label for="tag-${tag}">
                <span class="tag-name">${tag}</span>
                <span class="tag-count">${tagCounts[tag]}</span>
            </label>
        </div>
    `).join('');
    
    // Add event listeners to checkboxes
    document.querySelectorAll('#tags-list input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                selectedTags.push(this.value);
            } else {
                selectedTags = selectedTags.filter(t => t !== this.value);
            }
            renderBookmarks();
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            selectedTags = []; // Reset tags when switching views
            document.getElementById('content-title').textContent = 
                currentView === 'archived' ? 'Archived bookmarks' : 'All bookmarks';
            renderTags();
            renderBookmarks();
        });
    });
    
    // Search
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', function() {
        searchQuery = this.value;
        renderBookmarks();
    });
    
    // Add Bookmark button
    document.querySelector('.add-bookmark-btn').addEventListener('click', function() {
        document.getElementById('modal-overlay').classList.add('active');
    });
    
    // Modal close
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Save bookmark
    document.getElementById('save-btn').addEventListener('click', saveBookmark);
    
    // Sort button (placeholder)
    document.querySelector('.sort-btn').addEventListener('click', function() {
        // Toggle sort (you can implement actual sorting logic here)
        alert('Sort functionality - to be implemented');
    });
}

// Close modal
function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    // Clear form
    document.getElementById('bookmark-title').value = '';
    document.getElementById('bookmark-url').value = '';
    document.getElementById('bookmark-description').value = '';
    document.getElementById('bookmark-tags').value = '';
}

// Save new bookmark
function saveBookmark() {
    const title = document.getElementById('bookmark-title').value.trim();
    const url = document.getElementById('bookmark-url').value.trim();
    const description = document.getElementById('bookmark-description').value.trim();
    const tagsInput = document.getElementById('bookmark-tags').value.trim();
    
    if (!title || !url) {
        alert('Please fill in at least title and URL');
        return;
    }
    
    // Parse URL
    let fullUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        fullUrl = 'https://' + url;
    }
    
    // Extract domain from URL
    const urlObj = new URL(fullUrl);
    const domain = urlObj.hostname.replace('www.', '');
    
    // Parse tags
    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(t => t) : [];
    
    // Create new bookmark
    const newBookmark = {
        id: allBookmarks.length + 1,
        title: title,
        url: domain,
        fullUrl: fullUrl,
        description: description || 'No description provided.',
        tags: tags,
        views: 0,
        created: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
        lastViewed: 'Never',
        icon: title.charAt(0).toUpperCase(),
        iconClass: 'icon-frontend-mentor',
        archived: false
    };
    
    allBookmarks.unshift(newBookmark);
    closeModal();
    renderTags();
    renderBookmarks();
}
