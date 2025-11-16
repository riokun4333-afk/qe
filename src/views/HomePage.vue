<template>
  <div class="box">
    <img id="banner" :src="bannerImage" alt="banner" />
    
    <!-- 商户信息 -->
    <div class="main">
      <p class="main-title-blue">
        <span class="el-tag el-tag--large el-tag--dark" style="width:100%">
          <span class="el-tag__content">商户信息</span>
        </span>
      </p>
      <table class="n-table n-table--single-line" :style="tableStyle">
        <tbody>
          <tr>
            <td>
              <span class="el-tag el-tag--large el-tag--light">
                <span class="el-tag__content">商户名称</span>
              </span>
              {{ shopConfig.merchant_name }}
            </td>
          </tr>
          <tr>
            <td>
              <span class="el-tag el-tag--large el-tag--light">
                <span class="el-tag__content">telegram客服</span>
              </span>
              &nbsp;<a :href="shopConfig.telegram_customer_service">{{ shopConfig.telegram_customer_name }}</a>
            </td>
          </tr>
          <tr>
            <td>
              <span class="el-tag el-tag--large el-tag--light">
                <span class="el-tag__content">公告</span>
              </span>
              {{ shopConfig.announcement }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 选择商品 -->
    <div class="main">
      <p class="main-title-green">
        <span class="el-tag el-tag--success el-tag--large el-tag--dark" style="width:100%">
          <span class="el-tag__content">选择商品</span>
        </span>
      </p>
      
      <form class="el-form el-form--default el-form--label-right">
        <!-- 商品分类 -->
        <p class="main-title-green"></p>
        <div class="el-form-item is-required asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">商品分类</label>
          <div class="el-form-item__content">
            <div class="el-select" style="width: 100%">
              <div class="select-trigger el-tooltip__trigger">
                <div class="el-input el-input--suffix">
                  <div class="el-input__wrapper">
                    <select v-model="formData.category_id" class="el-input__inner" style="border: none; outline: none; width: 100%; cursor: pointer;">
                      <option value="">点击搜索分类</option>
                      <option v-for="category in categories" :key="category.id" :value="category.id">
                        {{ category.name }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 商品名称 -->
        <p class="main-title-green"></p>
        <div class="el-form-item is-required asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">商品名称</label>
          <div class="el-form-item__content">
            <div class="el-select" style="width: 100%">
              <div class="select-trigger el-tooltip__trigger">
                <div class="el-input el-input--suffix">
                  <div class="el-input__wrapper">
                    <select v-model="formData.goods_id" class="el-input__inner" style="border: none; outline: none; width: 100%; cursor: pointer;">
                      <option value="">点击搜索商品</option>
                      <option v-for="product in filteredProducts" :key="product.id" :value="product.id">
                        {{ product.name }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 商品单价 -->
        <p class="main-title-green"></p>
        <div class="el-form-item asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">商品单价</label>
          <div class="el-form-item__content">
            <div class="el-input-number">
              <span role="button" class="el-input-number__decrease" @click="decreasePrice">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M128 544h768a32 32 0 1 0 0-64H128a32 32 0 0 0 0 64z"></path>
                  </svg>
                </i>
              </span>
              <span role="button" class="el-input-number__increase" @click="increasePrice">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64h352z"></path>
                  </svg>
                </i>
              </span>
              <div class="el-input">
                <div class="el-input__wrapper">
                  <input type="text" readonly autocomplete="off" role="spinbutton" class="el-input__inner" :value="selectedProduct?.price || '0.00'">
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 商品库存 -->
        <p class="main-title-green"></p>
        <div class="el-form-item asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">商品库存</label>
          <div class="el-form-item__content">
            <div class="el-input-number">
              <span role="button" class="el-input-number__decrease" @click="decreaseStock">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M128 544h768a32 32 0 1 0 0-64H128a32 32 0 0 0 0 64z"></path>
                  </svg>
                </i>
              </span>
              <span role="button" class="el-input-number__increase" @click="increaseStock">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64h352z"></path>
                  </svg>
                </i>
              </span>
              <div class="el-input">
                <div class="el-input__wrapper">
                  <input type="text" readonly autocomplete="off" role="spinbutton" class="el-input__inner" :value="selectedProduct?.stock || '0'">
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 购买数量 -->
        <p class="main-title-green"></p>
        <div class="el-form-item is-required asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">购买数量</label>
          <div class="el-form-item__content">
            <div class="el-input-number">
              <span role="button" class="el-input-number__decrease" @click="decreaseQuantity">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M128 544h768a32 32 0 1 0 0-64H128a32 32 0 0 0 0 64z"></path>
                  </svg>
                </i>
              </span>
              <span role="button" class="el-input-number__increase" @click="increaseQuantity">
                <i class="el-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64h352z"></path>
                  </svg>
                </i>
              </span>
              <div class="el-input">
                <div class="el-input__wrapper">
                  <input type="text" autocomplete="off" role="spinbutton" class="el-input__inner" v-model="formData.quantity">
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 选择国家 -->
        <p class="main-title-green"></p>
        <div class="el-form-item is-required asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">选择国家</label>
          <div class="el-form-item__content">
            <div class="el-select" style="width: 100%">
              <div class="select-trigger el-tooltip__trigger">
                <div class="el-input el-input--suffix">
                  <div class="el-input__wrapper">
                    <select v-model="formData.country" class="el-input__inner" style="border: none; outline: none; width: 100%; cursor: pointer;">
                      <option value="">请选择国家</option>
                      <option value="US/美国 +1">US/美国 +1</option>
                      <option value="CN/中国 +86">CN/中国 +86</option>
                      <option value="HK/香港 +852">HK/香港 +852</option>
                      <option value="TW/台湾 +886">TW/台湾 +886</option>
                      <option value="JP/日本 +81">JP/日本 +81</option>
                      <option value="KR/韩国 +82">KR/韩国 +82</option>
                      <option value="UK/英国 +44">UK/英国 +44</option>
                      <option value="DE/德国 +49">DE/德国 +49</option>
                      <option value="FR/法国 +33">FR/法国 +33</option>
                      <option value="CA/加拿大 +1">CA/加拿大 +1</option>
                      <option value="AU/澳大利亚 +61">AU/澳大利亚 +61</option>
                      <option value="SG/新加坡 +65">SG/新加坡 +65</option>
                      <option value="MY/马来西亚 +60">MY/马来西亚 +60</option>
                      <option value="TH/泰国 +66">TH/泰国 +66</option>
                      <option value="VN/越南 +84">VN/越南 +84</option>
                      <option value="ID/印度尼西亚 +62">ID/印度尼西亚 +62</option>
                      <option value="PH/菲律宾 +63">PH/菲律宾 +63</option>
                      <option value="IN/印度 +91">IN/印度 +91</option>
                      <option value="BR/巴西 +55">BR/巴西 +55</option>
                      <option value="MX/墨西哥 +52">MX/墨西哥 +52</option>
                      <option value="AR/阿根廷 +54">AR/阿根廷 +54</option>
                      <option value="RU/俄罗斯 +7">RU/俄罗斯 +7</option>
                      <option value="TR/土耳其 +90">TR/土耳其 +90</option>
                      <option value="SA/沙特阿拉伯 +966">SA/沙特阿拉伯 +966</option>
                      <option value="AE/阿联酋 +971">AE/阿联酋 +971</option>
                      <option value="EG/埃及 +20">EG/埃及 +20</option>
                      <option value="ZA/南非 +27">ZA/南非 +27</option>
                      <option value="NZ/新西兰 +64">NZ/新西兰 +64</option>
                      <option value="ES/西班牙 +34">ES/西班牙 +34</option>
                      <option value="IT/意大利 +39">IT/意大利 +39</option>
                      <option value="NL/荷兰 +31">NL/荷兰 +31</option>
                      <option value="BE/比利时 +32">BE/比利时 +32</option>
                      <option value="SE/瑞典 +46">SE/瑞典 +46</option>
                      <option value="NO/挪威 +47">NO/挪威 +47</option>
                      <option value="DK/丹麦 +45">DK/丹麦 +45</option>
                      <option value="FI/芬兰 +358">FI/芬兰 +358</option>
                      <option value="PL/波兰 +48">PL/波兰 +48</option>
                      <option value="UA/乌克兰 +380">UA/乌克兰 +380</option>
                      <option value="CZ/捷克 +420">CZ/捷克 +420</option>
                      <option value="AT/奥地利 +43">AT/奥地利 +43</option>
                      <option value="CH/瑞士 +41">CH/瑞士 +41</option>
                      <option value="PT/葡萄牙 +351">PT/葡萄牙 +351</option>
                      <option value="GR/希腊 +30">GR/希腊 +30</option>
                      <option value="IL/以色列 +972">IL/以色列 +972</option>
                      <option value="NP/尼泊尔 +977">NP/尼泊尔 +977</option>
                      <option value="BD/孟加拉国 +880">BD/孟加拉国 +880</option>
                      <option value="PK/巴基斯坦 +92">PK/巴基斯坦 +92</option>
                      <option value="LK/斯里兰卡 +94">LK/斯里兰卡 +94</option>
                      <option value="MM/缅甸 +95">MM/缅甸 +95</option>
                      <option value="KH/柬埔寨 +855">KH/柬埔寨 +855</option>
                      <option value="LA/老挝 +856">LA/老挝 +856</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 指定性别 -->
        <p class="main-title-green"></p>
        <div class="el-form-item is-required asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">指定性别</label>
          <div class="el-form-item__content">
            <div class="el-radio-group" role="radiogroup">
              <label class="el-radio" :class="{ 'is-checked': formData.gender === 'random' }">
                <span class="el-radio__input" :class="{ 'is-checked': formData.gender === 'random' }">
                  <input class="el-radio__original" type="radio" name="gender" value="random" v-model="formData.gender">
                </span>
                <span class="el-radio__label">随机</span>
              </label>
              <label class="el-radio" :class="{ 'is-checked': formData.gender === 'male' }">
                <span class="el-radio__input" :class="{ 'is-checked': formData.gender === 'male' }">
                  <input class="el-radio__original" type="radio" name="gender" value="male" v-model="formData.gender">
                </span>
                <span class="el-radio__label">男</span>
              </label>
              <label class="el-radio" :class="{ 'is-checked': formData.gender === 'female' }">
                <span class="el-radio__input" :class="{ 'is-checked': formData.gender === 'female' }">
                  <input class="el-radio__original" type="radio" name="gender" value="female" v-model="formData.gender">
                </span>
                <span class="el-radio__label">女</span>
              </label>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 邮箱 -->
        <p class="main-title-green"></p>
        <div class="el-form-item asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">邮箱</label>
          <div class="el-form-item__content">
            <div class="el-input">
              <div class="el-input__wrapper">
                <input class="el-input__inner" type="text" autocomplete="off" placeholder="请输入邮箱" v-model="formData.email">
              </div>
            </div>
          </div>
        </div>

        <p></p>

        <!-- 总金额 -->
        <p class="main-title-green"></p>
        <div class="el-form-item asterisk-left el-form-item--feedback">
          <label class="el-form-item__label">总金额</label>
          <div class="el-form-item__content">
            <span style="font-size: 20px; font-weight: bold; color: #f56c6c;">{{ totalAmount }} USDT</span>
          </div>
        </div>

        <p></p>

        <!-- 提交按钮 -->
        <div class="el-form-item el-form-item--feedback">
          <div class="el-form-item__content">
            <button type="button" class="el-button el-button--primary el-button--large" style="width: 100%" @click="handleSubmit">
              <span class="el-button__text">立即下单</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Banner图片 - 使用已有的图片
const bannerImage = ref('/static/4419eca59b402c97b69887018e76bd9c.gif')

// 表格样式
const tableStyle = ref({
  '--n-bezier': 'cubic-bezier(.4,0,.2,1)',
  '--n-td-color': '#fff',
  '--n-td-color-modal': '#fff',
  '--n-td-color-popover': '#fff',
  '--n-td-text-color': 'rgb(51,54,57)',
  '--n-border-color': 'rgba(239,239,245,1)',
  '--n-border-color-modal': 'rgba(239,239,245,1)',
  '--n-border-color-popover': 'rgba(239,239,245,1)',
  '--n-border-radius': '3px',
  '--n-font-size': '14px',
  '--n-th-color': 'rgba(250,250,252,1)',
  '--n-th-color-modal': 'rgba(250,250,252,1)',
  '--n-th-color-popover': 'rgba(250,250,252,1)',
  '--n-th-font-weight': '500',
  '--n-th-text-color': 'rgb(31,34,37)',
  '--n-line-height': '1.6',
  '--n-td-padding': '12px',
  '--n-th-padding': '12px',
  '--n-td-color-striped': 'rgba(250,250,252,1)',
  '--n-td-color-striped-modal': 'rgba(250,250,252,1)',
  '--n-td-color-striped-popover': 'rgba(250,250,252,1)'
})

// 店铺配置
const shopConfig = ref({
  merchant_name: '',
  telegram_customer_service: '',
  telegram_customer_name: '',
  announcement: ''
})

// 分类和商品
const categories = ref([])
const products = ref([])

// 表单数据
const formData = ref({
  category_id: '',
  goods_id: '',
  quantity: 1,
  country: '',
  gender: 'random',
  email: ''
})

// 计算属性
const filteredProducts = computed(() => {
  if (!formData.value.category_id) return products.value
  return products.value.filter(p => p.category_id == formData.value.category_id)
})

const selectedProduct = computed(() => {
  return products.value.find(p => p.id == formData.value.goods_id)
})

const totalAmount = computed(() => {
  if (!selectedProduct.value) return '0.00'
  const price = parseFloat(selectedProduct.value.price) || 0
  const quantity = parseInt(formData.value.quantity) || 0
  return (price * quantity).toFixed(2)
})

// 方法
const decreasePrice = () => {
  // 只读，不做操作
}

const increasePrice = () => {
  // 只读，不做操作
}

const decreaseStock = () => {
  // 只读，不做操作
}

const increaseStock = () => {
  // 只读，不做操作
}

const decreaseQuantity = () => {
  if (formData.value.quantity > 1) {
    formData.value.quantity--
  }
}

const increaseQuantity = () => {
  const maxStock = selectedProduct.value?.stock || 999
  if (formData.value.quantity < maxStock) {
    formData.value.quantity++
  }
}

const handleSubmit = async () => {
  // 验证
  if (!formData.value.category_id) {
    alert('请选择商品分类')
    return
  }
  if (!formData.value.goods_id) {
    alert('请选择商品名称')
    return
  }
  if (!formData.value.country) {
    alert('请选择国家')
    return
  }
  if (!formData.value.email) {
    alert('请输入邮箱')
    return
  }

  try {
    const formBody = new URLSearchParams({
      title: selectedGoods.value.name,
      price: selectedGoods.value.price,
      amount: formData.value.quantity,
      pay_amount: totalAmount.value,
      email: formData.value.email,
      img_path: '/static/4419eca59b402c97b69887018e76bd9c.gif',
      country: formData.value.country,
      gender: formData.value.gender,
      goods_id: formData.value.goods_id
    })

    const response = await fetch('/custom-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
      },
      body: formBody.toString()
    })

    if (response.ok) {
      const data = await response.json()
      if (data.order_sn) {
        // 保存订单数据到 sessionStorage
        sessionStorage.setItem('orderData', JSON.stringify({
          orderSN: data.order_sn,
          productName: selectedProduct.value.name,
          quantity: formData.value.quantity,
          unitPrice: selectedProduct.value.price,
          actualPrice: totalAmount.value,
          email: formData.value.email,
          country: formData.value.country,
          gender: formData.value.gender
        }))
        
        // 跳转到收银台
        window.location.href = `/cashier/${data.order_sn}`
      } else {
        alert('订单创建失败，请重试')
      }
    } else {
      alert('提交失败，请重试')
    }
  } catch (error) {
    console.error('提交订单失败:', error)
    alert('网络错误，请重试')
  }
}

// 加载数据
const loadData = async () => {
  try {
    // 加载店铺配置
    const configResponse = await fetch('/api/qe-shop-config')
    if (configResponse.ok) {
      const configData = await configResponse.json()
      console.log('Shop config data:', configData)
      if (configData) {
        shopConfig.value = configData
      }
    }

    // 加载分类
    const categoriesResponse = await fetch('/api/qe-shop-categories')
    if (categoriesResponse.ok) {
      const categoriesData = await categoriesResponse.json()
      categories.value = categoriesData.data || []
    }

    // 加载商品
    const productsResponse = await fetch('/api/qe-shop-products')
    if (productsResponse.ok) {
      const productsData = await productsResponse.json()
      products.value = productsData.data || []
    }
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

onMounted(() => {
  loadData()
})
</script>

<style>
/* 全局样式 - 不使用 scoped */
body {
  background-color: #f4f4f4;
  margin: 0;
  font-size: 14px;
  font-family: v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
  line-height: 1.6;
}

body input {
  font-family: inherit;
  font-size: inherit;
}

.box {
  word-break: break-all;
  word-wrap: break-word;
  max-width: 800px;
  display: block;
  margin: auto;
}

#banner {
  display: block;
  margin: 10px auto auto;
  width: 90%;
  border-radius: 10px;
  box-shadow: 0 0 4px gray;
}

.main {
  margin: 15px;
  background: #fff;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 0 4px gray;
}

.main-title-blue {
  margin-left: -15px;
  padding-left: 15px;
  border-left: 2px solid #2080f0;
  margin-top: 10px;
  word-break: break-all;
}

.main-title-green {
  margin-left: -15px;
  padding-left: 15px;
  border-left: 2px solid #09bb07;
  margin-top: 10px;
  word-break: break-all;
}

/* Element Plus 标签样式 */
.el-tag {
  --el-tag-bg-color: var(--el-color-primary-light-9);
  --el-tag-border-color: var(--el-color-primary-light-8);
  --el-tag-text-color: var(--el-color-primary);
  --el-tag-hover-color: var(--el-color-primary);
  background-color: var(--el-tag-bg-color);
  border-color: var(--el-tag-border-color);
  color: var(--el-tag-text-color);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  font-size: 12px;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 4px;
  box-sizing: border-box;
  white-space: nowrap;
}

.el-tag--large {
  height: 32px;
  padding: 0 11px;
  font-size: 14px;
}

.el-tag--dark {
  --el-tag-bg-color: var(--el-color-primary);
  --el-tag-border-color: var(--el-color-primary);
  --el-tag-text-color: var(--el-color-white);
  --el-tag-hover-color: var(--el-color-white);
}

.el-tag--success {
  --el-tag-bg-color: var(--el-color-success-light-9);
  --el-tag-border-color: var(--el-color-success-light-8);
  --el-tag-text-color: var(--el-color-success);
}

.el-tag--success.el-tag--dark {
  --el-tag-bg-color: var(--el-color-success);
  --el-tag-border-color: var(--el-color-success);
  --el-tag-text-color: var(--el-color-white);
}

.el-tag--light {
  --el-tag-bg-color: rgba(64, 158, 255, 0.1);
  --el-tag-border-color: rgba(64, 158, 255, 0.2);
  --el-tag-text-color: #409eff;
}

/* 表格样式 */
.n-table {
  font-size: var(--n-font-size);
  font-variant-numeric: tabular-nums;
  line-height: var(--n-line-height);
  width: 100%;
  border-radius: var(--n-border-radius) var(--n-border-radius) 0 0;
  text-align: left;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  background-color: var(--n-td-color);
  border-color: var(--n-merged-border-color);
  transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier), color .3s var(--n-bezier);
  --n-merged-border-color: var(--n-border-color);
}

.n-table td {
  transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier), color .3s var(--n-bezier);
  padding: var(--n-td-padding);
  color: var(--n-td-text-color);
  background-color: var(--n-td-color);
  border: 0px solid var(--n-merged-border-color);
  border-bottom: 1px solid var(--n-merged-border-color);
}

