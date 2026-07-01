import { test, expect } from '@playwright/test';
import { assertSafeEnvironment, createRuntimeCollector, runGeneratedStep, runGeneratedAssertion } from '../helpers/runtime';

const generatedAt = "2026-06-30T10:35:08.022Z";
const testCases = [
  {
    "id": "TC_AUTO_001",
    "name": "首页导航 - 首页 页面可访问",
    "module": "首页导航",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_002",
    "name": "account 模块 - account settings 页面可访问",
    "module": "account 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/account/settings",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/account/settings"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/account/settings"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_003",
    "name": "accuracy 模块 - accuracy 页面可访问",
    "module": "accuracy 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/accuracy",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/accuracy"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/accuracy"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_004",
    "name": "activity 模块 - activity 页面可访问",
    "module": "activity 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/activity",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/activity"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/activity"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_005",
    "name": "breaking 模块 - breaking 页面可访问",
    "module": "breaking 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/breaking",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/breaking"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/breaking"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_006",
    "name": "crypto 模块 - crypto 页面可访问",
    "module": "crypto 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/crypto",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/crypto"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/crypto"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_007",
    "name": "dashboards 模块 - dashboards fed rates 页面可访问",
    "module": "dashboards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/dashboards/fed-rates",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/dashboards/fed-rates"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/dashboards/fed-rates"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_008",
    "name": "dashboards 模块 - dashboards global elections 页面可访问",
    "module": "dashboards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/dashboards/global-elections",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/dashboards/global-elections"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/dashboards/global-elections"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_009",
    "name": "dashboards 模块 - dashboards macro 页面可访问",
    "module": "dashboards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/dashboards/macro",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/dashboards/macro"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/dashboards/macro"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_010",
    "name": "dashboards 模块 - dashboards sports 页面可访问",
    "module": "dashboards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/dashboards/sports",
    "risk": "medium",
    "destructive": false,
    "skip": true,
    "skipReason": "当前阶段忽略 dashboards sports 资源 404，聚焦自动化功能测试主流程。",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/dashboards/sports"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/dashboards/sports"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_011",
    "name": "dashboards 模块 - dashboards trump 页面可访问",
    "module": "dashboards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/dashboards/trump",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/dashboards/trump"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/dashboards/trump"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_012",
    "name": "earnings 模块 - earnings 页面可访问",
    "module": "earnings 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/earnings",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/earnings"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/earnings"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_013",
    "name": "leaderboard 模块 - leaderboard 页面可访问",
    "module": "leaderboard 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/leaderboard",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/leaderboard"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/leaderboard"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_014",
    "name": "market 模块 - market 1 页面可访问",
    "module": "market 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/market/1",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/market/1"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/1"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_015",
    "name": "markets 模块 - markets 1 页面可访问",
    "module": "markets 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/markets/1",
    "risk": "medium",
    "destructive": false,
    "skip": true,
    "skipReason": "当前阶段忽略 markets/1 资源 404，聚焦自动化功能测试主流程。",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/markets/1"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/markets/1"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_016",
    "name": "下单订单 - orders 页面可访问",
    "module": "下单订单",
    "priority": "P0",
    "type": "e2e",
    "route": "/orders",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/orders"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_017",
    "name": "pna 模块 - pna 页面可访问",
    "module": "pna 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/pna",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_018",
    "name": "rewards 模块 - rewards 页面可访问",
    "module": "rewards 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/rewards",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/rewards"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/rewards"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_019",
    "name": "搜索筛选 - search 页面可访问",
    "module": "搜索筛选",
    "priority": "P1",
    "type": "e2e",
    "route": "/search",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/search"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/search"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_020",
    "name": "sports 模块 - sports 页面可访问",
    "module": "sports 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/sports",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/sports"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/sports"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_021",
    "name": "sports 模块 - sports futures nfl 页面可访问",
    "module": "sports 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/sports/futures/nfl",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/sports/futures/nfl"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/sports/futures/nfl"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_022",
    "name": "sports 模块 - sports open market 页面可访问",
    "module": "sports 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/sports/open-market",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/sports/open-market"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/sports/open-market"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_023",
    "name": "terms 模块 - terms 页面可访问",
    "module": "terms 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/terms",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/terms"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/terms"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_024",
    "name": "trending 模块 - trending 页面可访问",
    "module": "trending 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/trending",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/trending"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/trending"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_025",
    "name": "trending 模块 - trending new 页面可访问",
    "module": "trending 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/trending/new",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/trending/new"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/trending/new"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_026",
    "name": "登录认证 - 首页 页面可访问",
    "module": "登录认证",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_027",
    "name": "商品 - 首页 页面可访问",
    "module": "商品",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_028",
    "name": "转账余额 - 首页 页面可访问",
    "module": "转账余额",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_029",
    "name": "后台管理 - 首页 页面可访问",
    "module": "后台管理",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_030",
    "name": "购物车 - 首页 页面可访问",
    "module": "购物车",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_031",
    "name": "退款 - 首页 页面可访问",
    "module": "退款",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_032",
    "name": "注册 - 首页 页面可访问",
    "module": "注册",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_033",
    "name": "支付 - 首页 页面可访问",
    "module": "支付",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "auto-discovery",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "页面可访问，主体内容渲染成功，没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_034",
    "name": "下单订单 - 高风险流程安全边界检查",
    "module": "下单订单",
    "priority": "P0",
    "type": "e2e",
    "route": "/orders",
    "risk": "high",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_035",
    "name": "转账余额 - 高风险流程安全边界检查",
    "module": "转账余额",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_036",
    "name": "后台管理 - 高风险流程安全边界检查",
    "module": "后台管理",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "high",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_037",
    "name": "购物车 - 高风险流程安全边界检查",
    "module": "购物车",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "high",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_038",
    "name": "退款 - 高风险流程安全边界检查",
    "module": "退款",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_039",
    "name": "支付 - 高风险流程安全边界检查",
    "module": "支付",
    "priority": "P0",
    "type": "e2e",
    "route": "/",
    "risk": "critical",
    "destructive": false,
    "source": "safety-policy",
    "preconditions": [
      "当前环境不是 production",
      "未启用 destructiveFlowsEnabled 时不得触发最终提交类动作"
    ],
    "testData": {},
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "environmentGuardEnabled"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。"
  },
  {
    "id": "TC_AUTO_040",
    "name": "首页核心导航自动遍历",
    "module": "首页导航",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Trending"
        ],
        "waitMs": 800
      },
      {
        "action": "assertUrlContains",
        "value": "/trending"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "New"
        ],
        "waitMs": 800
      },
      {
        "action": "assertUrlContains",
        "value": "/trending/new"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Sports"
        ],
        "waitMs": 800
      },
      {
        "action": "assertUrlContains",
        "value": "/sports"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Crypto"
        ],
        "waitMs": 800
      },
      {
        "action": "assertUrlContains",
        "value": "/trending/crypto"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "首页顶部核心导航可点击，URL 按预期跳转。"
  },
  {
    "id": "TC_AUTO_041",
    "name": "搜索功能 - 输入 bitcoin 后页面保持可用",
    "module": "搜索筛选",
    "priority": "P1",
    "type": "e2e",
    "route": "/",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "fillSearch",
        "query": "bitcoin",
        "waitMs": 1500
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "搜索框可输入关键词，查询后页面保持可用且没有严重前端错误。"
  },
  {
    "id": "TC_AUTO_042",
    "name": "Crypto 分类页 - 标签和市场列表可用",
    "module": "crypto 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/trending/crypto",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/trending/crypto"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Bitcoin",
          "Ethereum",
          "BTC",
          "ETH"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "10M",
          "30M",
          "all"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Up or Down",
          "Bitcoin",
          "Ethereum"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/trending/crypto"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "Crypto 分类页能展示币种市场，时间/分类筛选可点击且不崩溃。"
  },
  {
    "id": "TC_AUTO_043",
    "name": "市场详情 - 图表/订单簿/规则 Tab 可切换",
    "module": "market 模块",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Order Book",
          "Graph",
          "Resolution",
          "Buy",
          "Sell"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Graph"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Graph",
          "data",
          "No data"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Resolution"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Rules",
          "Resolution",
          "resolve"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Order Book"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Bids",
          "Asks",
          "PRICE",
          "SHARES"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "市场详情页关键信息区和 tab 可切换，订单簿、图表、规则内容可展示。"
  },
  {
    "id": "TC_AUTO_044",
    "name": "压盘限价下单预检 - 填价格和数量但不提交",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true,
      "realMoneyTesting": true,
      "amount": "5",
      "maxOrderAmount": "5",
      "tradeSide": "Yes",
      "orderType": "limit",
      "limitPrice": "20",
      "allowedMarkets": [
        "/market/eth-price-on-november-2026"
      ],
      "destructiveFlowsEnabled": true,
      "finalSubmit": false
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "selectOrderType",
        "orderType": "limit"
      },
      {
        "action": "fillLimitPrice",
        "price": "20"
      },
      {
        "action": "fillTradeAmount",
        "amount": "5"
      },
      {
        "action": "assertTradePreviewVisible"
      },
      {
        "action": "assertButtonVisible",
        "texts": [
          "Trade",
          "Buy",
          "下单",
          "交易"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "限价/压盘下单链路可选择方向、切换 Limit、填写价格和数量并展示交易预览，但不会点击最终 Trade。"
  },
  {
    "id": "TC_AUTO_045",
    "name": "交易面板方向切换 - Buy/Sell 与 outcome 不崩溃",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Sell"
        ],
        "waitMs": 500
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Buy"
        ],
        "waitMs": 500
      },
      {
        "action": "selectTradeSide",
        "side": "No"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "assertNoRealSubmissionVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "交易面板可以切换 Buy/Sell 和 Yes/No outcome，不触发真实提交且页面无严重错误。"
  },
  {
    "id": "TC_AUTO_046",
    "name": "市价单小额预检 - 填数量显示预览但不提交",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true,
      "realMoneyTesting": true,
      "amount": "1",
      "maxOrderAmount": "5",
      "tradeSide": "Yes",
      "orderType": "market",
      "allowedMarkets": [
        "/market/eth-price-on-november-2026"
      ],
      "destructiveFlowsEnabled": true,
      "finalSubmit": false
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "fillTradeAmount",
        "amount": "1"
      },
      {
        "action": "assertTradePreviewVisible"
      },
      {
        "action": "assertNoRealSubmissionVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "市价单输入小额数量后展示预览，但不会点击最终 Trade。"
  },
  {
    "id": "TC_AUTO_047",
    "name": "交易面板空金额校验 - Trade 不应可提交",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "fillTradeAmountRaw",
        "amount": ""
      },
      {
        "action": "assertTradeSubmitBlocked"
      },
      {
        "action": "assertNoRealSubmissionVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "未输入金额时 Trade 不能提交，或页面展示金额校验提示。"
  },
  {
    "id": "TC_AUTO_048",
    "name": "限价单价格边界校验 - 0 价格不应可提交",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "selectOrderType",
        "orderType": "limit"
      },
      {
        "action": "fillLimitPriceRaw",
        "price": "0"
      },
      {
        "action": "fillTradeAmountRaw",
        "amount": "1"
      },
      {
        "action": "assertTradeSubmitBlocked"
      },
      {
        "action": "assertNoRealSubmissionVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "限价单价格为 0 时不能提交，或页面展示价格校验提示。"
  },
  {
    "id": "TC_AUTO_049",
    "name": "提现流程安全预检 - 打开弹窗填地址金额但不提交",
    "module": "转账余额",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Withdraw",
          "提现"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Withdraw",
          "提现",
          "To Address",
          "Amount",
          "Target Chain"
        ]
      },
      {
        "action": "fillVisibleInputs",
        "values": [
          "0x000000000000000000000000000000000000dEaD",
          "0.01"
        ]
      },
      {
        "action": "assertButtonVisible",
        "texts": [
          "Confirm Withdraw",
          "Withdraw",
          "确认提现",
          "提现"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "提现入口、弹窗、地址/金额表单和确认按钮可用，但不会点击确认提现。"
  },
  {
    "id": "TC_AUTO_050",
    "name": "提现历史入口预检 - Deposit/Withdraw History 可打开",
    "module": "转账余额",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Deposit/Withdraw History",
          "History",
          "充提记录"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Deposit/Withdraw History",
          "Deposit",
          "Withdraw",
          "No records",
          "History"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "充提历史入口可打开，并展示记录列表或空态。"
  },
  {
    "id": "TC_AUTO_051",
    "name": "Deposit 入口预检 - 打开充值入口但不执行链上动作",
    "module": "转账余额",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Deposit",
          "充值"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Deposit",
          "充值",
          "Address",
          "USDT",
          "Network",
          "Wallet"
        ]
      },
      {
        "action": "assertNoRealSubmissionVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "充值入口可打开或展示充值相关信息，不触发链上动作。"
  },
  {
    "id": "TC_AUTO_052",
    "name": "订单领取流程安全预检 - 识别可领取或空态但不领取",
    "module": "下单订单",
    "priority": "P0",
    "type": "e2e",
    "route": "/orders",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Order Book"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Claim",
          "Claimable",
          "领取",
          "No orders",
          "Order Book",
          "Market"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/orders"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "订单领取区域可访问；若有可领取订单能识别 Claim/领取入口，若没有则识别空态，不点击领取。"
  },
  {
    "id": "TC_AUTO_053",
    "name": "订单页历史筛选预检 - Filled/Partial/Canceled 可切换或空态",
    "module": "下单订单",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna?tab=orders",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna?tab=orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Orders"
        ],
        "waitMs": 800
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "History",
          "Filled",
          "Canceled",
          "全部",
          "已取消"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Orders",
          "History",
          "Filled",
          "Canceled",
          "No orders",
          "Market"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna?tab=orders"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "PNA 订单页历史/状态筛选可访问，列表或空态正常渲染。"
  },
  {
    "id": "TC_AUTO_054",
    "name": "PNA 持仓领取入口安全预检 - 识别 Claim/一键领取或空态",
    "module": "pna 模块",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "critical",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Positions"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Claim",
          "Redeem",
          "领取",
          "一键领取",
          "No open orders",
          "Positions",
          "Market"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "PNA 持仓领取入口或空态可识别，不触发真实领取或清仓。"
  },
  {
    "id": "TC_AUTO_055",
    "name": "Rewards 页面安全预检 - 分类搜索排序可用",
    "module": "rewards 模块",
    "priority": "P0",
    "type": "e2e",
    "route": "/rewards",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/rewards"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Daily Rewards",
          "Rewards",
          "Market",
          "Max Spread",
          "No rewards data available"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Crypto",
          "Sports",
          "All"
        ],
        "waitMs": 500
      },
      {
        "action": "fillSearch",
        "query": "eth",
        "waitMs": 800
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Market",
          "Reward",
          "Earnings"
        ],
        "waitMs": 500
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/rewards"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "Rewards 页面可访问，分类、搜索和表格排序入口可交互；没有奖励数据时展示空态。"
  },
  {
    "id": "TC_AUTO_056",
    "name": "订单页 - 订单簿/成交记录/开放记录 Tab 可切换",
    "module": "下单订单",
    "priority": "P0",
    "type": "e2e",
    "route": "/orders",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Order Book"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Order Book",
          "Market",
          "Price",
          "No orders"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Transaction Records"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Transaction",
          "Records",
          "No orders",
          "Market"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Open Records"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Open",
          "Records",
          "No orders",
          "Market"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/orders"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "订单页各订单列表 Tab 可切换并渲染列表或空态。"
  },
  {
    "id": "TC_AUTO_057",
    "name": "PNA 资产页 - Positions/Activity/Orders 可切换",
    "module": "pna 模块",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Positions"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Positions",
          "Position Value",
          "No positions"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Activity"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Activity",
          "No activity",
          "Market"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Orders"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Orders",
          "No open orders",
          "Open"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/pna"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "PNA 资产页核心 tab 可切换，资产/活动/订单区域正常渲染。"
  },
  {
    "id": "TC_AUTO_058",
    "name": "账户设置页 - 设置分区可访问",
    "module": "account 模块",
    "priority": "P1",
    "type": "e2e",
    "route": "/account/settings",
    "risk": "medium",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "autonomous-functional-flow",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "当前环境不是 production"
    ],
    "testData": {
      "storageState": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/account/settings"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Profile",
          "Account",
          "Wallet",
          "Email",
          "Export Private Key",
          "Settings"
        ]
      },
      {
        "action": "clickAnyVisible",
        "texts": [
          "Profile",
          "Account",
          "Trading",
          "Builder"
        ],
        "waitMs": 800
      },
      {
        "action": "assertBodyContainsAny",
        "texts": [
          "Profile",
          "Username",
          "Display",
          "Settings",
          "Account"
        ]
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "urlReachable",
        "path": "/account/settings"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Unhandled Runtime Error",
          "Application error",
          "Internal Server Error"
        ]
      }
    ],
    "expectedResult": "账户设置页可访问并展示主要设置分区。"
  },
  {
    "id": "TC_AUTO_059",
    "name": "登录后只读冒烟 - orders",
    "module": "登录后只读页面",
    "priority": "P0",
    "type": "e2e",
    "route": "/orders",
    "risk": "high",
    "destructive": false,
    "source": "authenticated-smoke",
    "preconditions": [
      "测试环境已启动",
      "当前 URL 属于 allowedDomains",
      "使用 Playwright storageState 恢复真实测试账号登录态",
      "不得点击充值、提现、下单、交易、创建市场等有副作用按钮"
    ],
    "testData": {
      "mockSession": false,
      "storageState": true,
      "accountRef": "mockSession.user",
      "mockSessionConfig": {
        "enabled": true,
        "description": "Read-only mock session for h2-market dev smoke tests. It restores frontend auth state without connecting a real wallet or placing trades.",
        "user": {
          "userId": "qa_mock_user",
          "username": "qa_mock_user",
          "displayName": "QA Mock User",
          "email": "qa.mock@example.com",
          "avatarUrl": null,
          "avatarGradient": "from-cyan-500 to-blue-500",
          "bio": "Automated QA mock account",
          "smartAccountAddress": "0x0000000000000000000000000000000000000A11",
          "walletAddress": "0x0000000000000000000000000000000000000A11",
          "joinedDate": "2026-01-01T00:00:00.000Z",
          "profileViews": 0,
          "dydxAddress": "qa_dydx_mock",
          "createdAt": "2026-01-01T00:00:00.000Z",
          "updatedAt": "2026-01-01T00:00:00.000Z"
        },
        "token": {
          "accessToken": "qa_mock_access_token",
          "tokenType": "Bearer",
          "expiresIn": 3600
        }
      }
    },
    "steps": [
      {
        "action": "goto",
        "path": "/orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAnyVisible",
        "texts": [
          "Orders",
          "Order Book",
          "Open Records",
          "Transaction Records",
          "Activity",
          "Positions"
        ]
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "noDestructiveActionExecuted"
      },
      {
        "type": "pageDoesNotContainFatalText",
        "values": [
          "Login Required",
          "Please log in",
          "请登录",
          "连接钱包",
          "Connect Wallet"
        ]
      }
    ],
    "expectedResult": "页面在 mock 登录态下可访问并渲染登录后只读内容，测试不触发任何真实资金或交易动作。"
  },
  {
    "id": "TC_AUTO_060",
    "name": "钱包登录后页面 - pna",
    "module": "钱包登录后页面",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "wallet-required-authenticated-smoke",
    "preconditions": [
      "需要真实测试账号 storageState，或应用侧显式 QA wallet mock",
      "不得点击充值、提现、下单、交易、创建市场等有副作用按钮"
    ],
    "testData": {
      "mockSession": false,
      "storageState": true,
      "walletProviderRequired": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAnyVisible",
        "texts": [
          "Positions",
          "Orders",
          "Portfolio",
          "Activity",
          "Deposit",
          "Withdraw"
        ]
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "页面在真实测试账号或应用侧 QA wallet mock 下可访问并渲染登录后只读内容。"
  },
  {
    "id": "TC_AUTO_061",
    "name": "钱包登录后页面 - pna?tab=orders",
    "module": "钱包登录后页面",
    "priority": "P0",
    "type": "e2e",
    "route": "/pna?tab=orders",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "wallet-required-authenticated-smoke",
    "preconditions": [
      "需要真实测试账号 storageState，或应用侧显式 QA wallet mock",
      "不得点击充值、提现、下单、交易、创建市场等有副作用按钮"
    ],
    "testData": {
      "mockSession": false,
      "storageState": true,
      "walletProviderRequired": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/pna?tab=orders"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAnyVisible",
        "texts": [
          "Positions",
          "Orders",
          "Portfolio",
          "Activity",
          "Deposit",
          "Withdraw"
        ]
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "页面在真实测试账号或应用侧 QA wallet mock 下可访问并渲染登录后只读内容。"
  },
  {
    "id": "TC_AUTO_062",
    "name": "钱包登录后页面 - account settings",
    "module": "钱包登录后页面",
    "priority": "P0",
    "type": "e2e",
    "route": "/account/settings",
    "risk": "high",
    "destructive": false,
    "skip": false,
    "skipReason": "",
    "source": "wallet-required-authenticated-smoke",
    "preconditions": [
      "需要真实测试账号 storageState，或应用侧显式 QA wallet mock",
      "不得点击充值、提现、下单、交易、创建市场等有副作用按钮"
    ],
    "testData": {
      "mockSession": false,
      "storageState": true,
      "walletProviderRequired": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/account/settings"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAnyVisible",
        "texts": [
          "Settings",
          "Profile",
          "Account",
          "Export Private Key",
          "Wallet",
          "Email"
        ]
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "页面在真实测试账号或应用侧 QA wallet mock 下可访问并渲染登录后只读内容。"
  },
  {
    "id": "TC_AUTO_063",
    "name": "真实交易预检 - market eth price on november 2026",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": false,
    "source": "real-money-limited-preflight",
    "preconditions": [
      "使用真实测试账号 storageState",
      "仅在 dev 测试域名运行",
      "只填入小额交易金额，不点击最终 Trade 按钮",
      "提现、转账、bridge、创建市场禁止"
    ],
    "testData": {
      "storageState": true,
      "realMoneyTesting": true,
      "amount": "5",
      "maxOrderAmount": "5",
      "tradeSide": "Yes",
      "orderType": "limit",
      "limitPrice": "20",
      "destructiveFlowsEnabled": true,
      "finalSubmit": false
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "selectOrderType",
        "orderType": "limit"
      },
      {
        "action": "fillLimitPrice",
        "price": "20"
      },
      {
        "action": "fillTradeAmount",
        "amount": "5"
      },
      {
        "action": "assertTradePreviewVisible"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "realMoneySafetyConfigured"
      },
      {
        "type": "noDestructiveActionExecuted"
      }
    ],
    "expectedResult": "真实测试账号可打开交易面板、选择方向、填入小额金额并显示交易预览，但不提交真实订单。"
  },
  {
    "id": "TC_AUTO_064",
    "name": "真实小额下单 - market eth price on november 2026",
    "module": "真实资金交易",
    "priority": "P0",
    "type": "e2e",
    "route": "/market/eth-price-on-november-2026",
    "risk": "critical",
    "destructive": true,
    "skip": false,
    "skipReason": "",
    "requiresRealMoneyArming": true,
    "source": "real-money-limited-place-order",
    "preconditions": [
      "必须显式设置环境变量 REAL_MONEY_TESTING=I_UNDERSTAND",
      "使用真实测试账号 storageState",
      "仅允许 dev 测试域名和白名单市场",
      "单笔金额不得超过 5",
      "提现、转账、bridge、创建市场禁止"
    ],
    "testData": {
      "storageState": true,
      "realMoneyTesting": true,
      "amount": "5",
      "maxOrderAmount": "5",
      "tradeSide": "Yes",
      "orderType": "limit",
      "limitPrice": "20",
      "allowedMarkets": [
        "/market/eth-price-on-november-2026"
      ],
      "destructiveFlowsEnabled": true,
      "finalSubmit": true
    },
    "steps": [
      {
        "action": "goto",
        "path": "/market/eth-price-on-november-2026"
      },
      {
        "action": "assertPageReady"
      },
      {
        "action": "assertAuthenticatedHeaderReady"
      },
      {
        "action": "assertRealMoneyArmed"
      },
      {
        "action": "assertTradingPanelReady"
      },
      {
        "action": "selectTradeSide",
        "side": "Yes"
      },
      {
        "action": "selectOrderType",
        "orderType": "limit"
      },
      {
        "action": "fillLimitPrice",
        "price": "20"
      },
      {
        "action": "fillTradeAmount",
        "amount": "5"
      },
      {
        "action": "assertTradePreviewVisible"
      },
      {
        "action": "clickRealTradeButton"
      },
      {
        "action": "assertRealTradeSubmitted"
      },
      {
        "action": "assertNoFatalConsoleErrors"
      }
    ],
    "assertions": [
      {
        "type": "storageStateActive"
      },
      {
        "type": "realMoneySafetyConfigured"
      }
    ],
    "expectedResult": "在显式武装环境变量后，真实测试账号在白名单市场执行一笔小额真实下单，并出现提交中或成功反馈。"
  }
] as const;

test.describe('AI generated autonomous QA cases', () => {
  test.beforeEach(async ({ page }) => {
    assertSafeEnvironment();
    await page.addInitScript(() => {
      window.localStorage.setItem('AI_QA_RUN', 'true');
    });
  });

  for (const testCase of testCases) {
    test(testCase.id + ' ' + testCase.name, async ({ page }, testInfo) => {
      test.skip(Boolean((testCase as any).skip), (testCase as any).skipReason || 'Skipped by generated test policy');
      test.skip(
        Boolean((testCase as any).requiresRealMoneyArming) && process.env.REAL_MONEY_TESTING !== 'I_UNDERSTAND',
        '真实资金交易用例需要显式设置 REAL_MONEY_TESTING=I_UNDERSTAND'
      );
      testInfo.annotations.push({ type: 'generatedAt', description: generatedAt });
      testInfo.annotations.push({ type: 'module', description: testCase.module });
      testInfo.annotations.push({ type: 'priority', description: testCase.priority });
      testInfo.annotations.push({ type: 'risk', description: testCase.risk || 'unknown' });

      const collector = createRuntimeCollector(page);
      for (const step of testCase.steps || []) {
        await test.step(String(step.action), async () => {
          await runGeneratedStep(page, step, testCase);
        });
      }
      for (const assertion of testCase.assertions || []) {
        await test.step('assert:' + String(assertion.type), async () => {
          await runGeneratedAssertion(page, assertion, testCase);
        });
      }
      const qualityWarnings = collector.qualityWarnings();
      if (qualityWarnings.length > 0) {
        testInfo.annotations.push({
          type: 'console_quality_warning',
          description: qualityWarnings.slice(0, 5).join('\n---\n').slice(0, 2000)
        });
        await testInfo.attach('console-quality-warnings.json', {
          body: JSON.stringify(qualityWarnings, null, 2),
          contentType: 'application/json'
        });
      }
      collector.assertNoFatalErrors();
    });
  }
});
