// ===== DOM ELEMENTS =====
const mainContent = document.getElementById('mainContent');
const modeResearch = document.getElementById('modeResearch');
const modeMeditation = document.getElementById('modeMeditation');
const menuToggle = document.getElementById('menuToggle');
const sidebarToc = document.getElementById('sidebarToc');
const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const progressBar = document.getElementById('progressBar');

// ===== ACCORDION FUNCTIONALITY =====
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const arrow = button.querySelector('span:last-child');
    content.classList.toggle('open');
    arrow.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0deg)';
}

// ===== READING MODE TOGGLE =====
if (modeResearch && modeMeditation && mainContent) {
    modeResearch.addEventListener('click', () => {
        mainContent.classList.remove('reading-mode-meditation');
        modeResearch.classList.add('bg-crimson', 'text-white');
        modeResearch.classList.remove('text-charcoal');
        modeMeditation.classList.remove('bg-crimson', 'text-white');
        modeMeditation.classList.add('text-charcoal');
    });

    modeMeditation.addEventListener('click', () => {
        mainContent.classList.add('reading-mode-meditation');
        modeMeditation.classList.add('bg-crimson', 'text-white');
        modeMeditation.classList.remove('text-charcoal');
        modeResearch.classList.remove('bg-crimson', 'text-white');
        modeResearch.classList.add('text-charcoal');
    });
}

// ===== SIDEBAR TOC TOGGLE (Mobile) =====
if (menuToggle && sidebarToc) {
    menuToggle.addEventListener('click', () => {
        sidebarToc.classList.toggle('mobile-open');
    });
}

// ===== MOBILE MENU =====
if (mobileMenuToggle && mobileMenu && mobileMenuOverlay) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        mobileMenuOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
        mobileMenu.classList.remove('open');
        mobileMenuOverlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    mobileMenuClose.addEventListener('click', closeMenu);
    mobileMenuOverlay.addEventListener('click', closeMenu);

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// ===== ACTIVE SECTION TRACKING =====
const sections = document.querySelectorAll('section[id]');
const tocLinks = document.querySelectorAll('.toc-link');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveSection() {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    // Update TOC links
    tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });

    // Update navbar links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ===== NAVBAR SCROLL BEHAVIOR =====
let lastScrollY = 0;
let ticking = false;

function handleScroll() {
    const scrollY = window.scrollY;

    // Update progress bar
    if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollY / docHeight) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // Show/hide navbar based on scroll direction
    if (navbar) {
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (scrollY > lastScrollY && scrollY > 200) {
            // Scrolling down
            navbar.classList.add('hidden');
        } else {
            // Scrolling up
            navbar.classList.remove('hidden');
        }
    }

    lastScrollY = scrollY;
    updateActiveSection();
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
    }
});

