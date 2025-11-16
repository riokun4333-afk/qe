<template>
  <div class="min-h-screen bg-gray-100 py-8 px-4">
    <div class="max-w-3xl mx-auto space-y-6">
      <!-- 顶部横幅 -->
      <div class="bg-white rounded-xl shadow-custom overflow-hidden">
        <img
          src="https://hw196.cc/static/img/4419eca59b402c97b69887018e76bd9c.gif"
          alt="好旺担保"
          class="w-full h-auto"
        />
      </div>

      <!-- 商户信息卡片 -->
      <div class="bg-white rounded-xl shadow-custom overflow-hidden p-4 relative">
        <div class="absolute left-0 top-4 h-12 w-1 bg-blue-500"></div>
        <div class="bg-blue-500 px-4 py-2 rounded">
          <h2 class="text-white text-center" style="margin: 0;">商户信息</h2>
        </div>
        <div class="p-6 space-y-4 relative">
          <div class="flex items-start gap-3">
            <span class="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
              商户名称
            </span>
            <span class="text-gray-700">
              {{ shopConfig.merchant_name }}
            </span>
          </div>
          <div class="flex items-start gap-3">
            <span class="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
              telegram客服
            </span>
            <a 
              :href="shopConfig.telegram_customer_service" 
              target="_blank"
              class="text-blue-500 underline"
            >
              {{ shopConfig.telegram_customer_name }}
            </a>
          </div>
          <div class="flex items-start gap-3">
            <span class="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
              公告
            </span>
            <span class="text-gray-700">
              {{ shopConfig.announcement }}
            </span>
          </div>
        </div>
      </div>

      <!-- 选择商品卡片 -->
      <div class="bg-white rounded-xl shadow-custom overflow-hidden p-4 relative">
        <div class="absolute left-0 top-4 h-12 w-1 bg-green"></div>
        <div class="bg-green px-4 py-3 rounded">
          <h2 class="text-white text-center" style="margin: 0;">选择商品</h2>
        </div>
        <div class="p-6 space-y-5">
          <!-- 商品分类 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              * 商品分类
            </label>
            <div class="flex-1 relative">
              <select
                v-model="formData.categoryId"
                @change="onCategoryChange"
                class="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none pr-8"
              >
                <option value="">点击搜索分类</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
              <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <!-- 商品名称 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              * 商品名称
            </label>
            <div class="flex-1 relative">
              <select
                v-model="formData.goodsId"
                @change="onGoodsChange"
                :disabled="!formData.categoryId"
                class="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none pr-8"
              >
                <option value="">点击搜索项目</option>
                <option v-for="product in filteredGoods" :key="product.id" :value="product.id">
                  {{ product.name }}
                </option>
              </select>
              <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <!-- 商品单价 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              商品单价
            </label>
            <div class="flex-1 flex items-center gap-2">
              <button
                disabled
                class="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
              >
                −
              </button>
              <input
                type="text"
                :value="currentPrice"
                readonly
                class="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-gray-50 text-gray-500"
              />
              <button
                disabled
                class="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
              >
                +
              </button>
            </div>
          </div>

          <!-- 商品库存 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              商品库存
            </label>
            <div class="flex-1 flex items-center gap-2">
              <button
                disabled
                class="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
              >
                −
              </button>
              <input
                type="text"
                :value="currentStock"
                readonly
                class="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-gray-50 text-gray-500"
              />
              <button
                disabled
                class="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
              >
                +
              </button>
            </div>
          </div>

          <!-- 购买数量 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              * 购买数量
            </label>
            <div class="flex-1 flex items-center gap-2">
              <button
                type="button"
                @click="decreaseQuantity"
                class="w-8 h-8 border border-gray-300 rounded bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600"
                style="line-height: 1;"
              >
                −
              </button>
              <input
                type="text"
                v-model.number="formData.quantity"
                class="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-white"
                style="color: #000000;"
              />
              <button
                type="button"
                @click="increaseQuantity"
                class="w-8 h-8 border border-gray-300 rounded bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600"
                style="line-height: 1;"
              >
                +
              </button>
            </div>
          </div>

          <!-- 选择国家 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              * 选择国家
            </label>
            <div class="flex-1 relative">
              <select
                v-model="formData.country"
                class="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none pr-8"
              >
                <option value="">点击搜索国家</option>
                <option value="+86">CN/中国 +86</option>
                <option value="+852">HK/香港 +852</option>
                <option value="+853">MO/澳门 +853</option>
                <option value="+886">TW/台湾 +886</option>
                <option value="+1">US/美国 +1</option>
                <option value="+1">CA/加拿大 +1</option>
                <option value="+44">GB/英国 +44</option>
                <option value="+81">JP/日本 +81</option>
                <option value="+82">KR/韩国 +82</option>
                <option value="+65">SG/新加坡 +65</option>
                <option value="+61">AU/澳大利亚 +61</option>
                <option value="+64">NZ/新西兰 +64</option>
                <option value="+49">DE/德国 +49</option>
                <option value="+33">FR/法国 +33</option>
                <option value="+39">IT/意大利 +39</option>
                <option value="+34">ES/西班牙 +34</option>
                <option value="+31">NL/荷兰 +31</option>
                <option value="+32">BE/比利时 +32</option>
                <option value="+41">CH/瑞士 +41</option>
                <option value="+43">AT/奥地利 +43</option>
                <option value="+45">DK/丹麦 +45</option>
                <option value="+46">SE/瑞典 +46</option>
                <option value="+47">NO/挪威 +47</option>
                <option value="+358">FI/芬兰 +358</option>
                <option value="+7">RU/俄罗斯 +7</option>
                <option value="+48">PL/波兰 +48</option>
                <option value="+420">CZ/捷克 +420</option>
                <option value="+351">PT/葡萄牙 +351</option>
                <option value="+30">GR/希腊 +30</option>
                <option value="+36">HU/匈牙利 +36</option>
                <option value="+91">IN/印度 +91</option>
                <option value="+60">MY/马来西亚 +60</option>
                <option value="+66">TH/泰国 +66</option>
                <option value="+84">VN/越南 +84</option>
                <option value="+62">ID/印度尼西亚 +62</option>
                <option value="+63">PH/菲律宾 +63</option>
                <option value="+95">MM/缅甸 +95</option>
                <option value="+855">KH/柬埔寨 +855</option>
                <option value="+856">LA/老挝 +856</option>
                <option value="+673">BN/文莱 +673</option>
                <option value="+880">BD/孟加拉 +880</option>
                <option value="+92">PK/巴基斯坦 +92</option>
                <option value="+94">LK/斯里兰卡 +94</option>
                <option value="+977">NP/尼泊尔 +977</option>
                <option value="+98">IR/伊朗 +98</option>
                <option value="+964">IQ/伊拉克 +964</option>
                <option value="+966">SA/沙特 +966</option>
                <option value="+971">AE/阿联酋 +971</option>
                <option value="+972">IL/以色列 +972</option>
                <option value="+90">TR/土耳其 +90</option>
                <option value="+20">EG/埃及 +20</option>
                <option value="+27">ZA/南非 +27</option>
                <option value="+234">NG/尼日利亚 +234</option>
                <option value="+254">KE/肯尼亚 +254</option>
                <option value="+52">MX/墨西哥 +52</option>
                <option value="+55">BR/巴西 +55</option>
                <option value="+54">AR/阿根廷 +54</option>
                <option value="+56">CL/智利 +56</option>
                <option value="+57">CO/哥伦比亚 +57</option>
                <option value="+51">PE/秘鲁 +51</option>
              </select>
              <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <!-- 指定性别 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              指定性别
            </label>
            <div class="flex-1 flex items-center gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.gender"
                  value="random"
                  class="w-4 h-4 text-blue-500"
                />
                <span class="text-gray-700">随机</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.gender"
                  value="male"
                  class="w-4 h-4 text-blue-500"
                />
                <span class="text-gray-700">男</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  v-model="formData.gender"
                  value="female"
                  class="w-4 h-4 text-blue-500"
                />
                <span class="text-gray-700">女</span>
              </label>
            </div>
          </div>

          <!-- 邮箱 -->
          <div class="flex items-center gap-4 relative">
            <div class="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1 bg-green"></div>
            <label class="text-gray-700 whitespace-nowrap w-20">
              * 邮箱
            </label>
            <div class="flex-1">
              <input
                type="email"
                v-model="formData.email"
                placeholder="下单后系统自动发送到此邮箱"
                class="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 placeholder:text-gray-400"
              />
            </div>
          </div>

          <!-- 合计金额 -->
          <div class="bg-orange-50 border border-orange-200 rounded px-4 py-3">
            <span class="text-orange-600">
              总金额 {{ totalAmount }} USDT
            </span>
          </div>

          <!-- 立即下单按钮 -->
          <button
            type="button"
            @click="handleSubmit"
            :disabled="isSubmitting"
            class="w-full text-white py-3 rounded text-center hover:opacity-90 bg-green"
          >
            {{ buttonText }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// API 基础路径
const API_BASE = 'https://sisn113.cc/api'

// 数据状态
const shopConfig = ref({
  merchant_name: '好旺担保',
  telegram_customer_service: 'https://t.me/bailu',
  telegram_customer_name: '白鹿',
  announcement: '由于收款通道风控，本店只支持USDT付款'
})
const categories = ref([])
const goods = ref([])
const filteredGoods = ref([])
const selectedGoods = ref(null)

const formData = ref({
  categoryId: '',
  goodsId: '',
  country: '',
  gender: 'random',
  email: '',
  quantity: 1
})

const isSubmitting = ref(false)
const buttonText = ref('立即下单')

// 加载商店配置
async function loadShopConfig() {
  try {
    const response = await fetch(`${API_BASE}/shop-config`)
    const data = await response.json()
    shopConfig.value = data
  } catch (error) {
    console.error('加载配置失败:', error)
  }
}

// 加载商品分类
async function loadCategories() {
  try {
    const response = await fetch(`${API_BASE}/shop-categories`)
    const data = await response.json()
    if (data.success) {
      categories.value = data.data
    }
  } catch (error) {
    console.error('加载分类失败:', error)
  }
}

// 加载商品列表
async function loadGoods() {
  try {
    const response = await fetch(`${API_BASE}/shop-products`)
    const data = await response.json()
    if (data.success) {
      goods.value = data.data
    }
  } catch (error) {
    console.error('加载商品失败:', error)
    goods.value = []
  }
}

// 当分类改变时
function onCategoryChange() {
  if (formData.value.categoryId) {
    filteredGoods.value = goods.value.filter(
      g => g.category_id === parseInt(formData.value.categoryId)
    )
  } else {
    filteredGoods.value = []
  }
  formData.value.goodsId = ''
  selectedGoods.value = null
}

// 当商品改变时
function onGoodsChange() {
  if (formData.value.goodsId) {
    selectedGoods.value = goods.value.find(
      g => g.id === parseInt(formData.value.goodsId)
    )
  } else {
    selectedGoods.value = null
  }
}

// 当前价格
const currentPrice = computed(() => {
  return selectedGoods.value ? parseFloat(selectedGoods.value.price).toFixed(2) : '0.00'
})

// 当前库存
const currentStock = computed(() => {
  return selectedGoods.value ? selectedGoods.value.stock : 0
})

// 计算总金额
const totalAmount = computed(() => {
  if (!selectedGoods.value) return '0.00'
  return (parseFloat(selectedGoods.value.price) * formData.value.quantity).toFixed(2)
})

// 增加数量
function increaseQuantity() {
  formData.value.quantity++
}

// 减少数量
function decreaseQuantity() {
  if (formData.value.quantity > 1) {
    formData.value.quantity--
  }
}

// 重置表单
function resetForm() {
  formData.value = {
    categoryId: '',
    goodsId: '',
    country: '',
    gender: 'random',
    email: '',
    quantity: 1
  }
  selectedGoods.value = null
  filteredGoods.value = []
}

// 处理表单提交
async function handleSubmit() {
  if (isSubmitting.value) {
    return
  }

  // 验证输入
  if (!formData.value.categoryId || !formData.value.goodsId) {
    alert('请选择商品分类和商品')
    return
  }

  if (!formData.value.country) {
    alert('请选择国家')
    return
  }

  const { email } = formData.value

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert('请输入正确的邮箱地址')
    return
  }

  if (!confirm(`确认支付 ${totalAmount.value} USDT？`)) {
    return
  }

  isSubmitting.value = true
  buttonText.value = '正在发起支付请求...'

  try {
    const formBody = new URLSearchParams()
    formBody.append('title', selectedGoods.value.name)
    formBody.append('price', totalAmount.value)
    formBody.append('amount', formData.value.quantity)
    formBody.append('pay_amount', totalAmount.value)
    formBody.append('email', email)
    formBody.append('country', formData.value.country)
    formBody.append('gender', formData.value.gender)
    formBody.append('img_path', '/hwdb/static/picture/hwdb.jpg')
    formBody.append('goods_id', formData.value.goodsId)

    const response = await fetch('/custom-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: formBody
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const responseData = await response.json()

    if (responseData.url) {
      // 将后端完整 URL 转换为相对路径，隐藏后端域名
      let redirectUrl = responseData.url
      try {
        const url = new URL(redirectUrl)
        redirectUrl = url.pathname + url.search + url.hash
      } catch (e) {
        // 如果已经是相对路径，直接使用
      }
      
      buttonText.value = '提交成功，即将跳转...'
      setTimeout(() => {
        window.location.href = redirectUrl
      }, 1500)
    } else {
      alert('获取支付链接失败，请稍后重试')
      resetButton()
    }
  } catch (error) {
    console.error('提交订单错误:', error)
    console.error('错误详情:', error.message)
    alert('提交订单失败，请稍后重试')
    resetButton()
  }
}

function resetButton() {
  isSubmitting.value = false
  buttonText.value = '立即下单'
}

// 页面加载时初始化
onMounted(() => {
  loadShopConfig()
  loadCategories()
  loadGoods()
})

// 监听页面可见性变化
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    resetButton()
  }
})

