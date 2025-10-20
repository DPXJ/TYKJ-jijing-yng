// 页面数据
const pageData = {
    home: {
        title: '首页',
        subtitle: '欢迎使用移动端管理系统',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>首页</h1>
                    <div class="subtitle">欢迎使用移动端管理系统</div>
                </div>
                <div class="mobile-content">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">1,234</div>
                            <div class="stat-label">总用户数</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">567</div>
                            <div class="stat-label">今日订单</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">89.2%</div>
                            <div class="stat-label">转化率</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">¥12,345</div>
                            <div class="stat-label">今日收入</div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <div class="card-title">快速操作</div>
                                <div class="card-subtitle">常用功能快捷入口</div>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('product-add')">
                            <div class="list-item-icon">
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">添加商品</div>
                                <div class="list-item-subtitle">快速上架新产品</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-list')">
                            <div class="list-item-icon">
                                <i class="fas fa-list-alt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">查看订单</div>
                                <div class="list-item-subtitle">管理所有订单状态</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('sales-chart')">
                            <div class="list-item-icon">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">销售统计</div>
                                <div class="list-item-subtitle">查看销售数据分析</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    profile: {
        title: '个人资料',
        subtitle: '管理您的个人信息',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>个人资料</h1>
                    <div class="subtitle">管理您的个人信息</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">基本信息</div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">头像</label>
                            <div style="text-align: center; padding: 20px;">
                                <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #667eea, #764ba2); display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 32px;">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div style="margin-top: 10px;">
                                    <button class="btn btn-secondary">更换头像</button>
                                </div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">姓名</label>
                            <input type="text" class="form-input" value="张三" placeholder="请输入姓名">
                        </div>
                        <div class="form-group">
                            <label class="form-label">手机号</label>
                            <input type="tel" class="form-input" value="138****8888" placeholder="请输入手机号">
                        </div>
                        <div class="form-group">
                            <label class="form-label">邮箱</label>
                            <input type="email" class="form-input" value="zhangsan@example.com" placeholder="请输入邮箱">
                        </div>
                        <div class="form-group">
                            <label class="form-label">职位</label>
                            <input type="text" class="form-input" value="产品经理" placeholder="请输入职位">
                        </div>
                        <button class="btn" style="width: 100%;">保存修改</button>
                    </div>
                </div>
            </div>
        `
    },
    
    settings: {
        title: '设置',
        subtitle: '系统设置与偏好',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>设置</h1>
                    <div class="subtitle">系统设置与偏好</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-bell"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">消息通知</div>
                                <div class="list-item-subtitle">管理推送通知设置</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-shield-alt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">隐私安全</div>
                                <div class="list-item-subtitle">账户安全设置</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-language"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">语言设置</div>
                                <div class="list-item-subtitle">简体中文</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-moon"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">深色模式</div>
                                <div class="list-item-subtitle">切换深色主题</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-question-circle"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">帮助中心</div>
                                <div class="list-item-subtitle">使用指南与常见问题</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-info-circle"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">关于我们</div>
                                <div class="list-item-subtitle">版本 1.0.0</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    products: {
        title: '商品管理',
        subtitle: '商品管理首页',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>商品管理</h1>
                    <div class="subtitle">商品管理首页</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">快速操作</div>
                        </div>
                        <div class="list-item" onclick="loadPage('product-list')">
                            <div class="list-item-icon">
                                <i class="fas fa-list"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">商品列表</div>
                                <div class="list-item-subtitle">查看和管理所有商品</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('product-add')">
                            <div class="list-item-icon">
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">添加商品</div>
                                <div class="list-item-subtitle">创建新的商品</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">8</div>
                            <div class="stat-label">商品总数</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">156</div>
                            <div class="stat-label">总库存</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">¥12,345</div>
                            <div class="stat-label">商品总价值</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">5</div>
                            <div class="stat-label">商品分类</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'product-list': {
        title: '商品列表',
        subtitle: '管理所有商品',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>商品列表</h1>
                    <div class="subtitle">管理所有商品</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <div class="card-title">商品管理</div>
                                <div class="card-subtitle">共 8 个商品</div>
                            </div>
                            <button class="btn" onclick="loadPage('product-add')">添加商品</button>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="list-item" onclick="showProductDetail('时尚T恤')">
                            <div class="list-item-icon">
                                <i class="fas fa-tshirt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">时尚T恤</div>
                                <div class="list-item-subtitle">库存: 156件 | 价格: ¥89 | 分类: 服装</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('运动鞋')">
                            <div class="list-item-icon">
                                <i class="fas fa-shoe-prints"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">运动鞋</div>
                                <div class="list-item-subtitle">库存: 89双 | 价格: ¥299 | 分类: 鞋类</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('智能手机')">
                            <div class="list-item-icon">
                                <i class="fas fa-mobile-alt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">智能手机</div>
                                <div class="list-item-subtitle">库存: 23台 | 价格: ¥2999 | 分类: 数码</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('笔记本电脑')">
                            <div class="list-item-icon">
                                <i class="fas fa-laptop"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">笔记本电脑</div>
                                <div class="list-item-subtitle">库存: 12台 | 价格: ¥5999 | 分类: 数码</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('蓝牙耳机')">
                            <div class="list-item-icon">
                                <i class="fas fa-headphones"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">蓝牙耳机</div>
                                <div class="list-item-subtitle">库存: 67个 | 价格: ¥199 | 分类: 数码</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('护肤套装')">
                            <div class="list-item-icon">
                                <i class="fas fa-spa"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">护肤套装</div>
                                <div class="list-item-subtitle">库存: 45套 | 价格: ¥399 | 分类: 美妆</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('咖啡机')">
                            <div class="list-item-icon">
                                <i class="fas fa-coffee"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">咖啡机</div>
                                <div class="list-item-subtitle">库存: 18台 | 价格: ¥1299 | 分类: 家居</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="showProductDetail('运动手表')">
                            <div class="list-item-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">运动手表</div>
                                <div class="list-item-subtitle">库存: 34个 | 价格: ¥899 | 分类: 数码</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'product-add': {
        title: '添加商品',
        subtitle: '创建新商品',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>添加商品</h1>
                    <div class="subtitle">创建新商品</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="form-group">
                            <label class="form-label">商品图片</label>
                            <div style="text-align: center; padding: 20px; border: 2px dashed #ddd; border-radius: 8px; cursor: pointer;" onclick="uploadImage()">
                                <i class="fas fa-camera" style="font-size: 32px; color: #ccc; margin-bottom: 10px;"></i>
                                <div style="color: #666;">点击上传商品图片</div>
                                <div style="font-size: 12px; color: #999; margin-top: 5px;">支持 JPG、PNG 格式，最大 5MB</div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品名称 <span style="color: red;">*</span></label>
                            <input type="text" class="form-input" placeholder="请输入商品名称" id="productName">
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品分类 <span style="color: red;">*</span></label>
                            <select class="form-input" id="productCategory">
                                <option value="">请选择分类</option>
                                <option value="服装">服装</option>
                                <option value="数码">数码</option>
                                <option value="家居">家居</option>
                                <option value="美妆">美妆</option>
                                <option value="鞋类">鞋类</option>
                                <option value="配饰">配饰</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品价格 <span style="color: red;">*</span></label>
                            <div style="display: flex; align-items: center;">
                                <span style="margin-right: 10px; color: #666;">¥</span>
                                <input type="number" class="form-input" placeholder="0.00" id="productPrice" style="flex: 1;">
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">库存数量 <span style="color: red;">*</span></label>
                            <input type="number" class="form-input" placeholder="请输入库存数量" id="productStock">
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品规格</label>
                            <input type="text" class="form-input" placeholder="如：颜色、尺寸等" id="productSpec">
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品描述</label>
                            <textarea class="form-input" rows="4" placeholder="请输入商品详细描述" id="productDesc"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label">商品状态</label>
                            <div style="display: flex; gap: 15px;">
                                <label style="display: flex; align-items: center; cursor: pointer;">
                                    <input type="radio" name="status" value="active" checked style="margin-right: 8px;">
                                    <span>上架</span>
                                </label>
                                <label style="display: flex; align-items: center; cursor: pointer;">
                                    <input type="radio" name="status" value="inactive" style="margin-right: 8px;">
                                    <span>下架</span>
                                </label>
                            </div>
                        </div>
                        <div style="display: flex; gap: 10px; margin-top: 20px;">
                            <button class="btn btn-secondary" style="flex: 1;" onclick="resetForm()">重置</button>
                            <button class="btn" style="flex: 1;" onclick="submitProduct()">创建商品</button>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    orders: {
        title: '订单管理',
        subtitle: '订单管理首页',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>订单管理</h1>
                    <div class="subtitle">订单管理首页</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">快速操作</div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-list')">
                            <div class="list-item-icon">
                                <i class="fas fa-list-alt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单列表</div>
                                <div class="list-item-subtitle">查看和管理所有订单</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon">
                                <i class="fas fa-file-alt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单详情</div>
                                <div class="list-item-subtitle">查看订单详细信息</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">12</div>
                            <div class="stat-label">总订单数</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">3</div>
                            <div class="stat-label">待发货</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">2</div>
                            <div class="stat-label">待付款</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">7</div>
                            <div class="stat-label">已完成</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'order-list': {
        title: '订单列表',
        subtitle: '查看所有订单',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>订单列表</h1>
                    <div class="subtitle">查看所有订单</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <div class="card-title">订单筛选</div>
                                <div class="card-subtitle">共 12 个订单</div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterOrders('all')">全部</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterOrders('pending')">待付款</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterOrders('shipping')">待发货</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterOrders('completed')">已完成</button>
                        </div>
                    </div>
                    
                    <div class="card" id="orderList">
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #ffc107;">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201001</div>
                                <div class="list-item-subtitle">张三 | ¥299 | 待发货</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-12-01 10:30</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #28a745;">
                                <i class="fas fa-truck"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201002</div>
                                <div class="list-item-subtitle">李四 | ¥5999 | 已发货</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-12-01 09:15</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #6c757d;">
                                <i class="fas fa-check"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201003</div>
                                <div class="list-item-subtitle">王五 | ¥89 | 已完成</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-11-30 16:45</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #dc3545;">
                                <i class="fas fa-exclamation"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201004</div>
                                <div class="list-item-subtitle">赵六 | ¥2999 | 待付款</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-12-01 14:20</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #ffc107;">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201005</div>
                                <div class="list-item-subtitle">孙七 | ¥199 | 待发货</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-12-01 11:30</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #28a745;">
                                <i class="fas fa-truck"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201006</div>
                                <div class="list-item-subtitle">周八 | ¥899 | 已发货</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-11-30 20:15</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #6c757d;">
                                <i class="fas fa-check"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201007</div>
                                <div class="list-item-subtitle">吴九 | ¥399 | 已完成</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-11-30 13:20</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('order-detail')">
                            <div class="list-item-icon" style="background: #dc3545;">
                                <i class="fas fa-exclamation"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">订单 #20231201008</div>
                                <div class="list-item-subtitle">郑十 | ¥1299 | 待付款</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">2023-12-01 15:45</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'order-detail': {
        title: '订单详情',
        subtitle: '订单 #20231201001',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>订单详情</h1>
                    <div class="subtitle">订单 #20231201001</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">订单状态</div>
                            <div style="background: #ffc107; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">待发货</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                                <div style="width: 20px; height: 20px; background: #28a745; border-radius: 50%; margin-right: 15px; display: flex; align-items: center; justify-content: center;">
                                    <i class="fas fa-check" style="color: white; font-size: 10px;"></i>
                                </div>
                                <div>
                                    <div style="font-weight: 500;">订单已确认</div>
                                    <div style="font-size: 12px; color: #666;">2023-12-01 10:30</div>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                                <div style="width: 20px; height: 20px; background: #28a745; border-radius: 50%; margin-right: 15px; display: flex; align-items: center; justify-content: center;">
                                    <i class="fas fa-check" style="color: white; font-size: 10px;"></i>
                                </div>
                                <div>
                                    <div style="font-weight: 500;">付款成功</div>
                                    <div style="font-size: 12px; color: #666;">2023-12-01 10:35</div>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                                <div style="width: 20px; height: 20px; background: #ffc107; border-radius: 50%; margin-right: 15px; display: flex; align-items: center; justify-content: center;">
                                    <i class="fas fa-clock" style="color: white; font-size: 10px;"></i>
                                </div>
                                <div>
                                    <div style="font-weight: 500;">待发货</div>
                                    <div style="font-size: 12px; color: #666;">等待处理中</div>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center;">
                                <div style="width: 20px; height: 20px; background: #e9ecef; border-radius: 50%; margin-right: 15px;"></div>
                                <div>
                                    <div style="font-weight: 500; color: #999;">已发货</div>
                                    <div style="font-size: 12px; color: #999;">等待物流更新</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">商品信息</div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon">
                                <i class="fas fa-tshirt"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">时尚T恤</div>
                                <div class="list-item-subtitle">颜色: 白色 | 尺寸: L</div>
                                <div style="font-size: 12px; color: #999; margin-top: 2px;">数量: 1件 | 单价: ¥299</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-weight: 600; color: #667eea;">¥299</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">收货信息</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="margin-bottom: 10px;">
                                <strong>收货人:</strong> 张三
                            </div>
                            <div style="margin-bottom: 10px;">
                                <strong>电话:</strong> 138****8888
                            </div>
                            <div>
                                <strong>地址:</strong> 北京市朝阳区某某街道某某小区1号楼101室
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">物流信息</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; align-items: center; margin-bottom: 10px;">
                                <i class="fas fa-truck" style="color: #667eea; margin-right: 10px;"></i>
                                <div>
                                    <div style="font-weight: 500;">预计发货时间</div>
                                    <div style="font-size: 12px; color: #666;">2023-12-02 09:00</div>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center;">
                                <i class="fas fa-clock" style="color: #ffc107; margin-right: 10px;"></i>
                                <div>
                                    <div style="font-weight: 500;">预计送达时间</div>
                                    <div style="font-size: 12px; color: #666;">2023-12-04 18:00</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">订单金额</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                <span>商品金额:</span>
                                <span>¥299.00</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                <span>运费:</span>
                                <span>¥0.00</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                <span>优惠券:</span>
                                <span style="color: #28a745;">-¥10.00</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 18px; border-top: 1px solid #eee; padding-top: 10px;">
                                <span>实付金额:</span>
                                <span style="color: #dc3545;">¥289.00</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 10px; margin-top: 20px;">
                        <button class="btn btn-secondary" style="flex: 1;" onclick="contactCustomer()">联系客服</button>
                        <button class="btn" style="flex: 1;" onclick="updateOrderStatus()">更新状态</button>
                    </div>
                </div>
            </div>
        `
    },
    
    analytics: {
        title: '数据分析',
        subtitle: '数据分析首页',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>数据分析</h1>
                    <div class="subtitle">数据分析首页</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">分析模块</div>
                        </div>
                        <div class="list-item" onclick="loadPage('sales-chart')">
                            <div class="list-item-icon">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">销售统计</div>
                                <div class="list-item-subtitle">销售数据分析和趋势</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                        <div class="list-item" onclick="loadPage('user-analytics')">
                            <div class="list-item-icon">
                                <i class="fas fa-users"></i>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">用户分析</div>
                                <div class="list-item-subtitle">用户行为数据分析</div>
                            </div>
                            <div class="list-item-arrow">
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">¥45,678</div>
                            <div class="stat-label">本月销售额</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">1,234</div>
                            <div class="stat-label">总用户数</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">89.2%</div>
                            <div class="stat-label">转化率</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">12.5%</div>
                            <div class="stat-label">增长率</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'sales-chart': {
        title: '销售统计',
        subtitle: '销售数据分析',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>销售统计</h1>
                    <div class="subtitle">销售数据分析</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">时间筛选</div>
                        </div>
                        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterSales('today')">今日</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterSales('week')">本周</button>
                            <button class="btn" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterSales('month')">本月</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterSales('year')">本年</button>
                        </div>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">¥45,678</div>
                            <div class="stat-label">本月销售额</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +12.5%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">234</div>
                            <div class="stat-label">本月订单数</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +8.3%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">¥195</div>
                            <div class="stat-label">平均客单价</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +3.9%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">89.2%</div>
                            <div class="stat-label">转化率</div>
                            <div style="font-size: 12px; color: #dc3545; margin-top: 5px;">↘ -2.1%</div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">销售趋势</div>
                        </div>
                        <div style="height: 200px; display: flex; align-items: center; justify-content: center; color: #666; background: linear-gradient(135deg, #f8f9fa, #e9ecef); border-radius: 8px; margin: 15px 0;">
                            <div style="text-align: center;">
                                <i class="fas fa-chart-line" style="font-size: 48px; margin-bottom: 10px; color: #667eea;"></i>
                                <div style="font-weight: 500;">销售趋势图表</div>
                                <div style="font-size: 12px; margin-top: 5px; color: #999;">（演示用图表占位）</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">热销商品 TOP5</div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #ffd700;">
                                <span style="font-weight: bold; color: white;">1</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">时尚T恤</div>
                                <div class="list-item-subtitle">销量: 156件 | 销售额: ¥13,884</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+15.2%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #c0c0c0;">
                                <span style="font-weight: bold; color: white;">2</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">运动鞋</div>
                                <div class="list-item-subtitle">销量: 89双 | 销售额: ¥26,611</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+8.7%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #cd7f32;">
                                <span style="font-weight: bold; color: white;">3</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">智能手机</div>
                                <div class="list-item-subtitle">销量: 23台 | 销售额: ¥68,977</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+22.1%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #667eea;">
                                <span style="font-weight: bold; color: white;">4</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">蓝牙耳机</div>
                                <div class="list-item-subtitle">销量: 67个 | 销售额: ¥13,333</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+5.3%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #667eea;">
                                <span style="font-weight: bold; color: white;">5</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">护肤套装</div>
                                <div class="list-item-subtitle">销量: 45套 | 销售额: ¥17,955</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #dc3545;">-2.8%</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">销售渠道分析</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">线上商城</div>
                                    <div style="font-size: 12px; color: #666;">65% 的销售额</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">¥29,691</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">移动端APP</div>
                                    <div style="font-size: 12px; color: #666;">25% 的销售额</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">¥11,420</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-weight: 500;">线下门店</div>
                                    <div style="font-size: 12px; color: #666;">10% 的销售额</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">¥4,567</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    'user-analytics': {
        title: '用户分析',
        subtitle: '用户行为数据分析',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>用户分析</h1>
                    <div class="subtitle">用户行为数据分析</div>
                </div>
                <div class="mobile-content">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">时间筛选</div>
                        </div>
                        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterUsers('today')">今日</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterUsers('week')">本周</button>
                            <button class="btn" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterUsers('month')">本月</button>
                            <button class="btn btn-secondary" style="flex: 1; font-size: 14px; padding: 8px 12px;" onclick="filterUsers('year')">本年</button>
                        </div>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">1,234</div>
                            <div class="stat-label">总用户数</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +5.2%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">567</div>
                            <div class="stat-label">活跃用户</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +8.7%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">89.2%</div>
                            <div class="stat-label">用户留存率</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">↗ +2.3%</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">4.5h</div>
                            <div class="stat-label">平均使用时长</div>
                            <div style="font-size: 12px; color: #dc3545; margin-top: 5px;">↘ -0.8%</div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">用户增长趋势</div>
                        </div>
                        <div style="height: 200px; display: flex; align-items: center; justify-content: center; color: #666; background: linear-gradient(135deg, #f8f9fa, #e9ecef); border-radius: 8px; margin: 15px 0;">
                            <div style="text-align: center;">
                                <i class="fas fa-chart-area" style="font-size: 48px; margin-bottom: 10px; color: #667eea;"></i>
                                <div style="font-weight: 500;">用户增长趋势图</div>
                                <div style="font-size: 12px; margin-top: 5px; color: #999;">（演示用图表占位）</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">用户年龄分布</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">18-25岁</div>
                                    <div style="font-size: 12px; color: #666;">35% 的用户</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">432人</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">26-35岁</div>
                                    <div style="font-size: 12px; color: #666;">28% 的用户</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">346人</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">36-45岁</div>
                                    <div style="font-size: 12px; color: #666;">22% 的用户</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">271人</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-weight: 500;">46岁以上</div>
                                    <div style="font-size: 12px; color: #666;">15% 的用户</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">185人</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">用户地域分布 TOP5</div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #ffd700;">
                                <span style="font-weight: bold; color: white;">1</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">北京</div>
                                <div class="list-item-subtitle">用户数: 234人 (19%)</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+12.5%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #c0c0c0;">
                                <span style="font-weight: bold; color: white;">2</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">上海</div>
                                <div class="list-item-subtitle">用户数: 189人 (15%)</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+8.3%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #cd7f32;">
                                <span style="font-weight: bold; color: white;">3</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">广州</div>
                                <div class="list-item-subtitle">用户数: 156人 (13%)</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+6.7%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #667eea;">
                                <span style="font-weight: bold; color: white;">4</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">深圳</div>
                                <div class="list-item-subtitle">用户数: 145人 (12%)</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+4.2%</div>
                            </div>
                        </div>
                        <div class="list-item">
                            <div class="list-item-icon" style="background: #667eea;">
                                <span style="font-weight: bold; color: white;">5</span>
                            </div>
                            <div class="list-item-content">
                                <div class="list-item-title">杭州</div>
                                <div class="list-item-subtitle">用户数: 98人 (8%)</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 12px; color: #28a745;">+15.8%</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">用户行为分析</div>
                        </div>
                        <div style="padding: 15px 0;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">平均访问时长</div>
                                    <div style="font-size: 12px; color: #666;">每次访问停留时间</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #667eea;">3.2分钟</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">页面跳出率</div>
                                    <div style="font-size: 12px; color: #666;">单页访问比例</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #dc3545;">23.5%</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <div style="font-weight: 500;">转化率</div>
                                    <div style="font-size: 12px; color: #666;">访问到购买转化</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #28a745;">8.7%</div>
                                </div>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-weight: 500;">复购率</div>
                                    <div style="font-size: 12px; color: #666;">重复购买用户比例</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 600; color: #28a745;">45.3%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // 数字机井管控模块页面
    'well-control': {
        title: '数字机井管控中心',
        subtitle: '智慧水利设施管理平台',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>数字机井管控中心</h1>
                    <div class="subtitle">智慧水利设施管理平台</div>
                </div>
                <div class="mobile-content">
                    <!-- 核心功能（置顶） -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">核心功能</div>
                            <div class="card-subtitle">快速访问数字机井服务</div>
                        </div>
                        <div class="function-grid">
                            <div class="function-item" onclick="showJumpDialog('AI语音报修')">
                                <div class="function-icon">
                                    <i class="fas fa-microphone"></i>
                                </div>
                                <div class="function-title">AI语音报修</div>
                                <div class="function-subtitle">智能语音识别报修</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('扫码/手动报修')">
                                <div class="function-icon">
                                    <i class="fas fa-qrcode"></i>
                                </div>
                                <div class="function-title">扫码/手动报修</div>
                                <div class="function-subtitle">二维码扫描或手动输入</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('报修记录查询')">
                                <div class="function-icon">
                                    <i class="fas fa-search"></i>
                                </div>
                                <div class="function-title">报修记录查询</div>
                                <div class="function-subtitle">查看历史报修记录</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('巡检/运维记录')">
                                <div class="function-icon">
                                    <i class="fas fa-clipboard-check"></i>
                                </div>
                                <div class="function-title">巡检/运维记录</div>
                                <div class="function-subtitle">查看巡检和运维记录</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('机井状态总览')">
                                <div class="function-icon">
                                    <i class="fas fa-heartbeat"></i>
                                </div>
                                <div class="function-title">机井状态总览</div>
                                <div class="function-subtitle">在线/故障/维修中</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('区域统计分析')">
                                <div class="function-icon">
                                    <i class="fas fa-chart-pie"></i>
                                </div>
                                <div class="function-title">区域统计分析</div>
                                <div class="function-subtitle">多维度数据统计</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('实时告警')">
                                <div class="function-icon">
                                    <i class="fas fa-bell"></i>
                                </div>
                                <div class="function-title">实时告警</div>
                                <div class="function-subtitle">异常自动预警</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('派单管理')">
                                <div class="function-icon">
                                    <i class="fas fa-paper-plane"></i>
                                </div>
                                <div class="function-title">派单管理</div>
                                <div class="function-subtitle">快速分派工单</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('维修工单')">
                                <div class="function-icon">
                                    <i class="fas fa-tools"></i>
                                </div>
                                <div class="function-title">维修工单</div>
                                <div class="function-subtitle">进度与回执</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('备件库存')">
                                <div class="function-icon">
                                    <i class="fas fa-boxes"></i>
                                </div>
                                <div class="function-title">备件库存</div>
                                <div class="function-subtitle">库存与出入库</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('用水用电统计')">
                                <div class="function-icon">
                                    <i class="fas fa-tint"></i>
                                </div>
                                <div class="function-title">用水用电统计</div>
                                <div class="function-subtitle">能耗与成本</div>
                            </div>
                            <div class="function-item" onclick="showJumpDialog('用户与权限')">
                                <div class="function-icon">
                                    <i class="fas fa-user-shield"></i>
                                </div>
                                <div class="function-title">用户与权限</div>
                                <div class="function-subtitle">多角色授权</div>
                            </div>
                        </div>
                    </div>

                    <!-- 运营数据看板 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">运营数据看板</div>
                            <div class="card-subtitle">平台整体运营情况</div>
                        </div>
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-water" style="color: #17a2b8;"></i>
                                </div>
                                <div class="stat-number">208,480+</div>
                                <div class="stat-label">平台管控机井总数</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-map-marked-alt" style="color: #28a745;"></i>
                                </div>
                                <div class="stat-number">3</div>
                                <div class="stat-label">覆盖省级行政区</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-building" style="color: #ffc107;"></i>
                                </div>
                                <div class="stat-number">15+</div>
                                <div class="stat-label">服务区县项目数</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-tools" style="color: #dc3545;"></i>
                                </div>
                                <div class="stat-number">13,450+</div>
                                <div class="stat-label">累计处理维修工单</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-heartbeat" style="color: #28a745;"></i>
                                </div>
                                <div class="stat-number">98.5%</div>
                                <div class="stat-label">当前机井健康率</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">
                                    <i class="fas fa-exclamation-triangle" style="color: #ffc107;"></i>
                                </div>
                                <div class="stat-number">125</div>
                                <div class="stat-label">今日实时报修数</div>
                            </div>
                        </div>
                    </div>

                    <!-- 授权数据统计 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">授权数据统计</div>
                            <div class="card-subtitle">您管辖区域的详细数据</div>
                        </div>
                        <div id="authDataSection">
                            <div class="auth-locked">
                                <div class="lock-icon">
                                    <i class="fas fa-lock"></i>
                                </div>
                                <div class="lock-text">
                                    <div class="lock-title">登录并获取授权后，可查看您管辖区域的详细统计数据</div>
                                    <div class="lock-actions">
                                        <button class="btn btn-sm" onclick="showLoginDialog()">立即登录</button>
                                        <button class="btn btn-secondary btn-sm" onclick="loadPage('well-promotion')">了解详情</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 演示系统入口 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">演示系统</div>
                            <div class="card-subtitle">体验GIS地图可视化效果</div>
                        </div>
                        <div class="demo-section">
                            <div class="demo-content">
                                <div class="demo-icon">
                                    <i class="fas fa-map"></i>
                                </div>
                                <div class="demo-text">
                                    <div class="demo-title">想了解机井在地图上的直观展示吗？</div>
                                    <div class="demo-subtitle">点击查看演示沙盘，体验GIS地图可视化平台</div>
                                </div>
                            </div>
                            <button class="btn" onclick="loadPage('well-demo')">
                                点击查看演示沙盘 <i class="fas fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    'well-demo': {
        title: '演示沙盘',
        subtitle: '数字机井GIS可视化平台',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>演示沙盘</h1>
                    <div class="subtitle">数字机井GIS可视化平台 (演示)</div>
                </div>
                <div class="mobile-content">
                    <!-- 地图展示区域 -->
                    <div class="card map-container">
                        <div class="map-placeholder">
                            <div class="map-background">
                                <div class="map-grid"></div>
                                <div class="well-points">
                                    <div class="well-point normal" style="top: 20%; left: 30%;" data-status="正常">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                    <div class="well-point fault" style="top: 40%; left: 60%;" data-status="故障">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                    <div class="well-point repairing" style="top: 60%; left: 25%;" data-status="维修中">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                    <div class="well-point normal" style="top: 70%; left: 70%;" data-status="正常">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                    <div class="well-point fault" style="top: 35%; left: 80%;" data-status="故障">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- 信息浮层 -->
                            <div class="map-overlay">
                                <div class="info-card" style="top: 15%; left: 25%;">
                                    <div class="info-icon normal">
                                        <i class="fas fa-check-circle"></i>
                                    </div>
                                    <div class="info-content">
                                        <div class="info-title">正常机井</div>
                                        <div class="info-desc">实时在线，运行状态良好</div>
                                    </div>
                                </div>
                                
                                <div class="info-card" style="top: 35%; left: 55%;">
                                    <div class="info-icon fault">
                                        <i class="fas fa-exclamation-triangle"></i>
                                    </div>
                                    <div class="info-content">
                                        <div class="info-title">故障机井</div>
                                        <div class="info-desc">已上报故障，等待维修人员处理</div>
                                    </div>
                                </div>
                                
                                <div class="info-card" style="top: 55%; left: 20%;">
                                    <div class="info-icon repairing">
                                        <i class="fas fa-tools"></i>
                                    </div>
                                    <div class="info-content">
                                        <div class="info-title">维修中机井</div>
                                        <div class="info-desc">维修人员已接单，正在处理中</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 图例说明 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">图例说明</div>
                        </div>
                        <div class="legend-grid">
                            <div class="legend-item">
                                <div class="legend-icon normal">
                                    <i class="fas fa-circle"></i>
                                </div>
                                <div class="legend-text">正常机井</div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-icon fault">
                                    <i class="fas fa-circle"></i>
                                </div>
                                <div class="legend-text">故障机井</div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-icon repairing">
                                    <i class="fas fa-circle"></i>
                                </div>
                                <div class="legend-text">维修中机井</div>
                            </div>
                        </div>
                    </div>

                    <!-- 功能特点 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">GIS可视化特点</div>
                        </div>
                        <div class="feature-list">
                            <div class="feature-item">
                                <div class="feature-icon">
                                    <i class="fas fa-map-marked-alt"></i>
                                </div>
                                <div class="feature-content">
                                    <div class="feature-title">实时位置显示</div>
                                    <div class="feature-desc">精确显示每口机井的地理位置</div>
                                </div>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">
                                    <i class="fas fa-heartbeat"></i>
                                </div>
                                <div class="feature-content">
                                    <div class="feature-title">状态实时监控</div>
                                    <div class="feature-desc">实时监控机井运行状态和健康度</div>
                                </div>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">
                                    <i class="fas fa-bell"></i>
                                </div>
                                <div class="feature-content">
                                    <div class="feature-title">智能预警提醒</div>
                                    <div class="feature-desc">异常情况自动预警和通知</div>
                                </div>
                            </div>
                            <div class="feature-item">
                                <div class="feature-icon">
                                    <i class="fas fa-chart-line"></i>
                                </div>
                                <div class="feature-content">
                                    <div class="feature-title">数据分析统计</div>
                                    <div class="feature-desc">提供详细的数据分析和统计报表</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 行动号召 -->
                    <div class="card cta-card">
                        <div class="cta-content">
                            <div class="cta-icon">
                                <i class="fas fa-rocket"></i>
                            </div>
                            <div class="cta-text">
                                <div class="cta-title">申请完整功能演示</div>
                                <div class="cta-subtitle">体验完整的智慧水利解决方案</div>
                            </div>
                        </div>
                        <button class="btn btn-large" onclick="loadPage('well-promotion')">
                            了解智慧水利解决方案
                        </button>
                    </div>
                </div>
            </div>
        `
    },

    'well-promotion': {
        title: '功能推广与合作',
        subtitle: '打通农业最后一公里',
        content: `
            <div class="mobile-page">
                <div class="mobile-header">
                    <h1>功能推广与合作</h1>
                    <div class="subtitle">打通农业最后一公里</div>
                </div>
                <div class="mobile-content">
                    <!-- 主标题区域 -->
                    <div class="card hero-card">
                        <div class="hero-content">
                            <div class="hero-title">打通农业最后一公里：从智慧灌溉到精准种植</div>
                            <div class="hero-subtitle">将您的机井数据融入云农谷，释放前所未有的农业生产力</div>
                        </div>
                    </div>

                    <!-- 核心价值阐述 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">核心价值</div>
                            <div class="card-subtitle">数据融合带来的价值提升</div>
                        </div>
                        <div class="value-list">
                            <div class="value-item">
                                <div class="value-icon">
                                    <i class="fas fa-database"></i>
                                </div>
                                <div class="value-content">
                                    <div class="value-title">数据融合，决策更优</div>
                                    <div class="value-desc">将机井用水量、电量数据与云农谷的种植计划、作物墒情、成本核算模块打通，实现按需灌溉，节水节电，并精准计算水利成本。</div>
                                </div>
                            </div>
                            <div class="value-item">
                                <div class="value-icon">
                                    <i class="fas fa-sync-alt"></i>
                                </div>
                                <div class="value-content">
                                    <div class="value-title">管理闭环，效率更高</div>
                                    <div class="value-desc">从用户报修、平台派单、人员巡检到维修完成，在云农谷内形成完整的工单流转与追踪，管理过程全透明。</div>
                                </div>
                            </div>
                            <div class="value-item">
                                <div class="value-icon">
                                    <i class="fas fa-brain"></i>
                                </div>
                                <div class="value-content">
                                    <div class="value-title">AI赋能，预测更准</div>
                                    <div class="value-desc">结合历史维修数据与作物生长模型，预测机井维护周期，实现预测性维护，减少灌溉中断风险。</div>
                                </div>
                            </div>
                            <div class="value-item">
                                <div class="value-icon">
                                    <i class="fas fa-layer-group"></i>
                                </div>
                                <div class="value-content">
                                    <div class="value-title">统一平台，体验更佳</div>
                                    <div class="value-desc">无需在多个系统间切换，在云农谷即可一站式管理农田、农事与水利设施。</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 客户案例 -->
                    <div class="card">
                        <div class="card-header">
                            <div class="card-title">成功案例</div>
                            <div class="card-subtitle">真实客户价值体现</div>
                        </div>
                        <div class="case-study">
                            <div class="case-header">
                                <div class="case-title">XX合作社智慧灌溉升级案例</div>
                                <div class="case-subtitle">通过整合机井数据，实现显著效益提升</div>
                            </div>
                            <div class="case-stats">
                                <div class="case-stat">
                                    <div class="case-stat-number">15%</div>
                                    <div class="case-stat-label">灌溉成本降低</div>
                                </div>
                                <div class="case-stat">
                                    <div class="case-stat-number">10%</div>
                                    <div class="case-stat-label">作物产量提升</div>
                                </div>
                                <div class="case-stat">
                                    <div class="case-stat-number">30%</div>
                                    <div class="case-stat-label">维修效率提升</div>
                                </div>
                            </div>
                            <div class="case-desc">
                                "通过云农谷平台的机井数据整合，我们实现了精准灌溉管理，不仅降低了成本，还提高了作物产量。统一的管理平台让我们的工作效率大大提升。"
                            </div>
                            <div class="case-author">
                                — XX合作社负责人 张经理
                            </div>
                        </div>
                    </div>

                    <!-- 线索收集表单 -->
                    <div class="card form-card">
                        <div class="card-header">
                            <div class="card-title">申请免费方案咨询</div>
                            <div class="card-subtitle">立即体验数据融合的威力</div>
                        </div>
                        <form class="lead-form" onsubmit="submitLeadForm(event)">
                            <div class="form-group">
                                <label class="form-label">您的姓名 <span class="required">*</span></label>
                                <input type="text" class="form-input" name="name" required placeholder="请输入您的姓名">
                            </div>
                            <div class="form-group">
                                <label class="form-label">联系电话 <span class="required">*</span></label>
                                <input type="tel" class="form-input" name="phone" required placeholder="请输入联系电话">
                            </div>
                            <div class="form-group">
                                <label class="form-label">所在单位/组织</label>
                                <input type="text" class="form-input" name="organization" placeholder="请输入单位名称">
                            </div>
                            <div class="form-group">
                                <label class="form-label">关注的领域</label>
                                <div class="checkbox-group">
                                    <label class="checkbox-item">
                                        <input type="checkbox" name="interests" value="仅机井数字化管理">
                                        <span class="checkbox-text">仅机井数字化管理</span>
                                    </label>
                                    <label class="checkbox-item">
                                        <input type="checkbox" name="interests" value="机井与种植数据融合">
                                        <span class="checkbox-text">机井与种植数据融合</span>
                                    </label>
                                    <label class="checkbox-item">
                                        <input type="checkbox" name="interests" value="高标准农田整体方案">
                                        <span class="checkbox-text">高标准农田整体方案</span>
                                    </label>
                                    <label class="checkbox-item">
                                        <input type="checkbox" name="interests" value="其他">
                                        <span class="checkbox-text">其他</span>
                                    </label>
                                </div>
                            </div>
                            <button type="submit" class="btn btn-large" style="width: 100%;">
                                获取专属解决方案
                            </button>
                        </form>
                    </div>

                    <!-- 联系信息 -->
                    <div class="card contact-card">
                        <div class="card-header">
                            <div class="card-title">联系我们</div>
                        </div>
                        <div class="contact-info">
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="contact-content">
                                    <div class="contact-label">客服电话</div>
                                    <div class="contact-value">400-123-4567</div>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-envelope"></i>
                                </div>
                                <div class="contact-content">
                                    <div class="contact-label">邮箱地址</div>
                                    <div class="contact-value">service@yunngu.com</div>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-clock"></i>
                                </div>
                                <div class="contact-content">
                                    <div class="contact-label">服务时间</div>
                                    <div class="contact-value">周一至周五 9:00-18:00</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
};

// 当前页面
let currentPage = 'home';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 加载首页
    loadPage('home');
    
    // 绑定导航事件
    bindNavigationEvents();
    
    // 绑定侧边栏切换事件
    bindSidebarToggle();
});

// 绑定导航事件
function bindNavigationEvents() {
    // 主菜单项点击事件
    document.querySelectorAll('.nav-item.main-item').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            
            // 如果有子菜单，切换展开状态
            const subMenu = this.nextElementSibling;
            if (subMenu && subMenu.classList.contains('sub-menu')) {
                this.classList.toggle('expanded');
                subMenu.classList.toggle('expanded');
            } else {
                // 没有子菜单，直接加载页面
                loadPage(page);
            }
        });
    });
    
    // 子菜单项点击事件
    document.querySelectorAll('.nav-item.sub-item').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            loadPage(page);
        });
    });
}

