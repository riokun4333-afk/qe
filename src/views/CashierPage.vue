<template>
  <div class="cashier-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-title">
        <i class="fas fa-shopping-cart"></i>
        订单支付
      </div>

      <!-- 订单信息卡片 -->
      <div class="order-info-card">
        <div class="status-badge">
          <i class="fas fa-clock"></i>
          等待支付
        </div>

        <div class="order-details">
          <div class="detail-row">
            <span class="detail-label">订单号</span>
            <span class="detail-value">{{ orderData.orderSN }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">商品名称</span>
            <span class="detail-value">{{ orderData.title }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">购买数量</span>
            <span class="detail-value">{{ orderData.buy_amount }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">订单金额</span>
            <span class="detail-value price">{{ orderData.actual_price }} USDT</span>
          </div>
        </div>
      </div>

      <!-- 支付方式选择 -->
      <div class="payment-card">
        <div class="payment-tabs">
          <button 
            :class="['tab-btn', { active: activeTab === 'quick' }]"
            @click="activeTab = 'quick'"
          >
            快捷支付
          </button>
          <button 
            :class="['tab-btn', { active: activeTab === 'manual' }]"
            @click="activeTab = 'manual'"
          >
            手动支付
          </button>
        </div>

        <!-- 快捷支付内容 -->
        <div v-show="activeTab === 'quick'" class="tab-content">
          <div class="wallet-options">
            <div 
              v-for="wallet in wallets" 
              :key="wallet.id"
              class="wallet-option"
              :class="{ selected: selectedWallet === wallet.id }"
              @click="selectWallet(wallet)"
            >
              <img :src="wallet.logo" :alt="wallet.name">
              <div class="wallet-info">
                <span class="wallet-name">{{ wallet.name }}</span>
                <span class="wallet-tags">
                  <span v-if="wallet.recommended" class="tag-recommend">【推荐】</span>
                  <span class="tag-fast">快捷支付</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 手动支付内容 -->
        <div v-show="activeTab === 'manual'" class="tab-content">
          <div class="manual-payment-section">
            <div class="tip">
              USDT - 请选择付款钱包(下滑获取更多)
            </div>
            
            <div class="manual-wallets">
              <!-- imToken -->
              <div class="manual-wallet-item" @click="showWalletModal('imToken')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/imToken.png" alt="imToken">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">imToken - TRC20 / ERC20 / BEP20</div>
                  <div class="wallet-tag-fast">尝试使用手动支付</div>
                </div>
              </div>

              <!-- TokenPocket -->
              <div class="manual-wallet-item" @click="showWalletModal('tokenpocket')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/tokenPocket.png" alt="TokenPocket">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">TokenPocket - TRC20 / ERC20 / BEP20</div>
                  <div class="wallet-tag-fast">尝试使用手动支付</div>
                </div>
              </div>

              <!-- TronLink -->
              <div class="manual-wallet-item" @click="showWalletModal('TRONLINK')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/tronLink.png" alt="TronLink">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">TronLink - TRC20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>

              <!-- BitGet Wallet -->
              <div class="manual-wallet-item" @click="showWalletModal('BitGet')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/bitget.png" alt="BitGet Wallet">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">Bitget Wallet / BitKeep - ERC20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>

              <!-- MetaMask -->
              <div class="manual-wallet-item" @click="showWalletModal('MetaMask')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/metaMask.png" alt="MetaMask">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">MetaMask - ERC20 / BEP20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>

              <!-- Trust Wallet -->
              <div class="manual-wallet-item" @click="showWalletModal('Trust')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/QQ20251115-132704.png" alt="Trust Wallet">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">Trust Wallet - TRC20 / ERC20 / BEP20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>

              <!-- Coinbase Wallet -->
              <div class="manual-wallet-item" @click="showWalletModal('Coinbase')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/QQ20251115-133805.png" alt="Coinbase Wallet">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">Coinbase Wallet - ERC20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>

              <!-- Bitpie -->
              <div class="manual-wallet-item" @click="showWalletModal('Bitpie')">
                <div class="wallet-icon">
                  <img src="https://cy-747263170.imgix.net/QQ20251115-132101.png" alt="Bitpie">
                </div>
                <div class="wallet-info-text">
                  <div class="wallet-name-text">Bitpie - TRC20 / ERC20</div>
                  <div class="wallet-tag-manual">手动支付</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 图片查看模态框 -->
    <div v-if="showImageModal" class="image-modal" @click="closeImageModal">
      <img :src="modalImageSrc" alt="查看大图">
    </div>

    <!-- 钱包教程弹窗 -->
    <div v-if="showWalletTutorial" class="wallet-modal-overlay" @click="closeWalletModal">
      <div class="wallet-modal" @click.stop>
        <div class="modal-header">
          <h2>操作流程</h2>
          <button class="close-btn" @click="closeWalletModal">×</button>
        </div>
        
        <div class="modal-notice">
          <div class="notice-icon">ℹ️</div>
          <div class="notice-text">点击查看大图</div>
        </div>

        <div class="modal-teach-images">
          <img src="/middleway/static/images/teach/1.png" alt="教程1" @click="viewImage($event)">
          <img src="/middleway/static/images/teach/2.png" alt="教程2" @click="viewImage($event)">
        </div>

        <div class="modal-link-section">
          <div class="link-box">
            {{ paymentLink }}
          </div>
        </div>

        <div class="modal-btn">
          <button @click="copyAndClose">复制并关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const activeTab = ref('quick')
const selectedWallet = ref(null)
const orderData = ref({})
const showImageModal = ref(false)
const modalImageSrc = ref('')
const showWalletTutorial = ref(false)
const currentWallet = ref('')

// 钱包列表
const wallets = ref([
  {
    id: 'imToken',
    name: 'imToken - TRC20 / ERC20 / BEP20',
    logo: 'https://cy-747263170.imgix.net/imToken.png',
    recommended: true,
    deepLink: 'imtokenv2://navigate?screen=DappView&url='
  },
  {
    id: 'tokenpocket',
    name: 'TokenPocket - TRC20 / ERC20 / BEP20',
    logo: 'https://cy-747263170.imgix.net/tokenPocket.png',
    recommended: true,
    deepLink: 'tpdapp://open?params='
  },
  {
    id: 'TRONLINK',
    name: 'TronLink - TRC20',
    logo: 'https://cy-747263170.imgix.net/tronLink.png',
    recommended: true,
    deepLink: null // 需要特殊处理
  },
  {
    id: 'BitGet',
    name: 'Bitget Wallet / BitKeep - TRC20 / ERC20',
    logo: 'https://cy-747263170.imgix.net/bitget.png',
    recommended: false,
    deepLink: 'bitget://navigate_to?url='
  },
  {
    id: 'MetaMask',
    name: 'MetaMask - ERC20 / BEP20',
    logo: 'https://cy-747263170.imgix.net/metaMask.png',
    recommended: false,
    deepLink: 'https://metamask.app.link/dapp/'
  },
  {
    id: 'Trust',
    name: 'Trust Wallet - TRC20 / ERC20 / BEP20',
    logo: 'https://cy-747263170.imgix.net/QQ20251115-132704.png',
    recommended: false,
    deepLink: 'trust://open_url?url='
  },
  {
    id: 'Coinbase',
    name: 'Coinbase Wallet - ERC20',
    logo: 'https://cy-747263170.imgix.net/QQ20251115-133805.png',
    recommended: false,
    deepLink: 'https://go.cb-w.com/dapp?cb_url='
  },
  {
    id: 'Bitpie',
    name: 'Bitpie - TRC20 / ERC20',
    logo: 'https://cy-747263170.imgix.net/QQ20251115-132101.png',
    recommended: false,
    deepLink: null // 需要特殊处理
  }
])

// 手动支付链接
const paymentLink = computed(() => {
  return `${window.location.origin}/payment/${orderData.value.orderSN}`
})

// 从URL获取订单号并加载订单数据
onMounted(async () => {
  const orderSN = route.params.orderSN
  if (orderSN) {
    await loadOrderData(orderSN)
  }
})

// 加载订单数据（从缓存或API）
async function loadOrderData(orderSN) {
  // 先尝试从 sessionStorage 获取
  const cachedData = sessionStorage.getItem(`order_${orderSN}`)
  if (cachedData) {
    orderData.value = JSON.parse(cachedData)
    return
  }

  // 如果没有缓存，从后端API获取
  try {
    const response = await fetch(`https://sisn113.cc/api/order/${orderSN}`)
    const data = await response.json()
    if (data.code === 200) {
      orderData.value = data.data
      // 缓存到 sessionStorage
      sessionStorage.setItem(`order_${orderSN}`, JSON.stringify(data.data))
    }
  } catch (error) {
    console.error('加载订单数据失败:', error)
  }
}

// 选择钱包
function selectWallet(wallet) {
  selectedWallet.value = wallet.id
  
  // 构建支付确认页面URL
  const payUrl = `${window.location.origin}/payment/${orderData.value.orderSN}?locale=zh-CN&utm_source=${wallet.id.toLowerCase()}`
  
  console.log('选择钱包:', wallet.id)
  console.log('支付确认页面URL:', payUrl)
  
  // 特殊处理的钱包
  if (wallet.id === 'Bitpie' || wallet.id === 'TRONLINK') {
    alert(`请在 ${wallet.name} 钱包中打开以下链接：\n\n${payUrl}`)
    copyToClipboard(payUrl)
    return
  }
  
  // 构建深链接
  let deepLink = ''
  if (wallet.id === 'imToken') {
    deepLink = `imtokenv2://navigate?screen=DappView&url=${encodeURIComponent(payUrl)}`
  } else if (wallet.id === 'tokenpocket') {
    deepLink = `tpdapp://open?params=${encodeURIComponent(JSON.stringify({ url: payUrl }))}`
  } else if (wallet.id === 'BitGet') {
    deepLink = `bitget://navigate_to?url=${encodeURIComponent(JSON.stringify({ url: payUrl }))}`
  } else if (wallet.id === 'MetaMask') {
    const url = new URL(payUrl)
    deepLink = `https://metamask.app.link/dapp/${url.host}${url.pathname}${url.search}`
  } else if (wallet.id === 'Trust') {
    deepLink = `trust://open_url?url=${encodeURIComponent(payUrl)}`
  } else if (wallet.id === 'Coinbase') {
    deepLink = `https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(payUrl)}`
  }
  
  if (deepLink) {
    console.log('打开深链接:', deepLink)
    window.location.href = deepLink
  }
}

// 复制到剪贴板
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      alert('链接已复制到剪贴板')
    })
  } else {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    alert('链接已复制到剪贴板')
  }
}