.n-table.n-table--single-line td {
  border-right: 0px solid var(--n-merged-border-color);
}

.n-table:not(.n-table--bottom-bordered) tr:last-child td {
  border-bottom: 0px solid var(--n-merged-border-color);
}

/* Element Plus 表单样式 */
.el-form {
  --el-form-label-font-size: 14px;
}

.el-form--label-right .el-form-item__label {
  justify-content: flex-end;
  text-align: right;
}

.el-form-item {
  display: flex;
  margin-bottom: 18px;
}

.el-form-item__label {
  display: inline-flex;
  justify-content: flex-end;
  align-items: flex-start;
  flex: 0 0 auto;
  font-size: var(--el-form-label-font-size);
  color: var(--el-text-color-regular);
  line-height: 32px;
  padding: 0 12px 0 0;
  box-sizing: border-box;
}

.el-form-item.is-required:not(.is-no-asterisk).asterisk-left > .el-form-item__label:before {
  content: "*";
  color: var(--el-color-danger);
  margin-right: 4px;
}

.el-form-item__content {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  flex: 1;
  line-height: 32px;
  position: relative;
  font-size: 14px;
}

/* Element Plus 输入框样式 */
.el-input {
  --el-input-text-color: var(--el-text-color-regular);
  --el-input-border: var(--el-border);
  --el-input-hover-border: var(--el-border-color-hover);
  --el-input-focus-border: var(--el-color-primary);
  --el-input-border-color: var(--el-border-color);
  --el-input-border-radius: var(--el-border-radius-base);
  --el-input-bg-color: var(--el-fill-color-blank);
  --el-input-icon-color: var(--el-text-color-placeholder);
  --el-input-placeholder-color: var(--el-text-color-placeholder);
  --el-input-hover-border-color: var(--el-border-color-hover);
  --el-input-clear-hover-color: var(--el-text-color-secondary);
  --el-input-focus-border-color: var(--el-color-primary);
  --el-input-width: 100%;
  position: relative;
  font-size: 14px;
  display: inline-flex;
  width: var(--el-input-width);
  line-height: 32px;
  box-sizing: border-box;
  vertical-align: middle;
}

