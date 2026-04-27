// Cloudflare Pages Functions - 根目录读取留言接口
export async function onRequestGet(context) {
  try {
    // 读取KV数据，无数据返回空数组
    const msgList = await context.env.CommentDB.get('msgList');
    const result = msgList ? JSON.parse(msgList) : [];
    
    return new Response(JSON.stringify(result), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });
  } catch (e) {
    // 兜底返回空数组，避免前端崩溃
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// 处理OPTIONS预检请求（跨域必备）
export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}