// 绑定侧边栏切换事件
function bindSidebarToggle() {
    const toggleBtn = document.getElementById('toggleBtn');
    const sidebar = document.getElementById('sidebar');
    
    toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        
        // 更新按钮图标
        const icon = this.querySelector('i');
        if (sidebar.classList.contains('collapsed')) {
            icon.className = 'fas fa-chevron-right';
        } else {
            icon.className = 'fas fa-bars';
        }
    });
}

// 加载页面
function loadPage(pageName) {
    const phoneContent = document.getElementById('phoneContent');
    const pageInfo = pageData[pageName];
    
    if (pageInfo) {
        // 更新页面内容
        phoneContent.innerHTML = pageInfo.content;
        
        // 更新当前页面
        currentPage = pageName;
        
        // 更新导航状态
        updateNavigationState(pageName);
        
        // 滚动到顶部
        phoneContent.scrollTop = 0;
    }
}

// 更新导航状态
function updateNavigationState(pageName) {
    // 清除所有活动状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 设置当前页面的活动状态
    const activeItem = document.querySelector(`[data-page="${pageName}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
        
        // 如果是子菜单项，展开父菜单
        if (activeItem.classList.contains('sub-item')) {
            const parentSection = activeItem.closest('.nav-section');
            const mainItem = parentSection.querySelector('.main-item');
            const subMenu = parentSection.querySelector('.sub-menu');
            
            if (mainItem && subMenu) {
                mainItem.classList.add('expanded');
                subMenu.classList.add('expanded');
            }
        }
    }
}

// 全局页面加载函数（供HTML中的onclick调用）
window.loadPage = loadPage;

// 商品详情展示函数
function showProductDetail(productName) {
    alert('商品详情：' + productName + '\n\n这里可以展示商品的详细信息，包括：\n- 商品图片\n- 详细描述\n- 规格参数\n- 用户评价\n- 库存状态等');
}

// 图片上传函数
function uploadImage() {
    alert('图片上传功能\n\n在实际应用中，这里会：\n- 打开文件选择器\n- 上传图片到服务器\n- 显示上传进度\n- 预览上传的图片');
}

// 表单重置函数
function resetForm() {
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productStock').value = '';
    document.getElementById('productSpec').value = '';
    document.getElementById('productDesc').value = '';
    document.querySelector('input[name="status"][value="active"]').checked = true;
    alert('表单已重置');
}

// 提交商品函数
function submitProduct() {
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = document.getElementById('productPrice').value;
    const stock = document.getElementById('productStock').value;
    
    if (!name || !category || !price || !stock) {
        alert('请填写所有必填字段');
        return;
    }
    
    alert('商品创建成功！\n\n商品名称：' + name + '\n分类：' + category + '\n价格：¥' + price + '\n库存：' + stock + '件');
    loadPage('product-list');
}

// 订单筛选函数
function filterOrders(status) {
    const buttons = document.querySelectorAll('[onclick^="filterOrders"]');
    buttons.forEach(btn => {
        btn.className = 'btn btn-secondary';
    });
    event.target.className = 'btn';
    
    alert('筛选订单状态：' + status + '\n\n在实际应用中，这里会：\n- 根据状态筛选订单列表\n- 更新页面显示\n- 保持筛选状态');
}

// 联系客服函数
function contactCustomer() {
    alert('联系客服\n\n客服电话：400-123-4567\n客服微信：kefu123\n在线客服：9:00-21:00');
}

// 更新订单状态函数
function updateOrderStatus() {
    alert('更新订单状态\n\n可选择的操作：\n- 确认发货\n- 标记完成\n- 取消订单\n- 申请退款');
}

// 销售数据筛选函数
function filterSales(period) {
    const buttons = document.querySelectorAll('[onclick^="filterSales"]');
    buttons.forEach(btn => {
        btn.className = 'btn btn-secondary';
    });
    event.target.className = 'btn';
    
    alert('筛选销售数据：' + period + '\n\n在实际应用中，这里会：\n- 根据时间范围更新数据\n- 重新计算统计指标\n- 更新图表显示');
}

// 用户数据筛选函数
function filterUsers(period) {
    const buttons = document.querySelectorAll('[onclick^="filterUsers"]');
    buttons.forEach(btn => {
        btn.className = 'btn btn-secondary';
    });
    event.target.className = 'btn';
    
    alert('筛选用户数据：' + period + '\n\n在实际应用中，这里会：\n- 根据时间范围更新用户数据\n- 重新计算用户指标\n- 更新分析图表');
}

// 数字机井管控模块相关函数

// 显示跳转对话框
function showJumpDialog(functionName) {
    const confirmed = confirm(`即将打开"数字机井服务"小程序以继续操作。\n\n功能：${functionName}\n\n是否允许跳转？`);
    if (confirmed) {
        alert('正在跳转到数字机井小程序...\n\n在实际应用中，这里会：\n- 调用小程序跳转API\n- 传递相应的功能参数\n- 启动数字机井小程序');
    }
}

// 显示登录对话框
function showLoginDialog() {
    alert('登录功能\n\n在实际应用中，这里会：\n- 显示登录表单\n- 验证用户身份\n- 获取访问权限\n- 显示授权数据统计');
}

// 提交线索表单
function submitLeadForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const organization = formData.get('organization');
    const interests = formData.getAll('interests');
    
    if (!name || !phone) {
        alert('请填写必填字段：姓名和联系电话');
        return;
    }
    
    alert(`线索提交成功！\n\n姓名：${name}\n电话：${phone}\n单位：${organization || '未填写'}\n关注领域：${interests.join('、') || '未选择'}\n\n我们将在24小时内与您联系！`);
    
    // 重置表单
    event.target.reset();
} 