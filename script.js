document.addEventListener('DOMContentLoaded', () => {
    const UNIT_PRICE = 900;
    const DELIVERY_CHARGE = 100;

    // ইংরেজি সংখ্যাকে বাংলায় রূপান্তরের হেল্পার
    const toBanglaDigit = (num) => {
        const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return num.toString().replace(/\d/g, (d) => bnDigits[d]);
    };

    // ১. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
        const btn = item.querySelector('.faq-question');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach((el) => {
                el.classList.remove('active');
                const sign = el.querySelector('span');
                if (sign) sign.textContent = '+';
            });
            if (!isActive) {
                item.classList.add('active');
                const sign = item.querySelector('span');
                if (sign) sign.textContent = '−';
            }
        });
    });

    // ২. অর্ডার ফর্ম কোয়ান্টিটি ও প্রাইস আপডেট
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyInput = document.getElementById('qtyInput');
    const summaryQty = document.getElementById('summaryQty');
    const subtotalAmount = document.getElementById('subtotalAmount');
    const totalAmount = document.getElementById('totalAmount');
    const btnTotal = document.getElementById('btnTotal');

    const updatePrice = () => {
        if (!qtyInput) return;
        const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
        qtyInput.value = qty;

        const subtotal = qty * UNIT_PRICE;
        const total = subtotal + DELIVERY_CHARGE;

        if (summaryQty) summaryQty.textContent = toBanglaDigit(qty);
        if (subtotalAmount) subtotalAmount.textContent = `${toBanglaDigit(subtotal)} টাকা`;
        if (totalAmount) totalAmount.textContent = `${toBanglaDigit(total)} টাকা`;
        if (btnTotal) btnTotal.textContent = toBanglaDigit(total);
    };

    if (qtyMinus && qtyPlus && qtyInput) {
        qtyMinus.addEventListener('click', () => {
            const current = parseInt(qtyInput.value, 10) || 1;
            if (current > 1) {
                qtyInput.value = current - 1;
                updatePrice();
            }
        });

        qtyPlus.addEventListener('click', () => {
            const current = parseInt(qtyInput.value, 10) || 1;
            qtyInput.value = current + 1;
            updatePrice();
        });
    }

    // ৩. অর্ডার সাবমিট করলে প্রিভিউর জন্য ডেটা সেভ করে thank-you.html এ পাঠানো
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const qty = parseInt(qtyInput.value, 10) || 1;
            const total = qty * UNIT_PRICE + DELIVERY_CHARGE;

            const orderData = {
                orderId: '#GS-' + Math.floor(1000 + Math.random() * 9000),
                name: document.getElementById('custName').value.trim(),
                phone: document.getElementById('custPhone').value.trim(),
                address: document.getElementById('custAddress').value.trim(),
                qty: qty,
                total: total
            };

            sessionStorage.setItem('ghoroaSwadOrder', JSON.stringify(orderData));
            window.location.href = 'thank-you.html';
        });
    }

    // ৪. থ্যাংক ইউ পেইজে অর্ডারের তথ্য দেখানো
    const tyOrderId = document.getElementById('tyOrderId');
    if (tyOrderId) {
        const saved = sessionStorage.getItem('ghoroaSwadOrder');
        if (saved) {
            const data = JSON.parse(saved);
            tyOrderId.textContent = data.orderId;
            document.getElementById('tyName').textContent = data.name;
            document.getElementById('tyPhone').textContent = data.phone;
            document.getElementById('tyAddress').textContent = data.address;
            document.getElementById('tyQty').textContent = `কুমড়াবড়ি (৫০০ গ্রাম) × ${toBanglaDigit(data.qty)} জার`;
            document.getElementById('tyTotal').textContent = `${toBanglaDigit(data.total)} টাকা`;
        }
    }
});
