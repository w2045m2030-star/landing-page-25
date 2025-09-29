<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>لمبات LED A8 Pro - عرض خاص</title>
  <style>
    body {
      font-family: "Tahoma", sans-serif;
      margin: 0;
      padding: 0;
      background-color: #000;
      color: #fff;
      line-height: 1.6;
      text-align: center;
    }
    header {
      padding: 40px 20px;
      background: #111;
    }
    header img {
      max-width: 280px;
      border-radius: 10px;
      margin-bottom: 20px;
      animation: zoomIn 1.5s ease-in-out;
    }
    header h1 {
      font-size: 2.5em;
      color: #ffb400;
      margin-bottom: 10px;
      animation: slideUp 1.5s ease-out;
    }
    header p {
      font-size: 1.2em;
    }
    .price {
      font-size: 1.8em;
      margin: 20px 0;
    }
    .old-price {
      text-decoration: line-through;
      color: #aaa;
      margin-left: 10px;
    }
    .btn {
      display: inline-block;
      background: linear-gradient(90deg, #ff5722, #ff9800);
      color: #fff;
      padding: 15px 35px;
      font-size: 1.3em;
      font-weight: bold;
      border-radius: 12px;
      text-decoration: none;
      margin-top: 20px;
      animation: pulse 3s infinite;
      transition: 0.3s;
    }
    .btn:hover {
      background: linear-gradient(90deg, #e64a19, #f57c00);
      transform: scale(1.05);
    }
    section {
      padding: 40px 20px;
    }
    section h2 {
      color: #ffb400;
      margin-bottom: 20px;
      font-size: 1.8em;
    }
    .card {
      background: #111;
      padding: 15px;
      margin: 10px auto;
      border-radius: 8px;
      max-width: 500px;
      font-size: 1.1em;
    }
    section img {
      max-width: 100%;
      border-radius: 12px;
      margin-top: 20px;
    }
    footer {
      background: #111;
      padding: 15px;
      font-size: 1em;
      color: #aaa;
    }
    /* المؤقت */
    #countdown {
      font-size: 1.6em;
      font-weight: bold;
      color: #ff4444;
      margin: 15px 0;
    }
    /* الحركات */
    @keyframes zoomIn {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(30px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
  </style>
</head>
<body>

  <!-- الهيدر -->
  <header>
    <img src="/led-a8pro.jpg" alt="لمبات LED A8 Pro">
    <h1>لمبات LED A8 Pro للسيارات</h1>
    <p>إضاءة أقوى • عمر أطول • قيادة أكثر أمانًا</p>
    <div class="price">
      <span class="old-price">149 ريال</span>
      <span>🔥 99 ريال فقط</span>
    </div>
    <p>🚚 التوصيل مجاني داخل الرياض • جميع المقاسات متوفرة</p>
    <a class="btn" href="https://wa.me/966573763898?text=السلام%20عليكم%20،%20أرغب%20بطلب%20لمبات%20LED%20A8%20Pro%20بسعر%20العرض%2099%20ريال%20مع%20توصيل%20مجاني%20داخل%20الرياض%20🚗">اطلب الآن عبر واتساب</a>
  </header>

  <!-- صورة الاستخدام -->
  <section>
    <h2>🔆 لمبات A8 Pro في الاستخدام</h2>
    <img src="/car-lights.jpg" alt="إضاءة لمبات LED في السيارة">
  </section>

  <!-- المميزات -->
  <section>
    <h2>✨ المميزات</h2>
    <div class="card">💡 45,000 لومن إضاءة قوية</div>
    <div class="card">⏳ عمر 70,000 ساعة تشغيل</div>
    <div class="card">❄️ تبريد مروحة 22,000 دورة/دقيقة</div>
    <div class="card">💧 مقاوم للماء والغبار (IP68)</div>
  </section>

  <!-- المواصفات -->
  <section>
    <h2>🔧 التفاصيل التقنية</h2>
    <div class="card">اللون: 6500K</div>
    <div class="card">الطاقة: 120 واط / 12 فولت</div>
    <div class="card">12 شريحة LED</div>
    <div class="card">درجة حرارة التشغيل: حتى 120° مئوية</div>
    <div class="card">معالج Termitor ضد الترميش</div>
  </section>

  <!-- العرض + المؤقت -->
  <section>
    <h2>🎁 العرض الخاص</h2>
    <p><span class="old-price">149 ريال</span> → <strong>🔥 99 ريال فقط</strong></p>
    <p>🚚 التوصيل مجاني داخل الرياض</p>
    <div id="countdown">العرض ينتهي خلال: 24:00:00</div>
    <a class="btn" href="https://wa.me/966573763898?text=السلام%20عليكم%20،%20أرغب%20بطلب%20لمبات%20LED%20A8%20Pro%20بسعر%20العرض%2099%20ريال%20مع%20توصيل%20مجاني%20داخل%20الرياض%20🚗">اطلب الآن عبر واتساب</a>
  </section>

  <!-- الفوتر -->
  <footer>
    الدفع عند الاستلام • التوصيل مجاني • ضمان الجودة الأصلية
  </footer>

  <script>
    // المؤقت 24 ساعة
    function startCountdown(duration) {
      let timer = duration, hours, minutes, seconds;
      setInterval(function () {
        hours = parseInt(timer / 3600, 10);
        minutes = parseInt((timer % 3600) / 60, 10);
        seconds = parseInt(timer % 60, 10);

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        document.getElementById("countdown").textContent =
          "العرض ينتهي خلال: " + hours + ":" + minutes + ":" + seconds;

        if (--timer < 0) {
          timer = 0;
        }
      }, 1000);
    }

    window.onload = function () {
      const twentyFourHours = 24 * 60 * 60; // 24 ساعة
      startCountdown(twentyFourHours);
    };
  </script>
</body>
</html>