.el-input__wrapper {
  display: inline-flex;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
  padding: 1px 11px;
  background-color: var(--el-input-bg-color, var(--el-fill-color-blank));
  background-image: none;
  border-radius: var(--el-input-border-radius, var(--el-border-radius-base));
  cursor: text;
  transition: var(--el-transition-box-shadow);
  transform: translateZ(0);
  box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color)) inset;
}

.el-input__inner {
  --el-input-inner-height: calc(var(--el-input-height, 32px) - 2px);
  width: 100%;
  flex-grow: 1;
  -webkit-appearance: none;
  color: var(--el-input-text-color, var(--el-text-color-regular));
  font-size: inherit;
  height: var(--el-input-inner-height);
  line-height: var(--el-input-inner-height);
  padding: 0;
  outline: 0;
  border: none;
  background: 0 0;
  box-sizing: border-box;
}

/* 数字输入框 */
.el-input-number {
  position: relative;
  display: inline-flex;
  width: 150px;
  line-height: 30px;
}

.el-input-number .el-input {
  display: block;
}

.el-input-number .el-input__inner {
  -webkit-appearance: none;
  -moz-appearance: textfield;
  padding-left: 42px;
  padding-right: 42px;
  text-align: center;
}

.el-input-number__decrease,
.el-input-number__increase {
  display: flex;
  justify-content: center;
  align-items: center;
  height: auto;
  position: absolute;
  z-index: 1;
  top: 1px;
  bottom: 1px;
  width: 32px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-regular);
  cursor: pointer;
  font-size: 13px;
  user-select: none;
}

