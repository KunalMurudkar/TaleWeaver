// TaleWeaver - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initStoryModal();
    initStoryGenerator();
    initTabs();
    initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Story Modal functionality
function initStoryModal() {
    const modal = document.getElementById('story-modal');
    const closeBtn = document.querySelector('.close-modal');
    const readStoryBtns = document.querySelectorAll('.read-story-btn');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const pageIndicator = document.getElementById('page-indicator');
    
    let currentStory = null;
    let currentPage = 0;
    let totalPages = 0;
    
    // Open modal when story button is clicked
    readStoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const storyType = this.getAttribute('data-story');
            openStoryModal(storyType);
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', closeStoryModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeStoryModal();
        }
    });
    
    // Page navigation
    prevPageBtn.addEventListener('click', function() {
        if (currentPage > 0) {
            currentPage--;
            updateStoryPage();
        }
    });
    
    nextPageBtn.addEventListener('click', function() {
        if (currentPage < totalPages - 1) {
            currentPage++;
            updateStoryPage();
        }
    });
    
    function openStoryModal(storyType) {
        currentStory = storyType;
        currentPage = 0;
        
        // Set modal title
        const titles = {
            'school-anxiety': 'The Brave Explorer\'s First Day',
            'fear-dark': 'The Guardian of the Night',
            'making-friends': 'The Friendship Bridge'
        };
        
        document.getElementById('modal-title').textContent = titles[storyType] || 'Story';
        
        // Load story content
        loadStoryContent(storyType);
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Update page
        updateStoryPage();
    }
    
    function closeStoryModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function loadStoryContent(storyType) {
        const storyContainer = document.getElementById('story-pages');
        const storyContent = document.getElementById(storyType + '-story');
        
        if (storyContent) {
            storyContainer.innerHTML = storyContent.innerHTML;
            totalPages = storyContainer.querySelectorAll('.story-page').length;
        }
    }
    
    function updateStoryPage() {
        const pages = document.querySelectorAll('#story-pages .story-page');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show current page
        if (pages[currentPage]) {
            pages[currentPage].classList.add('active');
        }
        
        // Update page indicator
        pageIndicator.textContent = `Page ${currentPage + 1} of ${totalPages}`;
        
        // Update button states
        prevPageBtn.disabled = currentPage === 0;
        nextPageBtn.disabled = currentPage === totalPages - 1;
    }
}

