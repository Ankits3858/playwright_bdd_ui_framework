# 🚀 Quick Start Guide

## Prerequisites Check

Before running tests, ensure you have:
- ✅ Node.js (v18+) installed
- ✅ npm (v9+) installed
- ✅ All dependencies installed (`npm install`)
- ✅ Playwright browsers installed (`npx playwright install`)

## 5-Minute Setup

### 1. Clone and Install
```bash
git clone <repository-url>
cd playwright-bdd-framework
npm install
npx playwright install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your test credentials and URLs
```

### 3. Run Your First Test
```bash
npm test
```

## Common Test Commands

### Run All Tests
```bash
npm test                    # Run all tests
npm test:headed             # Run with visible browser
npm test:chrome             # Run in Chrome only
```

### Run Specific Tests
```bash
npm test:smoke              # Smoke tests only
npm test:login              # Login tests only
npm test:regression         # Regression tests
```

### View Reports
```bash
npm run report              # Open HTML report
npm run report:allure       # Generate and open Allure report
```

## Troubleshooting

### Tests Not Running?
```bash
# Verify installation
node --version              # Should be 18+
npx playwright --version    # Should be installed

# Reinstall if needed
npm ci
npx playwright install --with-deps
```

### Browser Not Opening?
```bash
# Run in headed mode to see browser
npm run test:headed
```

### Tests Failing?
```bash
# Check environment configuration
cat .env

# Run single test for debugging
npm test -- --tags "@smoke and @login"
```

## Next Steps

1. **Read the README** - Complete documentation
2. **Explore Features** - Check existing test scenarios
3. **Write Tests** - Add your own feature files
4. **View Reports** - Check test results in `reports/`

## Need Help?

- 📖 Check the [README](README.md)
- 🐛 Report issues on GitHub
- 📧 Contact: ankit.a0523114022@gmail.com

Happy Testing! 🎉
