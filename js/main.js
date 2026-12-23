// باز و بسته کردن منوی موبایل در همه صفحات
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// فیلتر کردن دسته بندی مبل ها در صفحه لیست اجناس
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('#catalog-grid .item-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // تغییر رنگ دکمه انتخاب شده
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // نشان دادن کارت های مربوط به همان دسته
    const category = btn.dataset.filter;
    productCards.forEach(card => {
      if (category === 'all' || card.dataset.cat === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// عوض کردن عکس بزرگ با کلیک روی عکس های کوچک در صفحه جزئیات
const mainImg = document.getElementById('main-view');
const thumbnails = document.querySelectorAll('.thumb');

thumbnails.forEach(thumb => {
  thumb.addEventListener('click', () => {
    const clickedImg = thumb.querySelector('img');
    if (mainImg && clickedImg) {
      mainImg.src = clickedImg.src;
    }
    thumbnails.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

// محاسبه قیمت کل و ثبت سفارش در صفحه ثبت سفارش
const orderForm = document.getElementById('order-form');
const prodSelect = document.getElementById('product-select');
const woodSelect = document.getElementById('wood-select');
const qtyInput = document.getElementById('qty-input');

function updateOrderSummary() {
  if (!prodSelect) return;

  const basePrice = Number(prodSelect.value);
  const woodExtra = Number(woodSelect.value);
  const quantity = Number(qtyInput.value) || 1;
  const finalTotal = (basePrice + woodExtra) * quantity;

  document.getElementById('sum-qty').textContent = quantity + ' ست';
  document.getElementById('total-price').textContent = finalTotal.toLocaleString() + ' افغانی';
}

// تغییر قیمت هنگام عوض کردن مدل مبل، چوب یا تعداد
if (prodSelect) {
  prodSelect.addEventListener('change', updateOrderSummary);
  woodSelect.addEventListener('change', updateOrderSummary);
  qtyInput.addEventListener('input', updateOrderSummary);
}

// نمایش پیام تایید بعد از ارسال فورم
if (orderForm) {
  orderForm.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('order-success').style.display = 'block';
    orderForm.reset();
    updateOrderSummary();
  });
}
