<!-- RDFZ lesson integration -->
# 课件接入说明

本仓库以 standalone 纯静态方式接入。实际教学入口为根目录 index.html，分别进入 web/index.html 总控大屏及 web/nutrition/index.html 学生营养模块。直接发布已提交的页面与所需静态资源，无需安装依赖、构建或启动业务服务。发布范围以候选 recipe 为准，不发布整个仓库。

总控启动入口为 web/assets/js/app.js，通过 platform.js 读取八份 web/data JSON；读取失败时使用 assets/js/data.js 中的内联副本。冷链页轮询同目录静态 coldchain.json；当前托管只展示已导出的快照，不运行串口采集、SQLite 或 Python 导出任务。营养模块通过 nutrition/data.js 读取内联演示数据。

身份与存储保持原实现：营养模块在浏览器 localStorage 的 nutri.session.v1 中保存演示会话，使用原演示账号密码；管理视图由原 role=admin 参数进入。主题存储键为 canteen-theme，管理视图返回标记使用 sessionStorage。以上为前端演示机制，不提供真实身份鉴权或私有数据隔离。页面数据随静态资源公开，保持使用演示数据。未启用宿主登录桥接、学校数据作用域或官方运行时。

当前教学页面没有生成式模型调用。营养评分、推荐及页面中的 AI 建议使用已有规则或预生成数据，无需模型授权。未来如增加平台模型，应先提供服务端请求处理与有效请求上下文，导入 rdfz-runtime/server.cjs 并随服务产物交付，再通过当前请求的 runtimeServices.chatCompletion({messages,maxTokens,timeoutMs,signal}) 调用并读取结果 content；流式调用使用 chatCompletionStream。不得在静态浏览器代码中直接调用服务端 SDK，后台任务不得借用已结束请求的身份。

本次依据所提供源码完成静态依赖和登录路径检查，未执行浏览器交互测试；没有改写或重新生成大型 HTML 成品。
