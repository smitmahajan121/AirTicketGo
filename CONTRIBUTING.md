# Contributing to AirTicketGo ✈️

First off, thank you for considering contributing to AirTicketGo! It's people like you that make this project great.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Process](#development-process)
- [Style Guidelines](#style-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Community](#community)

---

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Examples of behavior that contributes to a positive environment:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Examples of unacceptable behavior:**
- The use of sexualized language or imagery
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct which could reasonably be considered inappropriate

---

## 🚀 Getting Started

### Prerequisites

Before contributing, make sure you have:

1. **Read the README.md** to understand the project
2. **Checked existing issues** to see if your contribution is already being worked on
3. **Set up your development environment** following the installation guide
4. **Familiarized yourself** with the codebase structure

### First-Time Contributors

If you're new to open source or this project:

1. Look for issues labeled `good first issue` or `beginner-friendly`
2. Ask questions! Use GitHub Discussions or comment on issues
3. Start small - documentation improvements are always welcome
4. Don't be afraid to make mistakes - we're here to help!

---

## 🤝 How Can I Contribute?

### 🐛 Reporting Bugs

**Before submitting a bug report:**
- Check the existing issues to avoid duplicates
- Try to reproduce the issue with the latest version
- Collect information about your environment (OS, browser, versions)

**When submitting a bug report, include:**

```markdown
## Bug Description
Clear description of what the bug is

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen

## Actual Behavior
What actually happened

## Screenshots
If applicable, add screenshots

## Environment
- OS: [e.g., Windows 11, macOS 13]
- Browser: [e.g., Chrome 120, Firefox 121]
- Java Version: [e.g., 17.0.5]
- Node Version: [e.g., 18.17.0]

## Additional Context
Any other information about the problem
```

### 💡 Suggesting Enhancements

**Before submitting an enhancement:**
- Check if it's already been suggested in Issues or Discussions
- Consider if it fits the project's scope and goals

**When suggesting an enhancement, include:**
- Clear and descriptive title
- Detailed description of the suggested feature
- Explain why this enhancement would be useful
- Provide examples or mockups if possible

### 📝 Improving Documentation

Documentation improvements are always welcome!

**Areas you can help with:**
- Fixing typos or unclear instructions
- Adding examples or tutorials
- Translating documentation
- Creating video guides
- Improving API documentation
- Adding code comments

### 💻 Code Contributions

See [Development Process](#development-process) below.

---

## 🛠️ Development Process

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/AirTicketGo.git
cd AirTicketGo

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/AirTicketGo.git
```

### 2. Create a Branch

```bash
# Update your main branch
git checkout main
git pull upstream main

# Create a new branch for your feature/fix
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

**Branch naming conventions:**
- `feature/` - New features (e.g., `feature/add-payment-gateway`)
- `fix/` - Bug fixes (e.g., `fix/booking-validation-error`)
- `docs/` - Documentation changes (e.g., `docs/update-api-guide`)
- `refactor/` - Code refactoring (e.g., `refactor/booking-service`)
- `test/` - Adding tests (e.g., `test/add-booking-tests`)

### 3. Make Your Changes

**For Frontend:**
```bash
cd airline-booking-system/frontend
# Make your changes to HTML/CSS/JS files
# Test in browser
```

**For Backend:**
```bash
cd airline-booking-system/backend
# Make your changes to Java files
mvn clean install
mvn spring-boot:run
```

### 4. Test Your Changes

- Test all affected functionality
- Ensure no existing features are broken
- Test on multiple browsers (Chrome, Firefox, Safari)
- Test responsive design on different screen sizes
- Check browser console for errors
- Run backend tests if applicable:
  ```bash
  mvn test
  ```

### 5. Commit Your Changes

See [Commit Guidelines](#commit-guidelines) below.

### 6. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub. See [Pull Request Process](#pull-request-process) below.

---

## 🎨 Style Guidelines

### JavaScript Style Guide

**General Principles:**
- Use clear, descriptive variable names
- Write comments for complex logic
- Keep functions small and focused
- Use ES6+ features where appropriate

**Code Style:**

```javascript
// ✅ Good
const bookingWizard = {
    currentStep: 1,
    passengers: [],
    
    /**
     * Initialize the booking wizard with flight details
     * @param {Object} flight - Flight object containing id, price, etc.
     */
    init(flight) {
        this.selectedFlight = flight;
        this.showStep(1);
    },
    
    showStep(stepNumber) {
        // Implementation
    }
};

// ❌ Bad
var bw = {
    cs: 1,
    p: [],
    init: function(f) {
        this.sf = f;
        this.ss(1);
    }
};
```

**Naming Conventions:**
- Variables and functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Classes: `PascalCase`
- Private methods: prefix with `_` (e.g., `_calculateTotal`)

### Java Style Guide

**Follow Spring Boot and Java conventions:**

```java
// ✅ Good
@Service
public class BookingService {
    
    @Autowired
    private SupabaseClientService supabaseClient;
    
    /**
     * Creates a new booking for the given user
     * @param bookingRequest The booking details
     * @return The created booking with generated ID
     * @throws BookingException if validation fails
     */
    public Booking createBooking(BookingRequest bookingRequest) {
        validateBookingRequest(bookingRequest);
        return supabaseClient.save(bookingRequest);
    }
    
    private void validateBookingRequest(BookingRequest request) {
        // Validation logic
    }
}

// ❌ Bad
public class bs {
    private sc;
    public b cb(br) {
        // No comments, unclear names
    }
}
```

**Naming Conventions:**
- Classes: `PascalCase`
- Methods and variables: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Packages: `lowercase`

### CSS Style Guide

```css
/* ✅ Good - Organized with comments */
/* ========================================
   Booking Wizard Styles
   ======================================== */

.booking-wizard {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
}

.booking-wizard__header {
    background: var(--primary-color);
    padding: 1.5rem;
    border-radius: 8px 8px 0 0;
}

.booking-wizard__step {
    padding: 2rem;
    animation: fadeIn 0.3s ease-in-out;
}

/* ❌ Bad - No structure */
.bw { position: relative; }
.bwh { background: blue; padding: 20px; }
```

### HTML Style Guide

```html
<!-- ✅ Good - Semantic and accessible -->
<section class="booking-wizard" role="dialog" aria-labelledby="wizard-title">
    <header class="wizard-header">
        <h2 id="wizard-title">Complete Your Booking</h2>
        <button class="btn-close" aria-label="Close booking wizard">×</button>
    </header>
    
    <form class="wizard-form" novalidate>
        <label for="passenger-name">Full Name *</label>
        <input 
            type="text" 
            id="passenger-name" 
            name="passengerName" 
            required 
            aria-required="true"
        >
    </form>
</section>

<!-- ❌ Bad - Non-semantic, not accessible -->
<div class="bw">
    <div class="h">
        <div>Complete Your Booking</div>
        <span onclick="close()">×</span>
    </div>
    <input type="text" placeholder="Name">
</div>
```

---

## 📝 Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring (no feature change or bug fix)
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

### Examples

```bash
# Feature
git commit -m "feat(booking): add multi-passenger support"

# Bug fix
git commit -m "fix(payment): resolve validation error on card input"

# Documentation
git commit -m "docs(readme): add installation instructions for Windows"

# With body
git commit -m "feat(seat-selection): add seat preference filter

Allow users to filter seats by preference (window, aisle, middle).
Updates the seat map UI to show filtered results.

Closes #123"
```

### Best Practices

- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor to..." not "moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests when relevant
- Explain *what* and *why*, not *how*

---

## 🔄 Pull Request Process

### Before Submitting

**Checklist:**
- [ ] Code follows the project's style guidelines
- [ ] Changes have been tested thoroughly
- [ ] Documentation has been updated if needed
- [ ] Commit messages follow the guidelines
- [ ] No console.log statements left in code
- [ ] No merge conflicts with main branch

### PR Title Format

Use the same format as commit messages:

```
feat(booking): add passenger validation
fix(ui): resolve responsive layout issues
docs(api): update authentication endpoints
```

### PR Description Template

```markdown
## Description
Briefly describe what this PR does and why

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## How Has This Been Tested?
Describe the tests you ran to verify your changes

## Screenshots (if applicable)
Add screenshots to help explain your changes

## Checklist
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes

## Related Issues
Fixes #(issue number)
Closes #(issue number)
Related to #(issue number)
```

### Review Process

1. **Automated Checks:** CI/CD workflows will run automatically
2. **Code Review:** At least one maintainer will review your code
3. **Feedback:** Address any requested changes
4. **Approval:** Once approved, a maintainer will merge your PR
5. **Celebration:** 🎉 You've contributed to AirTicketGo!

---

## 💬 Community

### Where to Get Help

- **GitHub Discussions:** For questions and general discussions
- **GitHub Issues:** For bug reports and feature requests
- **Pull Requests:** For code review discussions

### Communication Guidelines

- Be respectful and constructive
- Stay on topic
- Help others when you can
- Follow up on your issues and PRs
- Be patient - maintainers are volunteers

### Recognition

Contributors will be:
- Listed in the project's contributors page
- Mentioned in release notes
- Given credit in relevant documentation

---

## 🎯 Development Priorities

We're currently focusing on:

1. **High Priority:**
   - Backend API implementation
   - Service layer completion
   - API integration testing

2. **Medium Priority:**
   - Email notification system
   - Admin dashboard
   - Booking modification features

3. **Low Priority:**
   - Mobile app development
   - Multi-language support
   - Advanced analytics

Check the [Issues](https://github.com/YOUR_USERNAME/AirTicketGo/issues) page for specific tasks.

---

## 📚 Additional Resources

- [Project Documentation](docs/)
- [API Documentation](docs/API.md)
- [Database Schema](docs/DATABASE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

---

## ❓ Questions?

Don't hesitate to ask! You can:
- Comment on an existing issue
- Create a new discussion
- Reach out to maintainers

**Thank you for contributing to AirTicketGo! ✈️**

---

<div align="center">

Made with ❤️ by the AirTicketGo community

</div>