// Story Generator functionality
function initStoryGenerator() {
    const form = document.getElementById('story-form');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    const challengeCards = document.querySelectorAll('.challenge-card');
    const generateBtn = document.querySelector('.generate-story');
    
    let currentStep = 1;
    const totalSteps = 4;
    
    // Step navigation
    nextBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStep = parseInt(this.getAttribute('data-next'));
            if (validateCurrentStep() && nextStep <= totalSteps) {
                goToStep(nextStep);
            }
        });
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const prevStep = parseInt(this.getAttribute('data-prev'));
            if (prevStep >= 1) {
                goToStep(prevStep);
            }
        });
    });
    
    // Challenge selection
    challengeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selection from all cards
            challengeCards.forEach(c => c.classList.remove('selected'));
            
            // Add selection to clicked card
            this.classList.add('selected');
            
            // Show/hide custom challenge input
            const challengeType = this.getAttribute('data-challenge');
            const customInput = document.querySelector('.custom-challenge');
            
            if (challengeType === 'custom') {
                customInput.style.display = 'block';
            } else {
                customInput.style.display = 'none';
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        generateStory();
    });
    
    function goToStep(step) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        
        // Show new step
        document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        
        currentStep = step;
        
        // Update review if on step 4
        if (step === 4) {
            updateReview();
        }
    }
    
    function validateCurrentStep() {
        const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                field.focus();
                return false;
            }
        }
        
        // Special validation for step 2 (challenge selection)
        if (currentStep === 2) {
            const selectedChallenge = document.querySelector('.challenge-card.selected');
            if (!selectedChallenge) {
                alert('Please select a challenge for your child.');
                return false;
            }
        }
        
        return true;
    }
    
    function updateReview() {
        const formData = new FormData(form);
        
        // Update review fields
        document.getElementById('review-name').textContent = formData.get('childName') || 'Not specified';
        document.getElementById('review-age').textContent = formData.get('childAge') ? formData.get('childAge') + ' years old' : 'Not specified';
        document.getElementById('review-gender').textContent = formData.get('childGender') || 'Not specified';
        document.getElementById('review-interests').textContent = formData.get('childInterests') || 'Not specified';
        
        // Get selected challenge
        const selectedChallenge = document.querySelector('.challenge-card.selected');
        const challengeText = selectedChallenge ? selectedChallenge.querySelector('h3').textContent : 'Not specified';
        document.getElementById('review-challenge').textContent = challengeText;
        
        document.getElementById('review-details').textContent = formData.get('challengeDetails') || 'Not specified';
        document.getElementById('review-tone').textContent = formData.get('storyTone') || 'Not specified';
        document.getElementById('review-length').textContent = formData.get('storyLength') || 'Not specified';
        document.getElementById('review-focus').textContent = formData.get('therapeuticFocus') || 'Not specified';
        document.getElementById('review-values').textContent = formData.get('familyValues') || 'Not specified';
    }
    
    function generateStory() {
        // Show loading state
        generateBtn.classList.add('loading');
        
        // Simulate story generation (in real app, this would call an API)
        setTimeout(() => {
            generateBtn.classList.remove('loading');
            showStoryResult();
        }, 3000);
    }
    
    function showStoryResult() {
        const formData = new FormData(form);
        const childName = formData.get('childName');
        
        // Hide form
        document.querySelector('.generator-form-container').style.display = 'none';
        
        // Show result
        const resultSection = document.getElementById('story-result');
        document.getElementById('result-child-name').textContent = childName;
        resultSection.style.display = 'block';
        
        // Generate and display story
        generateStoryContent(formData);
        
        // Scroll to result
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    function generateStoryContent(formData) {
        const childName = formData.get('childName');
        const challenge = document.querySelector('.challenge-card.selected').getAttribute('data-challenge');
        const storyLength = formData.get('storyLength');
        
        // Generate story based on challenge type
        const storyPages = generateStoryPages(childName, challenge, storyLength);
        
        // Display story
        const storyContainer = document.getElementById('generated-story-pages');
        storyContainer.innerHTML = storyPages;
        
        // Initialize story viewer
        initStoryViewer();
    }
    
    function generateStoryPages(childName, challenge, length) {
        const stories = {
            'school-anxiety': {
                title: 'The Brave Explorer\'s First Day',
                pages: [
                    {
                        illustration: 'school-building-large',
                        text: `Once upon a time, there was a little explorer named ${childName} who was about to embark on the biggest adventure of their life...`
                    },
                    {
                        illustration: 'morning-routine',
                        text: `The morning of the big day, ${childName} felt butterflies in their tummy. "What if I don't make any friends?" they wondered. "What if I get lost?"`
                    },
                    {
                        illustration: 'parent-comfort',
                        text: `Mom and Dad gave ${childName} a special explorer's backpack filled with courage. "Remember," said Mom, "every great explorer feels nervous before their first adventure."`
                    },
                    {
                        illustration: 'school-entrance',
                        text: `As ${childName} walked through the school doors, they took a deep breath and remembered they were brave. The school was like a magical kingdom waiting to be explored!`
                    },
                    {
                        illustration: 'meeting-teacher',
                        text: `Their teacher, Ms. Sunshine, welcomed them with a warm smile. "Welcome, brave explorer! You're going to discover amazing things here."`
                    },
                    {
                        illustration: 'making-friends',
                        text: `At recess, ${childName} saw other explorers playing. Taking a deep breath, they walked over and said, "Hi! I'm ${childName}. Want to explore the playground together?"`
                    },
                    {
                        illustration: 'friends-playing',
                        text: `Soon, ${childName} had made three new friends! They discovered that being brave meant being yourself, and that's exactly what other kids liked about them.`
                    },
                    {
                        illustration: 'happy-ending',
                        text: `At the end of the day, ${childName} couldn't wait to tell Mom and Dad about their amazing adventure. They had discovered that school was a wonderful place full of friends, learning, and fun!`,
                        moral: 'Remember: Every brave explorer feels nervous before their first adventure, but courage grows stronger with each new day!'
                    }
                ]
            },
            'fear-dark': {
                title: 'The Guardian of the Night',
                pages: [
                    {
                        illustration: 'bedroom-scene',
                        text: `In a cozy little house, there lived a brave child named ${childName} who was learning to be the Guardian of the Night...`
                    },
                    {
                        illustration: 'night-shadows',
                        text: `When bedtime came, ${childName} would look around their room and see mysterious shadows. "What if there are monsters under my bed?" they whispered.`
                    },
                    {
                        illustration: 'moon-wisdom',
                        text: `One night, the Moon peeked through the window and said, "Dear ${childName}, shadows are just friends playing hide-and-seek. You are the Guardian of the Night, and you have special powers!"`
                    },
                    {
                        illustration: 'guardian-powers',
                        text: `"Your guardian powers are: a brave heart, a calm breath, and the magic of knowing you are safe. Use them whenever you feel scared."`
                    },
                    {
                        illustration: 'using-powers',
                        text: `That night, when ${childName} felt scared, they remembered their powers. They took a deep breath, felt their brave heart beating, and whispered, "I am the Guardian of the Night, and I am safe."`
                    },
                    {
                        illustration: 'peaceful-sleep',
                        text: `As ${childName} used their guardian powers, the shadows became friendly shapes - a dancing tree, a sleeping cat, and a gentle breeze. They felt peaceful and safe.`
                    },
                    {
                        illustration: 'morning-success',
                        text: `The next morning, ${childName} woke up feeling proud. They had used their guardian powers and discovered that the night was a peaceful time for rest and dreams.`
                    },
                    {
                        illustration: 'guardian-celebration',
                        text: `From that night on, ${childName} knew they were truly the Guardian of the Night, protecting their dreams and sleeping peacefully until morning.`,
                        moral: 'Remember: You have guardian powers within you - a brave heart, calm breathing, and the knowledge that you are always safe!'
                    }
                ]
            },
            'making-friends': {
                title: 'The Friendship Bridge',
                pages: [
                    {
                        illustration: 'playground-scene',
                        text: `In a magical playground, there lived a kind child named ${childName} who was learning to build bridges of friendship...`
                    },
                    {
                        illustration: 'watching-others',
                        text: `${childName} loved to watch other children play together, but felt too shy to join in. "What if they don't want to play with me?" they thought.`
                    },
                    {
                        illustration: 'bridge-building',
                        text: `One day, ${childName} noticed that friendships are like bridges - they need someone brave enough to start building them. "Maybe I can be that brave person," they thought.`
                    },
                    {
                        illustration: 'first-step',
                        text: `Taking a deep breath, ${childName} walked over to a group playing with blocks. "Hi! I'm ${childName}. Can I help build something amazing?"`
                    },
                    {
                        illustration: 'welcoming-friends',
                        text: `"Of course!" said Maya, smiling. "We're building a castle. Want to help us make it even more magical?"`
                    },
                    {
                        illustration: 'building-together',
                        text: `As ${childName} helped build the castle, they discovered that making friends was like building together - everyone had different ideas that made the creation even better!`
                    },
                    {
                        illustration: 'friendship-celebration',
                        text: `By the end of recess, ${childName} had made three new friends! They realized that being kind, helpful, and brave enough to say "hello" was all it took to build bridges of friendship.`
                    },
                    {
                        illustration: 'bridge-success',
                        text: `From that day forward, ${childName} knew they had the power to build friendship bridges anywhere they went. They just needed to be brave enough to take the first step!`,
                        moral: 'Remember: Friendship bridges are built one brave "hello" at a time. You have everything you need to make wonderful friends!'
                    }
                ]
            }
        };
        
        const story = stories[challenge] || stories['school-anxiety'];
        let pages = story.pages;
        
        // Adjust length based on user preference
        if (length === 'short' && pages.length > 6) {
            pages = pages.slice(0, 6);
        } else if (length === 'long' && pages.length < 10) {
            // Add extra pages for longer stories
            pages = [...pages, ...pages.slice(-2)];
        }
        
        return pages.map((page, index) => `
            <div class="story-page ${index === 0 ? 'active' : ''}">
                <div class="page-illustration">
                    <div class="${page.illustration}"></div>
                </div>
                <div class="page-text">
                    ${index === 0 ? `<h3>${story.title}</h3>` : ''}
                    <p>${page.text}</p>
                    ${page.moral ? `<p class="story-moral"><strong>The End</strong><br>${page.moral}</p>` : ''}
                </div>
            </div>
        `).join('');
    }
    
    function initStoryViewer() {
        const pages = document.querySelectorAll('#generated-story-pages .story-page');
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        const pageIndicator = document.getElementById('page-indicator');
        
        let currentPage = 0;
        const totalPages = pages.length;
        
        function updatePage() {
            pages.forEach((page, index) => {
                page.classList.toggle('active', index === currentPage);
            });
            
            pageIndicator.textContent = `Page ${currentPage + 1} of ${totalPages}`;
            prevBtn.disabled = currentPage === 0;
            nextBtn.disabled = currentPage === totalPages - 1;
        }
        
        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                currentPage--;
                updatePage();
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages - 1) {
                currentPage++;
                updatePage();
            }
        });
        
        updatePage();
    }
}

// Tab functionality for How It Works page
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
