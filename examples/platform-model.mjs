// 仅供未来服务端业务请求导入，不向浏览器打包或发布。
export async function completeLessonModel(runtimeServices, messages, options = {}) {
  const { maxTokens, timeoutMs, signal } = options;
  const result = await runtimeServices.chatCompletion({ messages, maxTokens, timeoutMs, signal });
  return result.content;
}