// 复制支付链接
function copyPaymentLink() {
  copyToClipboard(paymentLink.value)
}

// 查看图片
function viewImage(event) {
  modalImageSrc.value = event.target.src
  showImageModal.value = true
}

// 关闭图片模态框
function closeImageModal() {
  showImageModal.value = false
}

// 显示钱包教程弹窗
function showWalletModal(walletType) {
  currentWallet.value = walletType
  showWalletTutorial.value = true
}

// 关闭钱包教程弹窗
function closeWalletModal() {
  showWalletTutorial.value = false
  currentWallet.value = ''
}

// 复制链接并关闭
function copyAndClose() {
  copyToClipboard(paymentLink.value)
  closeWalletModal()
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.cashier-page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
  min-height: 100vh;
  padding: 20px 0;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #333;
}

.page-title i {
  font-size: 28px;
  color: #4CAF50;
}

.order-info-card {
  background: #ffffff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #e8f5e9;
  color: #2e7d32;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 16px;
}

.status-badge i {
  font-size: 16px;
}

.order-details {
  margin-top: 16px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px dashed #e0e0e0;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  color: #666;
  font-size: 14px;
}

.detail-value {
  color: #333;
  font-weight: 500;
  font-size: 14px;
}

.detail-value.price {
  color: #f44336;
  font-size: 16px;
  font-weight: 600;
}

