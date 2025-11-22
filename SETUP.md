# 🎉 Complete Setup Instructions

## ✅ Pre-Setup Checklist

Before you begin, verify you have:
- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm v9+ installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] Internet connection for downloading dependencies

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies

The project uses Playwright and Cucumber. Install all required packages:

```bash
npm install
```

This will install:
- **@playwright/test** - Browser automation framework
- **@cucumber/cucumber** - BDD testing framework
- **allure-commandline** - Advanced reporting
- **winston** - Logging library
- **cross-env** - Cross-platform environment variables
- And other supporting packages

**Expected time**: 2-3 minutes

### Step 2: Install Playwright Browsers

Playwright needs browser binaries to run tests:

```bash
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers.

**Expected time**: 3-5 minutes (depends on internet speed)

### Step 3: Configure Environment

Create your environment configuration file:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` file with your test configuration:

```env
# Required: Update these with your test environment
BASE_URL=https://example.com
TEST_USER_EMAIL=your-test-email@example.com
TEST_USER_PASSWORD=your-test-password

# Optional: Customize as needed
ENVIRONMENT=staging
HEADLESS=false
BROWSER=chromium
TIMEOUT=60000
```

### Step 4: Verify Installation

Run a quick smoke test to verify everything works:

```bash
npm run test:smoke
```

If tests run successfully, your setup is complete! 🎉

## 📋 Verification Commands

### Check Node.js and npm
```bash
node --version          # Should show v18.x.x or higher
npm --version           # Should show v9.x.x or higher
```

### Check Playwright Installation
```bash
npx playwright --version
```

### Check Project Dependencies
```bash
npm list --depth=0
```

## 🔧 Troubleshooting

### Issue: "Module not found" Error

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Playwright browser not found"

**Solution**: Install browsers with dependencies
```bash
npx playwright install --with-deps
```

### Issue: Tests not running

**Solution**: Check environment configuration
```bash
# Verify .env file exists
cat .env

# Run in debug mode
DEBUG=* npm test
```

### Issue: Permission errors (macOS/Linux)

**Solution**: Use proper permissions
```bash
sudo chown -R $(whoami) .
npm install
```

### Issue: Path issues (Windows)

**Solution**: Run in PowerShell as Administrator
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
npm install
```

## 🧪 Test Run Examples

### Basic Test Run
```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run in specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Advanced Test Runs
```bash
# Run with visible browser (headed mode)
npm run test:headed

# Run specific tag
npm test -- --tags "@login"

# Run multiple tags
npm test -- --tags "@smoke and @login"

# Skip certain tags
npm test -- --tags "not @wip"
```

### Environment-Specific Runs
```bash
# Run against staging
npm run test:staging

# Run against production
npm run test:prod
```

## 📊 Viewing Reports

### HTML Report
```bash
npm run report
```
Opens the HTML report in your default browser.
Location: `reports/cucumber-report.html`

### Allure Report
```bash
npm run report:allure
```
Generates and opens the Allure report with rich visualizations.

### Report Files Location
- **HTML Reports**: `reports/cucumber-report.html`
- **JSON Data**: `reports/cucumber-report.json`
- **JUnit XML**: `reports/cucumber-report.xml`
- **Allure Data**: `allure-results/`
- **Screenshots**: `screenshots/`
- **Videos**: `videos/`
- **Logs**: `logs/`

## 🎯 Quick Commands Reference

### Test Execution
| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm test:smoke` | Run smoke tests |
| `npm test:regression` | Run regression tests |
| `npm test:chrome` | Run in Chrome |
| `npm test:firefox` | Run in Firefox |
| `npm test:webkit` | Run in Safari/WebKit |
| `npm test:headed` | Run with visible browser |
| `npm test:headless` | Run in headless mode |

### Reporting
| Command | Description |
|---------|-------------|
| `npm run report` | Open HTML report |
| `npm run report:allure` | Generate & open Allure report |
| `npm run allure:generate` | Generate Allure report only |
| `npm run allure:open` | Open existing Allure report |

### Maintenance
| Command | Description |
|---------|-------------|
| `npm run clean` | Clean generated files |
| `npm run lint` | Check code quality |
| `npm run lint:fix` | Fix code issues |
| `npm run format` | Format code |

## 🌟 First Test Run

After setup, run your first test:

```bash
# 1. Verify setup
node --version
npx playwright --version

# 2. Run smoke tests
npm run test:smoke

# 3. View report
npm run report
```

**Expected Output**:
```
Starting tests...
✓ Login feature tests
✓ Dashboard feature tests
2 scenarios (2 passed)
5 steps (5 passed)
0m15.234s
```

## 📚 Next Steps

1. ✅ **Complete Setup** - Follow steps above
2. 📖 **Read Documentation** - Check README.md
3. ✍️ **Write Tests** - See WRITING_TESTS.md
4. 🚀 **Run Tests** - Execute test suites
5. 📊 **View Reports** - Check test results

## 💡 Tips for Success

### For Development
- Use `npm run test:headed` to see tests run in browser
- Check `logs/combined.log` for detailed execution logs
- Use screenshots in `screenshots/` for debugging failures

### For CI/CD
- Use `npm run test:headless` for faster execution
- Set `HEADLESS=true` in environment
- Archive reports for historical analysis

### For Reporting
- Allure reports provide the best visualization
- HTML reports are quick and lightweight
- JSON reports can be processed programmatically

## 🆘 Getting Help

### Documentation
- 📖 [README.md](README.md) - Complete guide
- 🚀 [QUICKSTART.md](QUICKSTART.md) - Quick start
- ✍️ [WRITING_TESTS.md](WRITING_TESTS.md) - Test writing guide
- 📋 [CONVERSION_SUMMARY.md](CONVERSION_SUMMARY.md) - Project details

### External Resources
- [Playwright Docs](https://playwright.dev/)
- [Cucumber Docs](https://cucumber.io/docs/)
- [GitHub Issues](https://github.com/Ankits3858/playwright-bdd-framework/issues)

### Contact
- 📧 Email: ankit.a0523114022@gmail.com
- 💼 LinkedIn: [Ankit Kumar](https://www.linkedin.com/in/ankit-kumar-58673221b/)
- 🐙 GitHub: [@Ankits3858](https://github.com/Ankits3858)

## ✨ You're All Set!

Your Playwright BDD framework is ready to use. Start writing tests and happy testing! 🎉

---

**Last Updated**: December 2024
**Framework Version**: 1.0.0
**Status**: Production Ready ✅
