<!-- RDFZ lesson integration -->
# 智慧食堂课件接入说明

本仓库采用 shared 模式的静态前端接入，schoolData=true、bridge=false、useRuntime=false。正式入口为根目录 index.html，经 React/Vite 编译；dashboard/index.html 与 nutrition/index.html 同时编译。项目介绍、任务清单和训练 HTML 是文档，不替代教学入口。无需启动历史 Streamlit、采集程序、数据库或 Python 数据生成脚本。

package.json 的 build 脚本调用 vite build，产物目录为 dist。vite.config.js 优先读取平台 NEXT_PUBLIC_BASE_PATH，规范为尾斜杠基址，并兼容原 VITE_BASE_PATH。仅复制 web/assets、web/data、web/nutrition，不发布开发文档、源数据目录或历史后端。

首页指向基址下 dashboard/ 与 nutrition/；营养页返回 dashboard/ 或基址，总控返回基址，总控到营养管理样例的链接保留查询参数。资源请求和动态脚本使用同一构建基址，因此首页从没有尾斜杠的课件挂载根打开也不会把链接解析到其他课件目录。营养页内部角色切换使用当前 pathname，保留挂载前缀。

当前营养登录、管理视图、周报导出和家长推送均为随站脱敏样例演示，不校验真实平台角色，也不提交真实学生数据。保留原演示账号、本机 localStorage 会话、sessionStorage 返回标志及主题记录；这些记录没有同步到平台。不得将演示账号或 role=admin 当作真实业务授权。

## 预留平台登录入口

src/lesson-identity.js 由首页和两个子页的真实入口导入，随构建发布。它只注册监听器，不在页面启动时请求登录，也不阻塞原有初始化。

未来确有需要身份的用户操作时，在点击处理器内调用一次 window.lessonIdentity.requestLogin()，通过当前 frameElement 派发 rdfz:lesson-identity。调用后停止本次受保护操作，由用户确认身份后重新操作。不要同时在父级点击处理器重复调用，也不要在页面加载、记录进度、取消登录或接收身份快照时调用。

主动读取或重新确认身份使用 await window.lessonIdentity.read()；它通过构建基址下的 _identity GET 读取响应中的 student，匿名返回 null。window.lessonIdentity.current() 返回最近一次确认的身份，未确认时为 null。读取失败由调用者处理，不能阻止匿名展示或导航。

监听器在异步读取前注册，同时校验消息来源为 window.parent 且 origin 与当前页面一致；按完整学生快照字段去重。首次快照或学生、班级、分组、退出变化会清空缓存并重新读取身份，通过 AbortController 和版本号丢弃旧响应，不刷新 iframe。当前没有按平台身份保存的业务状态；未来新增此类状态时，须在身份变化时一并取消请求、清空旧用户数据并重新加载。

未来按身份提交、读取进度、教师权限或私有附件业务必须由服务端逐请求校验宿主身份及作用域，不得仅凭前端快照授权，也不得将现有静态样例数据接口直接改为私有数据发布渠道。

## 模型

现有预测和营养推荐使用离线生成的样例与规则，没有在线模型调用。本次不引入模型后台。未来增加服务端模型业务时，使用官方 runtime 的 startLessonApplication，在有效请求中调用 runtimeServices.chatCompletion({messages,maxTokens,timeoutMs,signal}) 并读取返回值 content；流式使用 chatCompletionStream。图像格式为 {type:'image',image:{data,mimeType}}。届时再接入服务构建、bridge 和身份作用域，不能在浏览器导入服务端 SDK 或复用已结束请求的模型授权。

## 检查范围

本次完成入口、构建脚本、动态资源、样例登录、本机存储和跨页导航的源码检查。未安装依赖、执行仓库脚本、运行构建或进行浏览器测试；构建产物及宿主交互仍需平台验收。