.payment-card {
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.payment-tabs {
  display: flex;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e0e0e0;
}

.tab-btn {
  flex: 1;
  padding: 16px;
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  border-bottom: 3px solid transparent;
}

.tab-btn:hover {
  background-color: #f0f0f0;
}

.tab-btn.active {
  color: #4CAF50;
  border-bottom-color: #4CAF50;
  background-color: #ffffff;
}

.tab-content {
  padding: 24px;
}

.wallet-options {
  display: grid;
  gap: 12px;
}

.wallet-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.wallet-option:hover {
  border-color: #4CAF50;
  background-color: #f9fdf9;
}

.wallet-option.selected {
  border-color: #4CAF50;
  background-color: #e8f5e9;
}

.wallet-option img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.wallet-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wallet-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.wallet-tags {
  display: flex;
  gap: 8px;
}

.tag-recommend,
.tag-fast {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}

.tag-recommend {
  background-color: #fff3e0;
  color: #e65100;
}

.tag-fast {
  background-color: #e3f2fd;
  color: #1565c0;
}

.manual-payment-section h3 {
  font-size: 18px;
  margin-bottom: 16px;
  color: #333;
}

.tip {
  padding: 12px;
  background-color: #f8f9fa;
  font-size: 14px;
  color: #666;
  border-bottom: 1px solid #e0e0e0;
}

.manual-wallets {
  max-height: 400px;
  overflow-y: auto;
  background: white;
}

.manual-wallet-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f1f1f1;
  cursor: pointer;
  transition: background-color 0.3s;
}

