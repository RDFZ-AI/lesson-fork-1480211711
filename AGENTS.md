<!-- RDFZ lesson integration -->
# 智慧食堂接入说明

当前保留 shared 模式，使用现有 package.json 的 build 脚本进行 Vite 多页面静态构建，产物目录为 build，useRuntime=false、bridge=false、schoolData=true。没有新增服务端或数据库。根入口虽然是普通 HTML，但 dashboard/index.html 与 nutrition/index.html 引用 JSX，不能作为免构建站点发布。其他介绍及训练 HTML 是文档，不替代实际教学入口。

构建基址优先采用平台提供的 NEXT_PUBLIC_BASE_PATH，其次兼容已有 VITE_BASE，默认使用相对路径。Vite 配置向三个真实 HTML 入口注入 src/lesson-host.js，由 Vite 打包。首页模块在挂载时为原卡片生成真实 href，兼容无尾斜杠的课件挂载根，不使用内联点击处理器。总控及营养页位于各自目录中的 index.html，返回首页使用 ../index.html，总控进入营养管理演示使用 ../nutrition/index.html?role=admin。上述导航按实际文档位置解析，普通和教师入口均保留其挂载前缀。公开样例 JSON 来自 public/data，构建时由 Vite 复制，不发布原始名单、工具、服务代码或文档。

README 已明确登录、消费记录、管理视图及家长推送属于课堂演示。现有营养登录选择公开样例，演示会话保存于 localStorage；它不代表平台学生身份，也不授予真实教师权限。保留原演示流程、样例数据、主题及本机记录，不把样例按姓名或一卡通号映射给平台学生，不声称本机数据已同步。

## 预留平台登录

src/lesson-host.js 通过真实入口发布。当前教学流程没有实际按平台身份读写或提交业务，因此不新增登录按钮、不拦截演示操作。未来用户主动操作需要打开宿主登录框时调用：

```js
window.LessonIdentity.requestLogin();
```

该函数只派发一次 rdfz:lesson-identity 事件，不应在启动、刷新、进度记录或接收身份消息时调用。当前身份可通过 window.LessonIdentity.getIdentity() 读取，返回 {confirmed, student}；需要重新确认时使用 await window.LessonIdentity.confirmIdentity()。函数读取实际课件挂载根下的 _identity，保留教师前缀。确认失败时 confirmed 为 false，不影响原有教学界面。

身份监听在初始异步请求之前注册，同时校验消息来源及同源条件；按快照字段值去重。变化或退出时立即清空模块中的旧身份，取消旧请求并重新确认，丢弃迟到结果，不刷新 iframe，不再次打开登录框。现有演示账号不作为平台身份缓存。

未来新增真实学生提交或教师操作时，匿名请求不得读写受保护数据；身份未确认的主动操作可以请求登录并停止本次提交，确认后由用户继续。必须增加服务端桥接，并使用每次请求的 context.student、context.teacher 校验权限，在已确认的 context.dataScope.dataRoot 中保存业务数据。浏览器身份快照、演示账号及前端用户 ID 均不能替代服务端授权。

## 预留模型调用

当前教学流程使用静态 JSON、营养规则及排队预测样例，没有大语言模型调用。examples/platform-model.mjs 是独立服务端示例，不被前端导入，也不进入当前静态发布目录。未来启用时需增加真实服务端桥接，接入官方 SDK，并重新制定 service 构建与发布配方。

在有效业务请求内调用示例：

```js
import { completeLessonModel } from './examples/platform-model.mjs';

// 在接收 runtimeServices 和 request 的服务端业务处理函数内：
const content = await completeLessonModel(runtimeServices, [
  { role: 'user', content: '请解释这份营养评分。' }
], { maxTokens: 512, timeoutMs: 30000, signal: request.signal });
```

返回值为平台结果的 content。图像消息使用 {type:'image', image:{data,mimeType}}，不指定供应商模型或 temperature，不缓存或跨请求复用 runtimeServices。当前流程不会执行该示例。

本候选仅通过只读方式检查入口、导入、数据资源及跨页导航，未执行仓库脚本、安装依赖、构建或浏览器测试。
