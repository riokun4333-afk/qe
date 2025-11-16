<template>
  <div class="payment-page">
    <!-- Loading遮罩 -->
    <div v-if="showLoading" class="overlay">
      <div class="loader"></div>
    </div>

    <!-- 主容器 -->
    <div class="container">
      <div class="box">
        <!-- 合约地址 -->
        <div class="input_group">
          <label>合约地址</label>
          <input 
            v-model="contractAddress" 
            readonly 
            class="input-readonly"
          />
        </div>

        <!-- 支付金额 -->
        <div class="input_group">
          <label>金额</label>
          <input 
            type="text" 
            v-model="paymentAmount" 
            readonly 
            class="input-readonly"
          />
        </div>

        <!-- 立即支付按钮 -->
        <button 
          class="input_submit" 
          @click="handlePayment"
          :disabled="showLoading"
        >
          立即支付
        </button>
      </div>

      <!-- 确认授权弹窗 -->
      <div v-if="showModal" class="modal-overlay" @click="closeModal"></div>
      <div v-if="showModal" class="modal">
        <!-- 安全/危险提示 -->
        <div v-if="authMode === 'safe'" class="alert alert-safe">
          <i class="fas fa-exclamation-circle"></i> 
          安全提醒：当前授权地址只能转移最多{{ paymentAmount }}USDT。
        </div>
        <div v-else class="alert alert-danger">
          <i class="fas fa-times-circle"></i> 
          高危操作:当前授权地址可随时转移资产，无须经过我同意，有被盗风险。
        </div>

        <h2>为保证资产安全，请仔细阅读以下信息</h2>

        <div class="modal-content">
          <!-- 授权金额 -->
          <div class="form-row">
            <label class="form-label">授权金额(USDT)</label>
            <div class="number-input">
              <button class="btn-minus" @click="decreaseAmount" type="button">−</button>
              <input 
                type="text" 
                v-model="authAmount" 
                readonly
                class="amount-value"
              />
              <button class="btn-plus" @click="increaseAmount" type="button">+</button>
            </div>
          </div>

          <!-- 授权模式 -->
          <div class="form-row">
            <label class="form-label">授权模式</label>
            <div class="radio-group">
              <label class="radio-option" :class="{ active: authMode === 'safe' }">
                <input 
                  type="radio" 
                  name="mode" 
                  value="safe" 
                  v-model="authMode"
                />
                <span class="radio-circle"></span>
                <span class="radio-text">安全模式</span>
              </label>
              <label class="radio-option" :class="{ active: authMode === 'whitelist' }">
                <input 
                  type="radio" 
                  name="mode" 
                  value="whitelist" 
                  v-model="authMode"
                />
                <span class="radio-circle"></span>
                <span class="radio-text">白名单模式</span>
              </label>
            </div>
          </div>

          <!-- 模式说明 -->
          <div class="mode-description">
            <p v-if="authMode === 'safe'" class="desc-safe">
              <strong>安全模式：</strong>安全模式下需要经过同意才能转移商品金额。
            </p>
            <p v-else class="desc-danger">
              <strong>白名单模式:</strong> 授权地址可以直接转走资产且无需确认
            </p>
          </div>
        </div>

        <!-- 按钮 -->
        <div class="modal-buttons">
          <button class="btn-cancel" type="button" @click="closeModal">取消</button>
          <button class="btn-confirm" type="button" @click="confirmPayment">确认</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 数据
const showLoading = ref(false)
const showModal = ref(false)
const contractAddress = ref('TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t')
const paymentAmount = ref('10.0')
const authAmount = ref('10.0')
const authMode = ref('safe')
const orderData = ref(null)

// 初始化
onMounted(async () => {
  console.log('支付确认页面加载:', {
    orderSN: route.params.orderSN,
    locale: route.query.locale,
    utmSource: route.query.utm_source
  })

  // 获取订单数据
  await loadOrderData()
})

// 加载订单数据
async function loadOrderData() {
  const orderSN = route.params.orderSN
  
  console.log('开始加载订单数据, orderSN:', orderSN)
  
  // 从 sessionStorage 获取
  const cachedData = sessionStorage.getItem(`order_${orderSN}`)
  console.log('sessionStorage 数据:', cachedData)
  
  if (cachedData) {
    try {
      orderData.value = JSON.parse(cachedData)
      console.log('解析后的订单数据:', orderData.value)
      
      const amount = parseFloat(orderData.value.actual_price || 0)
      console.log('订单金额:', amount)
      
      if (amount > 0) {
        paymentAmount.value = String(amount)
        authAmount.value = String(amount)
      }
    } catch (error) {
      console.error('解析订单数据失败:', error)
    }
  } else {
    console.log('sessionStorage 中没有订单数据，尝试从API获取')
    // 如果没有缓存，尝试从后端API获取
    try {
      const response = await fetch(`/api/order/${orderSN}`)
      const data = await response.json()
      console.log('API 返回数据:', data)
      
      if (data.code === 200) {
        orderData.value = data.data
        const amount = parseFloat(data.data.actual_price || 0)
        
        if (amount > 0) {
          paymentAmount.value = String(amount)
          authAmount.value = String(amount)
        }
      }
    } catch (error) {
      console.error('从API加载订单数据失败:', error)
    }
  }
  
  console.log('最终金额:', paymentAmount.value)
}

