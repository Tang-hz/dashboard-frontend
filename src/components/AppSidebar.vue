<template>
  <aside class="sidebar" aria-label="模块导航">
    <RouterLink class="brand" to="/overview" aria-label="流量超套投诉分析首页">
      <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="brand-copy">
        <span class="brand-title">流量超套投诉分析</span>
        <span class="brand-subtitle">月度看板 · 本地数据分析</span>
      </span>
    </RouterLink>

    <nav class="sidebar-nav">
      <p class="nav-group-label">分析工作台</p>
      <RouterLink class="nav-link" to="/overview" active-class="active">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/></svg></span>
        <span class="nav-copy"><strong>1. 月度总览</strong><small>意图分布 · 多月趋势</small></span>
      </RouterLink>
      <RouterLink class="nav-link" to="/association" active-class="active">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></span>
        <span class="nav-copy"><strong>2. 特征关联</strong><small>集中度热力图 · 客群组合</small></span>
      </RouterLink>
      <RouterLink class="nav-link" to="/details" active-class="active">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span>
        <span class="nav-copy"><strong>3. 明细查询</strong><small>交叉筛选 · 记录导出</small></span>
      </RouterLink>
      <RouterLink class="nav-link" to="/data" active-class="active">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg></span>
        <span class="nav-copy"><strong>4. 数据管理</strong><small>多月导入 · 校验与更新</small></span>
      </RouterLink>

      <p class="nav-group-label">扩展分析</p>
      <span class="nav-link nav-reserved" aria-disabled="true" title="补充投诉日期及异常规则后开放">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 3 7-8 2 2M15 7h6v6"/></svg></span>
        <span class="nav-copy"><strong>异常热点</strong><small>补充日期与异常规则后开放</small></span>
        <span class="nav-badge">预留</span>
      </span>
      <span class="nav-link nav-reserved" aria-disabled="true" title="补充客户标识及行为数据后开放">
        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h12m0 0l-3-3m3 3l-3 3M20 17H8m0 0l3-3m-3 3l3 3"/></svg></span>
        <span class="nav-copy"><strong>行为转化</strong><small>接入升降档与携转数据后开放</small></span>
        <span class="nav-badge">预留</span>
      </span>
    </nav>

    <div class="sidebar-footer">
      <div class="local-note">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4v5c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V7l8-4zM9 12l2 2 4-4"/></svg>
        数据仅在当前浏览器处理
      </div>
      <p>支持 XLSX / CSV · 多月分文件管理</p>
    </div>
  </aside>
</template>
