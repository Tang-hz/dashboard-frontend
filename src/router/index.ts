import { createRouter, createWebHashHistory } from 'vue-router'
import OverviewView from '../views/OverviewView.vue'
import AssociationView from '../views/AssociationView.vue'
import DetailsView from '../views/DetailsView.vue'
import DataManageView from '../views/DataManageView.vue'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/overview' },
    {
      path: '/overview',
      name: 'overview',
      component: OverviewView,
      meta: { title: '月度总览', description: '投诉意图分布与多月趋势' },
    },
    {
      path: '/association',
      name: 'association',
      component: AssociationView,
      meta: { title: '特征关联', description: '特征与投诉意图集中度分析' },
    },
    {
      path: '/details',
      name: 'details',
      component: DetailsView,
      meta: { title: '明细查询', description: '按现有字段交叉筛选投诉记录' },
    },
    {
      path: '/data',
      name: 'data',
      component: DataManageView,
      meta: { title: '数据管理', description: '多月文件选择、校验与本地数据更新' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/overview' },
  ],
})

router.afterEach((to) => {
  document.title = `${String(to.meta.title ?? '月度看板')} · 流量超套投诉分析`
})