// ===== CHART.JS INITIALIZATION =====
function initChart() {
    const ctx = document.getElementById('religionChart');
    if (!ctx) return;

    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Phật giáo', 'Công giáo', 'Tin Lành', 'Cao Đài', 'Hòa Hảo', 'Tín ngưỡng dân gian', 'Không tôn giáo'],
            datasets: [{
                data: [14.9, 6.1, 1.1, 1.2, 0.8, 45.3, 30.6],
                backgroundColor: [
                    '#C5A059',
                    '#781D1D',
                    '#4A5568',
                    '#68D391',
                    '#F6AD55',
                    '#9F7AEA',
                    '#CBD5E0'
                ],
                borderWidth: 2,
                borderColor: '#F9F7F2'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { family: 'Inter', size: 11 },
                        padding: 15,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INITIALIZE ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    updateActiveSection();
    initActionChecklist();
});

// ===== ACTION CHECKLIST FUNCTIONALITY =====
function initActionChecklist() {
    const checkboxes = document.querySelectorAll('.action-checkbox');
    const progressBar = document.getElementById('actionProgressBar');
    const progressText = document.getElementById('actionProgressText');
    const progressMessage = document.getElementById('actionProgressMessage');
    const resetBtn = document.getElementById('resetChecklist');

    // If not on the conclusion page, exit
    if (!checkboxes.length) return;

    const totalItems = checkboxes.length;
    const messages = [
        'Hãy bắt đầu hành trình gặp gỡ của bạn!',
        'Tuyệt vời! Bạn đã bắt đầu bước đầu tiên 🌱',
        'Tiếp tục phát huy! Mỗi hành động nhỏ tạo nên thay đổi lớn 💪',
        'Bạn đang làm rất tốt! Hơn 25% hành trình đã hoàn thành 🌟',
        'Xuất sắc! Bạn đã vượt qua nửa chặng đường! 🎯',
        'Gần đến đích rồi! Hãy tiếp tục kiên trì 🏃',
        'Tuyệt đỉnh! Bạn là người hành động thực sự! 🏆',
        'Bạn là ngọn đuốc của sự gặp gỡ! ✨'
    ];

    // Load saved state from localStorage
    function loadSavedState() {
        const savedChecks = JSON.parse(localStorage.getItem('actionChecklist') || '{}');
        checkboxes.forEach(cb => {
            const action = cb.dataset.action;
            if (savedChecks[action]) {
                cb.checked = true;
                cb.closest('.action-item').classList.add('bg-green-50');
            }
        });

        const savedPledge = JSON.parse(localStorage.getItem('pledgeData') || '{}');
        if (pledgeName && savedPledge.name) pledgeName.value = savedPledge.name;
        if (pledgeAction && savedPledge.action) pledgeAction.value = savedPledge.action;

        updateProgress();
    }

    // Save state to localStorage
    function saveState() {
        const state = {};
        checkboxes.forEach(cb => {
            state[cb.dataset.action] = cb.checked;
        });
        localStorage.setItem('actionChecklist', JSON.stringify(state));
    }

    // Update progress bar and message
    function updateProgress() {
        const checked = document.querySelectorAll('.action-checkbox:checked').length;
        const percentage = (checked / totalItems) * 100;

        if (progressBar) progressBar.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${checked} / ${totalItems}`;

        // Update message based on progress
        const msgIndex = Math.min(Math.floor(checked / 1.5), messages.length - 1);
        if (progressMessage) progressMessage.textContent = messages[msgIndex];

        // Update impact stats
        updateImpact(checked);
    }

    // Calculate and display potential impact
    function updateImpact(checkedCount) {
        if (!impactPeople) return;

        // Estimated impact calculations
        const people = checkedCount * 12; // Each action affects ~12 people
        const prayers = checkedCount >= 1 ? 365 : 0; // Daily prayer = 365/year
        const connections = checkedCount * 3; // Each action creates ~3 new connections

        // Animate the numbers
        animateNumber(impactPeople, people);
        animateNumber(impactPrayers, prayers);
        animateNumber(impactConnections, connections);
    }

    function animateNumber(element, target) {
        const current = parseInt(element.textContent) || 0;
        const step = (target - current) / 20;
        let count = current;

        const animate = () => {
            count += step;
            if ((step > 0 && count >= target) || (step < 0 && count <= target)) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.round(count);
            requestAnimationFrame(animate);
        };
        animate();
    }

    // Add event listeners to checkboxes
    checkboxes.forEach(cb => {
        cb.addEventListener('change', function () {
            const item = this.closest('.action-item');
            if (this.checked) {
                item.classList.add('bg-green-50');
                // Small celebration animation
                item.style.transform = 'scale(1.02)';
                setTimeout(() => item.style.transform = '', 200);
            } else {
                item.classList.remove('bg-green-50');
            }
            saveState();
            updateProgress();
        });
    });

    // Reset button
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Bạn có chắc muốn làm mới tất cả?')) {
                checkboxes.forEach(cb => {
                    cb.checked = false;
                    cb.closest('.action-item').classList.remove('bg-green-50');
                });
                localStorage.removeItem('actionChecklist');
                updateProgress();
            }
        });
    }

    // Save pledge
    if (savePledgeBtn) {
        savePledgeBtn.addEventListener('click', () => {
            const pledgeData = {
                name: pledgeName?.value || '',
                action: pledgeAction?.value || '',
                date: new Date().toLocaleDateString('vi-VN')
            };
            localStorage.setItem('pledgeData', JSON.stringify(pledgeData));

            if (pledgeSaveStatus) {
                pledgeSaveStatus.classList.remove('hidden');
                setTimeout(() => pledgeSaveStatus.classList.add('hidden'), 3000);
            }
        });
    }

    // Share pledge
    if (sharePledgeBtn) {
        sharePledgeBtn.addEventListener('click', async () => {
            const name = pledgeName?.value || 'Một Kitô hữu';
            const action = pledgeAction?.value || 'thực hành yêu thương bằng hành động';
            const text = `🕊️ CAM KẾT GẶP GỠ\n\n"${name}" cam kết: ${action}\n\n#YêuThươngBằngHànhĐộng #ĐứcTin`;

            if (navigator.share) {
                try {
                    await navigator.share({ text });
                } catch (e) {
                    copyToClipboard(text);
                }
            } else {
                copyToClipboard(text);
            }
        });
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Đã sao chép nội dung! Bạn có thể dán để chia sẻ.');
        });
    }

    // Print Checklist Functionality
    const printChecklistBtn = document.getElementById('printChecklist');

    if (printChecklistBtn) {
        printChecklistBtn.addEventListener('click', () => {
            const checkedBoxes = document.querySelectorAll('.action-checkbox:checked');

            if (checkedBoxes.length === 0) {
                alert('Vui lòng tích chọn ít nhất một hành động trước khi in.');
                return;
            }

            // Collect checked items
            const items = [];
            checkedBoxes.forEach(cb => {
                const actionItem = cb.closest('.action-item');
                if (actionItem) {
                    // Get title from the first span with font-medium class
                    const titleEl = actionItem.querySelector('span.text-sm.font-medium, .text-sm.font-medium');
                    const title = titleEl?.textContent?.trim() || '';

                    // Get description from the stats element
                    const descEl = actionItem.querySelector('.text-xs');
                    const desc = descEl?.textContent?.trim() || '';

                    if (title) items.push({ title, desc });
                }
            });

            // Create print content
            const date = new Date().toLocaleDateString('vi-VN');
            const printContent = `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Danh Sách Cam Kết - Đức Tin & Người Ngoài Cuộc</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            padding: 40px; 
            max-width: 800px; 
            margin: 0 auto;
            color: #333;
            line-height: 1.6;
            background: #fff;
        }
        .header { 
            text-align: center; 
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px double #C5A059;
        }
        .header h1 { 
            color: #781D1D; 
            font-size: 28px; 
            margin-bottom: 8px;
            font-weight: 700;
        }
        .header p { 
            color: #666; 
            font-size: 14px;
            font-style: italic;
        }
        .date { 
            text-align: right; 
            color: #888; 
            font-size: 12px;
            margin-bottom: 20px;
        }
        .items-list { 
            list-style: none; 
            margin: 0;
            padding: 0;
        }
        .items-list li { 
            padding: 15px 20px;
            margin-bottom: 12px;
            background: #f9f7f2;
            border-left: 4px solid #C5A059;
            border-radius: 0 8px 8px 0;
            page-break-inside: avoid;
        }
        .items-list li .title { 
            font-weight: 600; 
            color: #781D1D;
            font-size: 16px;
        }
        .items-list li .desc { 
            font-size: 13px; 
            color: #666;
            margin-top: 4px;
        }
        .footer { 
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            font-size: 12px;
            color: #888;
        }
        .signature { 
            text-align: right;
        }
        .signature-label {
            margin-bottom: 30px;
        }
        .signature-line { 
            width: 200px;
            border-bottom: 1px solid #333;
        }
        @media print {
            body { padding: 20px; }
            .no-print { display: none !important; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>✝ Danh Sách Cam Kết</h1>
        <p>Đức Tin & Người Ngoài Cuộc - Linh đạo Gặp Gỡ 2026</p>
    </div>
    <div class="date">Ngày: ${date}</div>
    <ul class="items-list">
        ${items.map((item, index) => `
            <li>
                <div class="title">${index + 1}. ${item.title}</div>
                ${item.desc ? `<div class="desc">💡 ${item.desc}</div>` : ''}
            </li>
        `).join('')}
    </ul>
    <div class="footer">
        <div>Tổng số: <strong>${items.length}</strong> hành động cam kết</div>
        <div class="signature">
            <div class="signature-label">Chữ ký:</div>
            <div class="signature-line"></div>
        </div>
    </div>
</body>
</html>`;

            // Open print window
            const printWindow = window.open('', '_blank', 'width=800,height=600');

            if (!printWindow) {
                alert('Trình duyệt đã chặn popup. Vui lòng cho phép popup để in.');
                return;
            }

            printWindow.document.write(printContent);
            printWindow.document.close();

            // Use setTimeout for more reliable print triggering
            setTimeout(() => {
                printWindow.focus();
                printWindow.print();
            }, 300);
        });
    }

    // Initialize
    loadSavedState();
}
