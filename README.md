import streamlit as st
import urllib.parse

# إعدادات الصفحة العامة
st.set_page_config(
    page_title="Zimo Store | متجر زيمو لشحن الألعاب",
    page_icon="🎮",
    layout="centered",
    initial_sidebar_state="collapsed"
)

# تصميم مخصص لتحسين المظهر ودعم اللغة العربية (RTL)
st.markdown("""
    <style>
    .main { text-align: right; direction: rtl; }
    h1, h2, h3 { color: #ff4b4b; text-align: center; }
    .stButton>button { width: 100%; background-color: #ff4b4b; color: white; font-weight: bold; }
    .box { padding: 20px; border-radius: 10px; background-color: #f0f2f6; margin-bottom: 15px; }
    </style>
    """, unsafe_allow_html=True)

# --- الواجهة الرئيسية ---
st.title("🎮 Zimo Store | متجر زيمو لشحن الألعاب")
st.write("<h3 style='text-align: center;'>شحن سريع، أمان مضمون، وأفضل الأسعار!</h3>", unsafe_allow_html=True)
st.markdown("---")

# قسم مميزات المتجر
st.subheader("✨ لماذا تختار Zimo؟")
col1, col2, col3 = st.columns(3)
with col1:
    st.markdown("<div class='box'>⚡ <b>سرعة فليكس</b><br>تسليم فوري خلال دقائق من الطلب.</div>", unsafe_allow_html=True)
with col2:
    st.markdown("<div class='box'>🛡️ <b>أمان 100%</b><br>طرق رسمية ومضمونة ضد الباند.</div>", unsafe_allow_html=True)
with col3:
    st.markdown("<div class='box'>💰 <b>أرخص الأسعار</b><br>عروض وتخفيضات يومية تناسبك.</div>", unsafe_allow_html=True)

st.markdown("---")

# --- قسم طلب الشحن ---
st.subheader("🛍️ اطلب شحن ألعابك الآن")

# 1. اختيار اللعبة
game = st.selectbox(
    "اختر اللعبة التي تريد شحنها:",
    ["فري فاير (Free Fire)", "ببجي موبايل (PUBG Mobile)", "فيفا موبايل (FC Mobile)", "روبلوكس (Roblox)"]
)

# 2. تحديد الكمية (العروض)
if game == "فري فاير (Free Fire)":
    package = st.selectbox("اختر العرض المناسب لك:", ["100 جوهرة", "210 جوهرة", "530 جوهرة", "الاشتراك الأسبوعي", "الاشتراك الشهري"])
elif game == "ببجي موبايل (PUBG Mobile)":
    package = st.selectbox("اختر العرض المناسب لك:", ["60 شدة", "325 شدة", "660 شدة", "تفعيل الرويال باس (Royal Pass)"])
else:
    package = st.selectbox("اختر العرض المناسب لك:", ["حزمة مخصصة (تواصل معنا للاتفاق)"])

# 3. إدخال بيانات اللاعب
player_id = st.text_input("أدخل معرف اللاعب (ID):", placeholder="مثال: 123456789")
player_name = st.text_input("اسم اللاعب في اللعبة (اختياري):", placeholder="مثال: Zimo_Hero")

# 4. طرق الدفع المتاحة
payment_method = st.radio(
    "اختر طريقة الدفع المفضلة لديك:",
    ["بريدي موب (BaridiMob)", "رصيد فليكسي (Flexy)", "محفظة إلكترونية (فودافون/زين كاش/باير)", "بطاقة بنكية"]
)

st.markdown("---")

# --- إرسال الطلب عبر الواتساب ---
# استبدل هذا الرقم برقم الواتساب الخاص بك (مع رمز الدول بدون علامة +)
MY_PHONE_NUMBER = "213562298385" 

if st.button("🚀 تأكيد الطلب وإرسال عبر الواتساب"):
    if player_id:
        # تجهيز نص الرسالة التلقائية للواتساب
        message = (
            f"مرحباً Zimo Store، أود طلب شحن لعبة:\n\n"
            f"🎮 اللعبة: {game}\n"
            f"📦 العرض: {package}\n"
            f"🆔 الآيدي (ID): {player_id}\n"
            f"👤 الاسم: {player_name if player_name else 'لم يذكر'}\n"
            f"💳 طريقة الدفع: {payment_method}\n\n"
            f"أرجو تزويدي بتفاصيل الدفع لإتمام العملية بسرعة!"
        )
        
        # تحويل النص إلى رابط ويب آمن للواتساب
        encoded_message = urllib.parse.quote(message)
        whatsapp_url = f"https://wa.me/{MY_PHONE_NUMBER}?text={encoded_message}"
        
        # توجيه المستخدم أو عرض الرابط
        st.success("تم تجهيز طلبك بنجاح!")
        st.markdown(f'<a href="{whatsapp_url}" target="_blank" style="text-align:center; display:block; padding:10px; background-color:#25D366; color:white; border-radius:5px; text-decoration:none; font-weight:bold;">اضغط هنا للانتقال للواتساب وإتمام الشحن 💬</a>', unsafe_allow_html=True)
    else:
        st.error("من فضلك، قم بإدخال معرف اللاعب (ID) أولاً لإتمام الطلب!")

# --- التذييل (Footer) ---
st.markdown("<br><br><p style='text-align: center; color: gray;'>جميع الحقوق محفوظة © 2026 لـ Zimo Store</p>", unsafe_allow_html=True)

