// js/main.js

// Navigation data
const navigation = [
    { name: 'Home', href: 'index.html' },
    { name: 'Services', href: 'services.html' },
    { name: 'About', href: 'about.html' },
    { name: 'Contact', href: 'contact.html' },
    { name: 'Portfolio', href: 'portfolio.html' },
    { name: 'Pricing', href: 'pricing.html' },
    { name: 'Health', href: 'health.html' }
];

// Function to load navigation
function loadNavigation() {
    const navContainer = document.getElementById('nav-container');
    if (!navContainer) return;
    
    navContainer.innerHTML = `
        <nav class="bg-white shadow-md">
            <div class="container mx-auto px-4">
                <div class="flex justify-between items-center py-4">
                    <!-- Logo -->
                    <div class="flex items-center">
                        <a href="index.html" class="text-2xl font-bold gradient-text">Future Minds</a>
                    </div>
                    
                    <!-- Desktop Navigation -->
                    <div class="hidden md:flex space-x-8">
                        ${navigation.map(item => `
                            <a href="${item.href}" class="text-gray-700 hover:text-purple-600 font-medium transition duration-300">
                                ${item.name}
                            </a>
                        `).join('')}
                    </div>
                    
                    <!-- Mobile menu button -->
                    <div class="md:hidden">
                        <button id="mobile-menu-button" class="text-gray-700">
                            <i class="fas fa-bars text-xl"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Mobile Navigation -->
                <div id="mobile-menu" class="hidden md:hidden pb-4">
                    ${navigation.map(item => `
                        <a href="${item.href}" class="block py-2 text-gray-700 hover:text-purple-600 font-medium">
                            ${item.name}
                        </a>
                    `).join('')}
                </div>
            </div>
        </nav>
    `;
    
    // Add mobile menu toggle functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Function to load footer
function loadFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (!footerContainer) return;
    
    footerContainer.innerHTML = `
        <footer class="bg-gray-900 text-white">
            <div class="container mx-auto px-4 py-12">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <!-- Company Info -->
                    <div>
                        <h3 class="text-2xl font-bold mb-4">Future Minds</h3>
                        <p class="text-gray-400 mb-4">Empowering mental wellness through innovative design and technology solutions.</p>
                        <div class="flex space-x-4">
                            <a href="https://facebook.com" class="text-gray-400 hover:text-white"><i class="fab fa-facebook text-xl"></i></a>
                            <a href="https://instagram.com" class="text-gray-400 hover:text-white"><i class="fab fa-instagram text-xl"></i></a>
                            <a href="https://linkedin.com" class="text-gray-400 hover:text-white"><i class="fab fa-linkedin text-xl"></i></a>
                            <a href="https://twitter.com" class="text-gray-400 hover:text-white"><i class="fab fa-twitter text-xl"></i></a>
                        </div>
                    </div>
                    
                    <!-- Quick Links -->
                    <div>
                        <h4 class="text-xl font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2">
                            ${navigation.map(item => `
                                <li><a href="${item.href}" class="text-gray-400 hover:text-white">${item.name}</a></li>
                            `).join('')}
                        </ul>
                    </div>
                    
                    <!-- Contact Info -->
                    <div>
                        <h4 class="text-xl font-semibold mb-4">Contact Us</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li class="flex items-center"><i class="fas fa-phone mr-3"></i> 083 422 1619</li>
                            <li class="flex items-center"><i class="fas fa-envelope mr-3"></i> info@futureminds.com</li>
                            <li class="flex items-center"><i class="fab fa-whatsapp mr-3"></i> FutureMinds</li>
                            <li class="flex items-center"><i class="fab fa-instagram mr-3"></i> future_minds21</li>
                        </ul>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; ${new Date().getFullYear()} Future Minds. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
}

// Load navigation and footer on page load
document.addEventListener('DOMContentLoaded', () => {
    loadNavigation();
    loadFooter();
    
    // Load specific page content
    loadPageContent();
});

// Function to determine which page content to load
function loadPageContent() {
    const contentDiv = document.getElementById('content');
    if (!contentDiv) return;
    
    // Get current page name from URL
    const path = window.location.pathname;
    const page = path.split('/').pop();
    
    // Default to home page
    let pageName = 'index.html';
    
    if (page && page !== '') {
        pageName = page;
    }
    
    // Load content based on page
    switch(pageName) {
        case 'services.html':
            loadServicesContent(contentDiv);
            break;
        case 'about.html':
            loadAboutContent(contentDiv);
            break;
        case 'contact.html':
            loadContactContent(contentDiv);
            break;
        case 'portfolio.html':
            loadPortfolioContent(contentDiv);
            break;
        case 'pricing.html':
            loadPricingContent(contentDiv);
            break;
        case 'health.html':
            loadHealthContent(contentDiv);
            break;
        case 'project-details.html':
            loadProjectDetailsContent(contentDiv);
            break;
        default:
            loadHomeContent(contentDiv);
    }
}