.el-input-number__decrease:hover,
.el-input-number__increase:hover {
  color: var(--el-color-primary);
}

.el-input-number__increase {
  right: 1px;
  border-radius: 0 var(--el-border-radius-base) var(--el-border-radius-base) 0;
  border-left: var(--el-border);
}

.el-input-number__decrease {
  left: 1px;
  border-radius: var(--el-border-radius-base) 0 0 var(--el-border-radius-base);
  border-right: var(--el-border);
}

.el-icon {
  height: 1em;
  width: 1em;
  line-height: 1em;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  position: relative;
  fill: currentColor;
  color: inherit;
  font-size: inherit;
}

.el-icon svg {
  height: 1em;
  width: 1em;
}

/* 单选按钮 */
.el-radio-group {
  display: inline-flex;
  flex-wrap: wrap;
  font-size: 0;
}

.el-radio {
  --el-radio-font-size: 14px;
  --el-radio-text-color: var(--el-text-color-regular);
  --el-radio-font-weight: 500;
  --el-radio-input-height: 14px;
  --el-radio-input-width: 14px;
  --el-radio-input-border-radius: var(--el-border-radius-circle);
  --el-radio-input-bg-color: var(--el-fill-color-blank);
  --el-radio-input-border: var(--el-border);
  --el-radio-input-border-color: var(--el-border-color);
  color: var(--el-radio-text-color);
  font-weight: var(--el-radio-font-weight);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  outline: 0;
  font-size: var(--el-font-size-base);
  user-select: none;
  margin-right: 30px;
  height: 32px;
}