// 监听页面显示事件（前进/后退按钮）
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    resetButton()
  }
})
</script>

<style scoped>
/* 保持原有样式 */
.bg-gray-100 { background-color: #f3f4f6; }
.bg-white { background-color: #ffffff; }
.bg-blue-500 { background-color: #3b82f6; }
.bg-blue-50 { background-color: #eff6ff; }
.bg-orange-50 { background-color: #fff7ed; }
.bg-gray-50 { background-color: #f9fafb; }
.bg-green { background-color: #67c23a; }
.text-white { color: #ffffff; }
.text-gray-700 { color: #374151; }
.text-gray-600 { color: #4b5563; }
.text-gray-500 { color: #6b7280; }
.text-gray-400 { color: #9ca3af; }
.text-blue-500 { color: #3b82f6; }
.text-orange-600 { color: #ea580c; }
.text-orange-400 { color: #fb923c; }
input[type="text"], input[type="email"] { color: #000000; }
.border-gray-300 { border-color: #d1d5db; }
.border-orange-200 { border-color: #fed7aa; }
.min-h-screen { min-height: 100vh; }
.py-8 { padding-top: 2rem; padding-bottom: 2rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.p-4 { padding: 1rem; }
.p-6 { padding: 1.5rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
.pr-8 { padding-right: 2rem; }
.max-w-3xl { max-width: 48rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-5 > * + * { margin-top: 1.25rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }
.gap-2 { gap: 0.5rem; }
.rounded-xl { border-radius: 0.75rem; }
.rounded { border-radius: 0.25rem; }
.shadow-custom { box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15), 0 4px 6px rgba(0, 0, 0, 0.1); }
.overflow-hidden { overflow: hidden; }
.relative { position: relative; }
.absolute { position: absolute; }
.left-0 { left: 0; }
.top-4 { top: 1rem; }
.right-3 { right: 0.75rem; }
.top-1\/2 { top: 50%; }
.-left-10 { left: -2.5rem; }
.-translate-y-1\/2 { transform: translateY(-50%); }
.h-12 { height: 3rem; }
.h-8 { height: 2rem; }
.w-1 { width: 0.25rem; }
.w-full { width: 100%; }
.w-20 { width: 5rem; }
.w-8 { width: 2rem; }
.w-4 { width: 1rem; }
.h-4 { height: 1rem; }
.h-auto { height: auto; }
.flex { display: flex; }
.flex-1 { flex: 1 1 0%; }
.items-start { align-items: flex-start; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.whitespace-nowrap { white-space: nowrap; }
.text-center { text-align: center; }
.border { border-width: 1px; }
.appearance-none { appearance: none; }
.pointer-events-none { pointer-events: none; }
.cursor-not-allowed { cursor: not-allowed; }
.underline { text-decoration: underline; }
.hover\:bg-gray-50:hover { background-color: #f9fafb; }
.hover\:text-orange-600:hover { color: #ea580c; }
.hover\:opacity-90:hover { opacity: 0.9; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
select:disabled { opacity: 0.6; cursor: not-allowed; background-color: #f3f4f6; }
input[type="text"],
input[type="email"],
select { outline: none; }
input[type="text"]:focus,
input[type="email"]:focus,
select:focus { border-color: #67c23a; box-shadow: 0 0 0 3px rgba(103, 194, 58, 0.1); }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.leading-none { line-height: 1; }
.placeholder\:text-gray-400::placeholder { color: #9ca3af; }
@media (max-width: 768px) {
  .max-w-3xl { max-width: 100%; }
  .px-4 { padding-left: 0.5rem; padding-right: 0.5rem; }
  .-left-10 { left: -1rem; }
}
</style>