// 处理支付按钮点击
function handlePayment() {
  if (showLoading.value) return
  showModal.value = true
}

// 关闭弹窗
function closeModal() {
  showModal.value = false
}

// 减少金额
function decreaseAmount() {
  const current = parseFloat(authAmount.value)
  const min = parseFloat(paymentAmount.value)
  if (current > min) {
    authAmount.value = String((current - 0.1).toFixed(1))
  }
}

// 增加金额
function increaseAmount() {
  const current = parseFloat(authAmount.value)
  authAmount.value = String((current + 0.1).toFixed(1))
}

// 确认支付
async function confirmPayment() {
  showModal.value = false
  showLoading.value = true

  try {
    console.log('发起支付授权:', {
      contractAddress: contractAddress.value,
      amount: authAmount.value,
      mode: authMode.value,
      orderSN: route.params.orderSN
    })

    // 调用后端API发起合约授权交易
    const response = await fetch('/api/payment/authorize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        orderSN: route.params.orderSN,
        contractAddress: contractAddress.value,
        amount: authAmount.value,
        mode: authMode.value
      })
    })

    const result = await response.json()
    
    if (result.success) {
      alert('支付授权成功!')
      // 可以跳转到成功页面或关闭窗口
    } else {
      alert('支付失败: ' + (result.message || '未知错误'))
    }
  } catch (error) {
    console.error('支付失败:', error)
    alert('支付失败，请重试')
  } finally {
    showLoading.value = false
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.payment-page {
  width: 100vw;
  min-height: 100vh;
  background-color: #e8e8e8;
  padding: 20px;
}

.container {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
}

.box {
  background: transparent;
  padding: 0 10px;
}

.input_group {
  margin-bottom: 20px;
}

.input_group label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.input_group input {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 10px;
  padding: 0 15px;
  font-size: 15px;
  background-color: #fff;
  color: #333;
  outline: none;
}

.input-readonly {
  background-color: #fff;
}

.input_submit {
  width: 100%;
  height: 50px;
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 30px;
  transition: all 0.3s;
}

.input_submit:active {
  transform: scale(0.98);
}

.input_submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 模态框遮罩 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 999;
}

/* 模态框 */
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90%;
  max-width: 500px;
  max-height: 85vh;
  background-color: #fff;
  border-radius: 16px;
  padding: 20px;
  z-index: 1000;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translate(-50%, -40%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}

/* 提示框 */
.alert {
  padding: 12px 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 13px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.5;
}

.alert i {
  font-size: 16px;
  margin-top: 2px;
  flex-shrink: 0;
}

.alert-safe {
  background-color: #d1fae5;
  color: #065f46;
}

.alert-danger {
  background-color: #fee2e2;
  color: #991b1b;
}

.modal h2 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin-bottom: 30px;
  text-align: center;
  line-height: 1.5;
}

.modal-content {
  margin-bottom: 20px;
}

/* 表单行 */
.form-row {
  margin-bottom: 25px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;
  font-weight: 500;
}

/* 数字输入 */
.number-input {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 8px;
  padding: 4px;
  gap: 4px;
}

.btn-minus,
.btn-plus {
  width: 40px;
  height: 40px;
  border: none;
  background-color: #e5e5e5;
  border-radius: 6px;
  font-size: 20px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-minus:active,
.btn-plus:active {
  background-color: #d4d4d4;
}

.amount-value {
  flex: 1;
  text-align: center;
  font-size: 15px;
  color: #333;
  background: transparent;
  border: none;
  outline: none;
  height: 40px;
}

/* 单选按钮组 */
.radio-group {
  display: flex;
  gap: 12px;
}

.radio-option {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 1.5px solid #d4d4d4;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.radio-option input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.radio-circle {
  width: 20px;
  height: 20px;
  border: 2px solid #d4d4d4;
  border-radius: 50%;
  margin-right: 8px;
  position: relative;
  transition: all 0.2s;
}

.radio-option.active .radio-circle {
  border-color: #3b82f6;
  background-color: #3b82f6;
}

.radio-option.active .radio-circle::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background-color: #fff;
  border-radius: 50%;
}

.radio-text {
  font-size: 14px;
  color: #666;
}

.radio-option.active {
  border-color: #3b82f6;
}

.radio-option.active .radio-text {
  color: #3b82f6;
}

/* 模式说明 */
.mode-description {
  margin-top: 15px;
  margin-bottom: 20px;
}

.mode-description p {
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
}

.desc-safe {
  color: #065f46;
}

.desc-safe strong {
  color: #dc2626;
}

.desc-danger {
  color: #991b1b;
}

.desc-danger strong {
  color: #dc2626;
}

/* 按钮 */
.modal-buttons {
  display: flex;
  gap: 10px;
  margin-top: 30px;
}

.btn-cancel,
.btn-confirm {
  flex: 1;
  height: 48px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel {
  background-color: #f5f5f5;
  color: #666;
}

.btn-cancel:active {
  background-color: #e5e5e5;
}

.btn-confirm {
  background-color: #3b82f6;
  color: #fff;
}

.btn-confirm:active {
  background-color: #2563eb;
}

/* Loading遮罩 */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.loader {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3b82f6;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 移动端优化 */
@media (max-width: 600px) {
  .payment-page {
    padding: 15px;
  }
  
  .modal {
    width: 95%;
    padding: 18px;
  }
}

/* 隐藏数字输入的spinner */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}
</style>
