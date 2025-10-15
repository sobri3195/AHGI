# Contributing to AHGI QuickScreen

Terima kasih atas minat Anda untuk berkontribusi pada AHGI QuickScreen! 🎉

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [How Can I Contribute?](#how-can-i-contribute)
3. [Development Setup](#development-setup)
4. [Pull Request Process](#pull-request-process)
5. [Coding Standards](#coding-standards)
6. [Testing Guidelines](#testing-guidelines)
7. [Documentation](#documentation)

## 📜 Code of Conduct

### Our Pledge

Kami berkomitmen untuk membuat partisipasi dalam proyek ini bebas dari harassment untuk semua orang, terlepas dari:
- Usia, ukuran tubuh, disabilitas
- Etnisitas, gender identity dan expression
- Level pengalaman, pendidikan, status sosial-ekonomi
- Kebangsaan, penampilan pribadi, ras, agama

### Our Standards

**Positive Behavior:**
- ✅ Menggunakan bahasa yang welcoming dan inclusive
- ✅ Menghormati viewpoint dan pengalaman berbeda
- ✅ Menerima kritik konstruktif dengan graceful
- ✅ Fokus pada apa yang terbaik untuk komunitas
- ✅ Menunjukkan empati terhadap member lain

**Unacceptable Behavior:**
- ❌ Sexual language, imagery, atau advances
- ❌ Trolling, insulting/derogatory comments
- ❌ Personal atau political attacks
- ❌ Public atau private harassment
- ❌ Publishing private information tanpa permission

## 🤝 How Can I Contribute?

### Reporting Bugs

**Before submitting:**
1. Check existing issues
2. Check FAQ dan troubleshooting guide
3. Test dengan latest version

**Bug Report Should Include:**
- Clear, descriptive title
- Steps to reproduce
- Expected vs actual behavior
- Screenshots jika relevant
- Extension version
- Chrome version
- OS version

**Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- Extension Version: [e.g., 1.0.0]
- Chrome Version: [e.g., 120.0.6099.109]
- OS: [e.g., Windows 11]

**Additional context**
Any other context about the problem.
```

### Suggesting Enhancements

**Enhancement Suggestions Include:**
- Use case description
- Current limitation
- Proposed solution
- Alternative solutions considered
- Mockups atau examples (jika ada)

**Template:**
```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
Clear description of what you want to happen.

**Describe alternatives you've considered**
Other solutions or features you've considered.

**Additional context**
Screenshots, mockups, or examples.
```

### Code Contributions

**Good First Issues:**
- Documentation improvements
- UI/UX enhancements
- Bug fixes
- Test coverage
- Translation

**Areas Needing Help:**
- Accessibility improvements
- Performance optimization
- Cross-browser compatibility
- Test automation
- Multi-language support

## 💻 Development Setup

### Prerequisites

```bash
# Required
- Node.js 16+ 
- Chrome 88+
- Git

# Optional
- VS Code (recommended)
- Chrome DevTools
```

### Setup Steps

1. **Fork & Clone**
```bash
git clone https://github.com/YOUR-USERNAME/ahgi-quickscreen.git
cd ahgi-quickscreen/chrome-extension
```

2. **Install Dependencies**
```bash
npm install
```

3. **Add Icons**
```bash
# Follow icons/README.md for icon setup
# For testing, use temporary icons from favicon.io
```

4. **Load Extension**
```bash
# Chrome → chrome://extensions/
# Enable Developer mode
# Load unpacked → Select chrome-extension folder
```

5. **Start Development**
```bash
# Make changes
# Chrome will auto-reload for manifest changes
# For JS/CSS changes: Click "Reload" in chrome://extensions/
```

### Project Structure

```
chrome-extension/
├── manifest.json          # Extension manifest
├── popup/                 # Popup UI
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── background/            # Background service worker
│   └── background.js
├── options/               # Settings page
│   ├── options.html
│   ├── options.css
│   └── options.js
├── icons/                 # Extension icons
└── scripts/               # Build scripts
```

## 🔄 Pull Request Process

### Before Submitting

1. **Branch Naming**
```bash
feature/your-feature-name
bugfix/issue-description
hotfix/critical-fix
docs/documentation-update
```

2. **Commit Messages**
```bash
# Format: type(scope): description

feat(popup): add offline mode support
fix(sync): resolve data loss on network error
docs(readme): update installation instructions
style(ui): improve button hover states
refactor(background): optimize sync algorithm
test(upload): add unit tests for file validation
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

3. **Code Quality**
```bash
# Run lint
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix

# Test extension manually
# Load in Chrome, test all features
```

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings or errors
- [ ] Manual testing completed
- [ ] Screenshots added (if UI changes)
- [ ] Backwards compatible (or migration path provided)

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Screenshots
If applicable, add screenshots

## Checklist
- [ ] Code reviewed
- [ ] Documentation updated
- [ ] Tests passed
- [ ] No linter errors
```

### Review Process

1. Automated checks run
2. Maintainer reviews code
3. Feedback addressed
4. Approved → Merged
5. Closes related issues

## 📝 Coding Standards

### JavaScript Style

**ES6+ Features:**
```javascript
// Use const/let, not var
const API_URL = 'http://localhost:3000';
let counter = 0;

// Arrow functions
const analyze = (data) => {
  return processData(data);
};

// Template literals
console.log(`Processing ${fileName}`);

// Destructuring
const { patientId, name } = patientData;

// Async/await over callbacks
async function fetchData() {
  const response = await fetch(url);
  return await response.json();
}
```

**Naming Conventions:**
```javascript
// camelCase for variables and functions
const patientData = {};
function analyzeData() {}

// PascalCase for classes
class PatientRecord {}

// UPPER_SNAKE_CASE for constants
const MAX_FILE_SIZE = 10485760;

// Descriptive names
// Good:
const isHighRisk = riskScore >= 70;
// Bad:
const x = riskScore >= 70;
```

**Error Handling:**
```javascript
// Always use try-catch for async operations
try {
  const result = await apiCall();
  handleSuccess(result);
} catch (error) {
  console.error('API error:', error);
  showErrorMessage('Failed to connect');
}
```

### HTML/CSS Style

**HTML:**
```html
<!-- Semantic HTML -->
<header>
  <h1>Title</h1>
</header>

<main>
  <section>Content</section>
</main>

<!-- Accessibility -->
<button aria-label="Close">×</button>
<img src="icon.png" alt="Description">

<!-- Data attributes for JS hooks -->
<button data-action="analyze">Analyze</button>
```

**CSS:**
```css
/* BEM naming convention */
.block {}
.block__element {}
.block--modifier {}

/* Mobile-first approach */
.component {
  /* Mobile styles */
}

@media (min-width: 768px) {
  .component {
    /* Desktop styles */
  }
}

/* Use CSS variables */
:root {
  --primary-color: #667eea;
  --spacing: 16px;
}
```

### Code Comments

```javascript
/**
 * Calculate TB risk score based on questionnaire
 * @param {Object} questionnaire - Questionnaire responses
 * @returns {number} Risk score (0-100)
 */
function calculateRiskScore(questionnaire) {
  let score = 0;
  
  // Weight each symptom appropriately
  if (questionnaire.cough === 'yes') score += 30; // Persistent cough is primary symptom
  
  return score;
}
```

## 🧪 Testing Guidelines

### Manual Testing

**Checklist for All PRs:**
```
Upload Features:
- [ ] Audio upload works (MP3, WAV)
- [ ] X-ray upload works (JPG, PNG)
- [ ] File validation works
- [ ] Upload progress shows
- [ ] Error handling works

Analysis:
- [ ] AI analysis completes
- [ ] Risk score displays correctly
- [ ] Results show in Results tab
- [ ] Color coding correct

Sync:
- [ ] Manual sync works
- [ ] Auto sync works
- [ ] Sync status updates
- [ ] Data persists after sync

Notifications:
- [ ] Browser notifications appear
- [ ] In-app notifications work
- [ ] Badge updates correctly
- [ ] Sound alerts work (if enabled)

Settings:
- [ ] Settings save correctly
- [ ] Settings persist after reload
- [ ] Test connection works
- [ ] SATUSEHAT config works
```

### Browser Testing

Test in:
- ✅ Chrome (latest)
- ✅ Chrome (88 minimum)
- ✅ Edge (latest)

### Performance Testing

```javascript
// Measure performance
console.time('operation');
await performOperation();
console.timeEnd('operation');

// Check memory usage
// Chrome DevTools → Memory → Take snapshot
```

## 📚 Documentation

### Code Documentation

- JSDoc for all public functions
- Inline comments for complex logic
- README updates for new features
- CHANGELOG entries for releases

### User Documentation

- Update USER_GUIDE.md for new features
- Add screenshots for UI changes
- Update QUICK_START.md if workflow changes
- Add FAQ entries for common questions

## 🎨 Design Guidelines

### UI/UX Principles

1. **Consistency**: Follow existing design patterns
2. **Clarity**: Clear labels, obvious actions
3. **Feedback**: Show loading states, confirmations
4. **Accessibility**: WCAG 2.1 AA compliance
5. **Performance**: Fast, responsive UI

### Color Palette

```css
/* Primary */
--primary: #667eea;
--primary-dark: #764ba2;

/* Semantic */
--success: #10b981;
--warning: #facc15;
--danger: #ef4444;
--info: #3b82f6;

/* Neutrals */
--gray-50: #f8fafc;
--gray-100: #f1f5f9;
--gray-500: #64748b;
--gray-900: #1e293b;
```

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Given credit in documentation

## 📞 Getting Help

**Questions?**
- Email: dev@ahgi.id
- GitHub Discussions: Ask questions
- Slack: #ahgi-development (for team members)

**Resources:**
- Chrome Extension Docs: https://developer.chrome.com/docs/extensions/
- Manifest V3: https://developer.chrome.com/docs/extensions/mv3/intro/
- API Reference: https://docs.ahgi.id/api

---

**Thank you for contributing to AHGI QuickScreen!** 🙏

Your contributions help improve TB screening in Indonesia. 🇮🇩💚