.manual-wallet-item:last-child {
  border-bottom: none;
}

.manual-wallet-item:hover {
  background-color: #f8f9fa;
}

.wallet-icon {
  width: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
}

.wallet-icon img {
  width: 50px;
  height: 50px;
  object-fit: contain;
}

.wallet-info-text {
  flex: 1;
}

.wallet-name-text {
  font-size: 14px;
  color: #333;
  margin-bottom: 6px;
}

.wallet-tag-fast,
.wallet-tag-manual {
  display: inline-block;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}

.wallet-tag-fast {
  background-color: #fff3e0;
  color: #e65100;
}

.wallet-tag-manual {
  background-color: #e3f2fd;
  color: #1565c0;
}

/* 钱包教程弹窗 */
.wallet-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.wallet-modal {
  background: white;
  border-radius: 10px;
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-header h2 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.close-btn:hover {
  color: #333;
}

.modal-notice {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background-color: #e3f2fd;
  border-left: 4px solid #2196f3;
}

.notice-icon {
  font-size: 20px;
  margin-right: 12px;
}

.notice-text {
  font-size: 14px;
  color: #1976d2;
}

.modal-teach-images {
  padding: 20px;
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.modal-teach-images img {
  width: 43%;
  max-width: 280px;
  height: auto;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.3s;
}

.modal-teach-images img:hover {
  transform: scale(1.05);
}

.modal-link-section {
  padding: 0 20px 20px;
}

.link-box {
  background-color: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  word-break: break-all;
  font-size: 13px;
  color: #333;
  line-height: 1.6;
}

.modal-btn {
  padding: 0 20px 20px;
  display: flex;
  justify-content: center;
}

.modal-btn button {
  padding: 12px 40px;
  background-color: #26c46f;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.modal-btn button:hover {
  background-color: #22b365;
}

@media (max-width: 768px) {
  .wallet-modal {
    max-width: 95%;
    max-height: 85vh;
  }

  .modal-teach-images img {
    width: 90%;
    max-width: none;
  }
}

.teach-images {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 16px;
  margin-bottom: 24px;
}

.teach-img {
  max-width: 45%;
  max-height: 300px;
  object-fit: contain;
  cursor: pointer;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.teach-img-placeholder {
  max-width: 45%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  border: 2px dashed #ccc;
  border-radius: 8px;
  color: #999;
  font-size: 14px;
}

.payment-link-section p {
  margin-bottom: 12px;
  color: #666;
}

.link-input-group {
  display: flex;
  gap: 12px;
}

.payment-link-input {
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
}

.copy-btn {
  padding: 12px 24px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.copy-btn:hover {
  background-color: #45a049;
}

.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  cursor: pointer;
}

.image-modal img {
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
}

@media (max-width: 768px) {
  .teach-images {
    flex-direction: column;
    align-items: center;
  }
  
  .teach-img {
    max-width: 90%;
  }
  
  .link-input-group {
    flex-direction: column;
  }
  
  /* 移动端防止输入时页面缩放 */
  input[type="text"],
  textarea {
    font-size: 16px !important;
  }
}

/* 移动端通用设置 */
input[type="text"],
textarea {
  font-size: 16px;
  transform-origin: left top;
  transform: scale(1);
}

</style>