.el-radio__input {
  white-space: nowrap;
  cursor: pointer;
  outline: 0;
  display: inline-flex;
  position: relative;
  vertical-align: middle;
  width: 14px;
  height: 14px;
  border-radius: 100%;
  border: 1px solid #dcdfe6;
  background-color: #fff;
}

.el-radio__input::after {
  content: "";
  width: 4px;
  height: 4px;
  border-radius: 100%;
  background-color: #fff;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(0);
  transition: transform .15s ease-in;
}

.el-radio__input.is-checked {
  border-color: #409eff;
  background-color: #409eff;
}

.el-radio__input.is-checked::after {
  transform: translate(-50%, -50%) scale(1);
}

.el-radio__input .el-radio__original {
  opacity: 0;
  outline: 0;
  position: absolute;
  z-index: -1;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.el-radio__label {
  font-size: var(--el-radio-font-size);
  padding-left: 8px;
}

.el-radio.is-checked {
  color: #409eff;
}

.el-radio:hover .el-radio__input {
  border-color: #409eff;
}

/* 按钮样式 */
.el-button {
  --el-button-font-weight: 500;
  --el-button-border-color: var(--el-border-color);
  --el-button-bg-color: var(--el-fill-color-blank);
  --el-button-text-color: var(--el-text-color-regular);
  --el-button-disabled-text-color: var(--el-disabled-text-color);
  --el-button-disabled-bg-color: var(--el-fill-color-blank);
  --el-button-disabled-border-color: var(--el-border-color-light);
  --el-button-hover-text-color: var(--el-color-primary);
  --el-button-hover-bg-color: var(--el-color-primary-light-9);
  --el-button-hover-border-color: var(--el-color-primary-light-7);
  --el-button-active-text-color: var(--el-button-hover-text-color);
  --el-button-active-border-color: var(--el-color-primary);
  --el-button-active-bg-color: var(--el-button-hover-bg-color);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  line-height: 1;
  height: 32px;
  white-space: nowrap;
  cursor: pointer;
  color: var(--el-button-text-color);
  text-align: center;
  box-sizing: border-box;
  outline: 0;
  transition: .1s;
  font-weight: var(--el-button-font-weight);
  user-select: none;
  vertical-align: middle;
  -webkit-appearance: none;
  background-color: var(--el-button-bg-color);
  border: var(--el-border);
  border-color: var(--el-button-border-color);
  padding: 8px 15px;
  font-size: 14px;
  border-radius: var(--el-border-radius-base);
}

.el-button--large {
  --el-button-size: 40px;
  height: var(--el-button-size);
  padding: 12px 19px;
  font-size: 14px;
  border-radius: var(--el-border-radius-base);
}

.el-button--primary {
  --el-button-text-color: var(--el-color-white);
  --el-button-bg-color: var(--el-color-primary);
  --el-button-border-color: var(--el-color-primary);
  --el-button-hover-text-color: var(--el-color-white);
  --el-button-hover-bg-color: var(--el-color-primary-light-3);
  --el-button-hover-border-color: var(--el-color-primary-light-3);
  --el-button-active-bg-color: var(--el-color-primary-dark-2);
  --el-button-active-border-color: var(--el-color-primary-dark-2);
  --el-button-disabled-text-color: var(--el-color-white);
  --el-button-disabled-bg-color: var(--el-color-primary-light-5);
  --el-button-disabled-border-color: var(--el-color-primary-light-5);
}

.el-button:hover {
  color: var(--el-button-hover-text-color);
  border-color: var(--el-button-hover-border-color);
  background-color: var(--el-button-hover-bg-color);
  outline: 0;
}

.el-button:active {
  color: var(--el-button-active-text-color);
  border-color: var(--el-button-active-border-color);
  background-color: var(--el-button-active-bg-color);
  outline: 0;
}

/* CSS 变量定义 */
:root {
  --el-color-white: #ffffff;
  --el-color-black: #000000;
  --el-color-primary: #409eff;
  --el-color-primary-light-3: #79bbff;
  --el-color-primary-light-5: #a0cfff;
  --el-color-primary-light-7: #c6e2ff;
  --el-color-primary-light-8: #d9ecff;
  --el-color-primary-light-9: #ecf5ff;
  --el-color-primary-dark-2: #337ecc;
  --el-color-success: #67c23a;
  --el-color-success-light-3: #95d475;
  --el-color-success-light-5: #b3e19d;
  --el-color-success-light-7: #d1edc4;
  --el-color-success-light-8: #e1f3d8;
  --el-color-success-light-9: #f0f9eb;
  --el-color-success-dark-2: #529b2e;
  --el-color-danger: #f56c6c;
  --el-border: 1px solid var(--el-border-color);
  --el-border-color: #dcdfe6;
  --el-border-color-hover: #c0c4cc;
  --el-border-color-light: #e4e7ed;
  --el-border-radius-base: 4px;
  --el-border-radius-circle: 100%;
  --el-fill-color-blank: #ffffff;
  --el-fill-color-light: #f5f7fa;
  --el-text-color-regular: #606266;
  --el-text-color-secondary: #909399;
  --el-text-color-placeholder: #a8abb2;
  --el-disabled-text-color: #c0c4cc;
  --el-transition-box-shadow: box-shadow .2s cubic-bezier(.645,.045,.355,1);
}
</style>
