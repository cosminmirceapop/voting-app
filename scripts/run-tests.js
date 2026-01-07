const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const REPORT_DIR = path.join(__dirname, '..', 'test-reports');
const REPORT_FILENAME_BASE = 'report';
const LATEST_REPORT_PATH = path.join(REPORT_DIR, 'latest-report.html');

// Ensure report directory exists
if (!fs.existsSync(REPORT_DIR)) {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
}

console.log('Running tests...');

try {
    // Run Jest
    // stdio: 'inherit' preserves colors and output in the terminal
    execSync('npx jest', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
} catch (error) {
    console.error('Test execution failed. Generating report anyway...');
}

// Check if the report was created
if (fs.existsSync(LATEST_REPORT_PATH)) {
    // Generate timestamp: YYYY-MM-DD-HH-mm-ss
    const now = new Date();
    const timestamp = now.toISOString()
        .replace(/T/, '-')      // replace T with -
        .replace(/\..+/, '')    // delete the dot and everything after
        .replace(/:/g, '-');    // replace colons with -

    const newReportPath = path.join(REPORT_DIR, `${REPORT_FILENAME_BASE}-${timestamp}.html`);

    // Copy the file to preserve history
    fs.copyFileSync(LATEST_REPORT_PATH, newReportPath);

    console.log('\n-------------------------------------------------------------');
    console.log(`Test Report Generated: ${newReportPath}`);
    console.log('-------------------------------------------------------------\n');
} else {
    console.error('\nError: Test report file not found. Make sure jest-html-reporter is configured correctly.');
}
