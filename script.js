document.addEventListener('DOMContentLoaded', () => {
    // 1. Data Simulasi
    const savingsGoals = {
        travel: {
            name: "Travel Escape",
            balance: 4500000,
            target: 15000000,
            duration: 24,
            monthly: 650000,
            activities: [
                { type: "in", amount: 450000 },
                { type: "out", amount: 50000 }
            ]
        },
        tech: {
            name: "New Tech Update",
            balance: 8400000,
            target: 18000000,
            duration: 20,
            monthly: 900000,
            activities: [
                { type: "in", amount: 700000 },
                { type: "out", amount: 0 }
            ]
        },
        treats: {
            name: "Personal Treats",
            balance: 1125000,
            target: 1500000,
            duration: 5,
            monthly: 300000,
            activities: [
                { type: "in", amount: 100000 },
                { type: "out", amount: 25000 }
            ]
        }
    };

    // 2. Fungsi Pembantu Format Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number);
    };

    // 3. Navigasi dan Render Halaman Detail
    const introPage = document.getElementById('intro-page');
    const detailPage = document.getElementById('detail-page');
    const goalCards = document.querySelectorAll('.goal-card');
    const backArrow = document.querySelector('.back-arrow');

    // Fungsi untuk menampilkan halaman detail
    const showDetailPage = (goalId) => {
        const goalData = savingsGoals[goalId];

        // Update Judul
        detailPage.querySelector('h2').textContent = goalData.name;

        // Update Kartu Utama
        document.getElementById('detail-balance').textContent = formatRupiah(goalData.balance);
        document.getElementById('detail-target').textContent = formatRupiah(goalData.target);
        document.getElementById('detail-duration').textContent = `${goalData.duration} month`;

        // Update Aktivitas Terbaru (menggunakan data treats sebagai default)
        const activityBoxes = detailPage.querySelectorAll('.activity-box');
        
        // Activity IN
        activityBoxes[0].querySelector('.activity-amount').textContent = formatRupiah(goalData.activities[0].amount);
        
        // Activity OUT
        activityBoxes[1].querySelector('.activity-amount').textContent = formatRupiah(goalData.activities[1].amount);


        // Transisi Halaman
        introPage.classList.remove('active');
        detailPage.classList.add('active');
    };

    // Event Listener untuk mengklik kartu tujuan
    goalCards.forEach(card => {
        card.addEventListener('click', () => {
            const goalId = card.getAttribute('data-goal');
            showDetailPage(goalId);
        });
    });

    // Event Listener untuk tombol kembali
    backArrow.addEventListener('click', () => {
        detailPage.classList.remove('active');
        introPage.classList.add('active');
    });

    // Tampilkan halaman intro saat dimuat
    introPage.classList.add('active');
});