document.getElementById('verifyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const regNo = document.getElementById('regNo').value;
    const certHash = document.getElementById('certHash').value;

    const resp = await fetch('/api/certificates/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ regNo, certHash })
    });

    const data = await resp.json();
    const result = document.getElementById('result');
    if (data.valid) {
        result.textContent = 'Certificate is VALID';
        result.style.color = 'green';
    } else {
        result.textContent = 'Certificate is INVALID';
        result.style.color = 'red';
    }
});

// Issue certificate from frontend
document.getElementById('issueForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const studentName = document.getElementById('studentName').value;
    const regNo = document.getElementById('regNoIssue').value;
    const department = document.getElementById('department').value;
    const issuedBy = document.getElementById('issuedBy').value;
    const issueDate = document.getElementById('issueDate').value;
    const certHash = document.getElementById('certHashIssue').value;

    const resp = await fetch('/api/certificates/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentName, regNo, department, issuedBy, issueDate, certHash })
    });

    const data = await resp.json();
    const result = document.getElementById('issueResult');
    if (resp.ok) {
        result.textContent = 'Certificate issued: ' + (data.cert && data.cert.regNo ? data.cert.regNo : 'success');
        result.style.color = 'green';
    } else {
        result.textContent = 'Error: ' + (data.error || 'failed');
        result.style.color = 'red';
    }
});
